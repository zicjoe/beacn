import type { CreatorSummary, LaunchItem, LaunchStatus } from '../types/beacn';

const API_BASE = '/api/bags';

interface BagsEnvelope<T> {
  success: boolean;
  response: T;
}

interface FeedItem {
  name?: string;
  symbol?: string;
  description?: string;
  image?: string;
  tokenMint?: string;
  status?: string;
  twitter?: string;
  website?: string;
  launchSignature?: string;
  dbcPoolKey?: string;
  provider?: string;
}

interface CreatorItem {
  username?: string;
  pfp?: string;
  wallet?: string;
  provider?: string;
  providerUsername?: string;
  twitterUsername?: string;
  bagsUsername?: string;
  isCreator?: boolean;
}

interface ClaimStatsItem {
  wallet?: string;
  totalClaimed?: string;
}

export function hasBagsApiKey(): boolean {
  return true;
}

async function bagsGet<T>(path: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(`${API_BASE}${path}`, window.location.origin);
  if (params) {
    Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
  }

  const response = await fetch(url.toString());

  if (!response.ok) {
    const message = await response.text();
    if (response.status === 404) {
      throw new Error('Local Bags proxy is not configured. Add BAGS_API_KEY to your .env and restart the dev server.');
    }
    throw new Error(`Bags API request failed with ${response.status}: ${message}`);
  }

  const json = (await response.json()) as BagsEnvelope<T>;
  if (!json.success) {
    throw new Error('Bags API returned success=false');
  }

  return json.response;
}

function formatAddress(address: string | undefined): string {
  if (!address) return 'Unknown';
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatRelativeFeedSlot(index: number, rawStatus: string): string {
  if (rawStatus === 'PRE_LAUNCH') return 'Pre-launch';
  if (index === 0) return 'Just listed';
  if (index < 4) return 'Recently added';
  if (index < 10) return 'Active in feed';
  return 'In launch feed';
}

function parseLamports(value?: string): bigint {
  if (!value) return 0n;
  try {
    return BigInt(value);
  } catch {
    return 0n;
  }
}

function lamportsToSol(value: bigint): number {
  return Number(value) / 1_000_000_000;
}

function formatLamportsAsSol(value?: string): string {
  const sol = lamportsToSol(parseLamports(value));
  if (sol >= 1000) return `${sol.toLocaleString(undefined, { maximumFractionDigits: 0 })} SOL`;
  if (sol >= 10) return `${sol.toLocaleString(undefined, { maximumFractionDigits: 2 })} SOL`;
  return `${sol.toLocaleString(undefined, { maximumFractionDigits: 4 })} SOL`;
}

function mapRawStatus(rawStatus?: string): LaunchStatus {
  if (rawStatus === 'PRE_LAUNCH') return 'new';
  if (rawStatus === 'ACTIVE' || rawStatus === 'LAUNCHED') return 'trending';
  return 'active';
}

function computeSignalScore(rawStatus: string, lamports: bigint, claimCount: number, index: number): number {
  const feesSol = lamportsToSol(lamports);
  const statusBoost = rawStatus === 'PRE_LAUNCH' ? 10 : rawStatus === 'ACTIVE' || rawStatus === 'LAUNCHED' ? 18 : 12;
  const feeBoost = Math.min(24, Math.round(Math.log10(feesSol + 1) * 12));
  const claimsBoost = Math.min(18, claimCount * 3);
  const recencyBoost = Math.max(2, 14 - index);
  return Math.max(35, Math.min(99, 40 + statusBoost + feeBoost + claimsBoost + recencyBoost));
}

export function buildMockLaunches(): LaunchItem[] {
  return [
    {
      id: 'mock-artblocks-genesis',
      tokenMint: 'mock-artblocks-genesis',
      name: 'ArtBlocks Genesis',
      symbol: 'ARTB',
      description: 'Fallback launch used when Bags live data is unavailable.',
      creator: '0x7a3f...9e2b',
      creatorId: 'mock-creator-1',
      creatorName: 'ArtBlocks Team',
      signalScore: 92,
      lifetimeFees: '45.2 SOL',
      lifetimeFeesLamports: '45200000000',
      claimCount: 12,
      totalClaimed: '11.2 SOL',
      status: 'trending',
      rawStatus: 'ACTIVE',
      launchTime: 'Fallback data',
      momentumScore: 87,
    },
    {
      id: 'mock-cryptokicks',
      tokenMint: 'mock-cryptokicks',
      name: 'CryptoKicks',
      symbol: 'KICKS',
      description: 'Fallback launch used when Bags live data is unavailable.',
      creator: '0x4b8c...3f1d',
      creatorId: 'mock-creator-2',
      creatorName: 'CryptoKicks Studio',
      signalScore: 86,
      lifetimeFees: '32.8 SOL',
      lifetimeFeesLamports: '32800000000',
      claimCount: 8,
      totalClaimed: '7.4 SOL',
      status: 'new',
      rawStatus: 'PRE_LAUNCH',
      launchTime: 'Fallback data',
      momentumScore: 82,
    },
    {
      id: 'mock-metamusic-dao',
      tokenMint: 'mock-metamusic-dao',
      name: 'MetaMusic DAO',
      symbol: 'MUSIC',
      description: 'Fallback launch used when Bags live data is unavailable.',
      creator: '0x9c2e...7a4f',
      creatorId: 'mock-creator-3',
      creatorName: 'MetaMusic',
      signalScore: 78,
      lifetimeFees: '28.4 SOL',
      lifetimeFeesLamports: '28400000000',
      claimCount: 6,
      totalClaimed: '5.7 SOL',
      status: 'active',
      rawStatus: 'ACTIVE',
      launchTime: 'Fallback data',
      momentumScore: 74,
    },
  ];
}

export function buildCreatorsFromLaunches(launches: LaunchItem[]): CreatorSummary[] {
  const grouped = new Map<string, CreatorSummary>();

  launches.forEach((launch) => {
    const existing = grouped.get(launch.creatorId);
    const feesLamports = parseLamports(launch.lifetimeFeesLamports);

    if (existing) {
      existing.launches.push(launch);
      existing.totalLaunches += 1;
      existing.totalFeesLamports += feesLamports;
      existing.totalClaims += launch.claimCount;
      existing.averageSignal = Math.round(
        existing.launches.reduce((sum, item) => sum + item.signalScore, 0) / existing.launches.length,
      );
      existing.totalFees = formatLamportsAsSol(existing.totalFeesLamports.toString());
      return;
    }

    grouped.set(launch.creatorId, {
      id: launch.creatorId,
      name: launch.creatorName,
      address: launch.creator,
      pfp: launch.creatorPfp,
      provider: launch.creatorProvider,
      totalLaunches: 1,
      totalFeesLamports: feesLamports,
      totalFees: formatLamportsAsSol(launch.lifetimeFeesLamports),
      totalClaims: launch.claimCount,
      launches: [launch],
      ranking: 0,
      averageSignal: launch.signalScore,
    });
  });

  return Array.from(grouped.values())
    .sort((a, b) => {
      if (a.totalFeesLamports === b.totalFeesLamports) return b.averageSignal - a.averageSignal;
      return a.totalFeesLamports > b.totalFeesLamports ? -1 : 1;
    })
    .map((creator, index) => ({ ...creator, ranking: index + 1 }));
}

export async function fetchBeacnLaunches(): Promise<LaunchItem[]> {
  const feed = await bagsGet<FeedItem[]>('/token-launch/feed');
  const seedItems = (feed ?? []).filter((item) => item?.tokenMint).slice(0, 18);

  const launches = await Promise.all(
    seedItems.map(async (item, index) => {
      const tokenMint = item.tokenMint ?? `feed-${index}`;

      const [creatorResult, feesResult, claimsResult] = await Promise.allSettled([
        bagsGet<CreatorItem[]>('/token-launch/creator/v3', { tokenMint }),
        bagsGet<string>('/token-launch/lifetime-fees', { tokenMint }),
        bagsGet<ClaimStatsItem[]>('/token-launch/claim-stats', { tokenMint }),
      ]);

      const creators = creatorResult.status === 'fulfilled' ? creatorResult.value : [];
      const primaryCreator = creators.find((entry) => entry.isCreator) ?? creators[0];
      const lifetimeFeesLamports = feesResult.status === 'fulfilled' ? feesResult.value : '0';
      const claimStats = claimsResult.status === 'fulfilled' ? claimsResult.value : [];
      const totalClaimedLamports = claimStats.reduce((sum, entry) => sum + parseLamports(entry.totalClaimed), 0n);
      const claimCount = claimStats.filter((entry) => parseLamports(entry.totalClaimed) > 0n).length;
      const rawStatus = item.status ?? 'ACTIVE';

      return {
        id: tokenMint,
        tokenMint,
        name: item.name || 'Untitled launch',
        symbol: item.symbol || 'BAGS',
        description: item.description || 'No description available yet.',
        image: item.image,
        creator: formatAddress(primaryCreator?.wallet),
        creatorId: primaryCreator?.wallet || primaryCreator?.providerUsername || primaryCreator?.username || tokenMint,
        creatorName:
          primaryCreator?.providerUsername ||
          primaryCreator?.twitterUsername ||
          primaryCreator?.bagsUsername ||
          primaryCreator?.username ||
          formatAddress(primaryCreator?.wallet) ||
          'Unknown creator',
        creatorPfp: primaryCreator?.pfp,
        creatorProvider: primaryCreator?.provider,
        signalScore: computeSignalScore(rawStatus, parseLamports(lifetimeFeesLamports), claimCount, index),
        lifetimeFees: formatLamportsAsSol(lifetimeFeesLamports),
        lifetimeFeesLamports,
        claimCount,
        totalClaimed: formatLamportsAsSol(totalClaimedLamports.toString()),
        status: mapRawStatus(rawStatus),
        rawStatus,
        launchTime: formatRelativeFeedSlot(index, rawStatus),
        momentumScore: Math.max(40, Math.min(98, computeSignalScore(rawStatus, parseLamports(lifetimeFeesLamports), claimCount, index) - 4)),
        website: item.website,
        twitter: item.twitter,
        launchSignature: item.launchSignature,
        dbcPoolKey: item.dbcPoolKey,
      } satisfies LaunchItem;
    }),
  );

  if (launches.length === 0) {
    return buildMockLaunches();
  }

  return launches;
}
