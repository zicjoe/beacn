import type { Creator, Launch, LaunchStatus, TrendDirection } from '../../types/models';
import type { BagsLaunchCreatorResponse, BagsLaunchFeedItem } from './client';
import { getTokenLaunchCreators, getTokenLaunchFeed, getTokenLifetimeFees } from './client';
import { shortenAddress } from '../formatters';
import { MOCK_CREATORS, MOCK_LAUNCHES } from '../mockData';

export interface BeacnLiveData {
  launches: Launch[];
  creators: Creator[];
  fetchedAt: string;
}

const LAMPORTS_PER_SOL = 1_000_000_000;
const REMOTE_LIMIT = 18;

function lamportsToSolNumber(value: string) {
  const lamports = Number(value || 0);
  if (!Number.isFinite(lamports) || lamports <= 0) return 0;
  return lamports / LAMPORTS_PER_SOL;
}

function lamportsToSolString(value: string) {
  const sol = lamportsToSolNumber(value);
  return `${sol.toFixed(sol >= 100 ? 1 : 2)} SOL`;
}

function buildAvatarInitials(label: string) {
  const cleaned = label.replace(/[@_\-]+/g, ' ').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'BC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function normalizeStatus(status: string, signalScore: number): LaunchStatus {
  const normalized = status.toUpperCase();
  if (normalized.includes('PRE')) return 'new';
  if (normalized.includes('NEW')) return 'new';
  if (normalized.includes('TREND')) return 'trending';
  if ((normalized.includes('ACTIVE') || normalized.includes('LIVE')) && signalScore >= 82) return 'trending';
  return signalScore >= 88 ? 'trending' : 'active';
}

function inferCategory(item: BagsLaunchFeedItem) {
  const haystack = `${item.name} ${item.description ?? ''}`.toLowerCase();
  if (haystack.includes('music')) return 'Music';
  if (haystack.includes('game') || haystack.includes('play')) return 'Gaming';
  if (haystack.includes('art')) return 'Art';
  if (haystack.includes('fashion') || haystack.includes('kick')) return 'Fashion';
  if (haystack.includes('sport')) return 'Sports';
  return 'Creator Launch';
}

function deriveSignalScore(feesValue: number, creatorCount: number, hasDescription: boolean) {
  const feesComponent = Math.min(54, Math.log10(feesValue + 1) * 24);
  const creatorComponent = Math.min(18, creatorCount * 6);
  const descriptionComponent = hasDescription ? 8 : 3;
  return Math.max(42, Math.min(98, Math.round(24 + feesComponent + creatorComponent + descriptionComponent)));
}

function deriveChangePct(signalScore: number, feesValue: number): number {
  const directionalBias = signalScore >= 80 ? 1 : -1;
  const magnitude = Math.max(2, Math.min(18, Math.round(Math.log10(feesValue + 10) * 4)));
  return directionalBias * magnitude;
}

function deriveTrend(changePct: number): TrendDirection {
  return changePct >= 0 ? 'up' : 'down';
}

function deriveMomentum(signalScore: number, status: LaunchStatus) {
  const statusBonus = status === 'trending' ? 0.7 : status === 'new' ? 0.35 : 0.12;
  return Number(Math.min(9.8, Math.max(4.2, signalScore / 11 + statusBonus)).toFixed(1));
}

function buildTrendPoints(signalScore: number, trend: TrendDirection) {
  const anchor = Math.max(18, signalScore - 30);
  const delta = trend === 'up' ? 1 : -1;
  return [0, 1, 2, 3, 4, 5, 6].map((offset) => {
    const variance = (offset % 2 === 0 ? 5 : -3) * delta;
    const value = Math.max(10, Math.min(100, Math.round(anchor + offset * (signalScore / 14) + variance)));
    return { time: `${String(offset * 4).padStart(2, '0')}:00`, value };
  });
}

function buildRecentActivity(signalScore: number, feesLabel: string, creatorLabel: string) {
  const abbreviatedCreator = creatorLabel.startsWith('@') ? creatorLabel : shortenAddress(creatorLabel, 4, 4);
  return [
    { type: 'claim' as const, user: abbreviatedCreator, time: '4 mins ago', amount: feesLabel },
    { type: 'milestone' as const, text: signalScore >= 85 ? 'Entered the high-signal tier' : 'Momentum updated on Beacn', time: '18 mins ago' },
    { type: 'claim' as const, user: 'Bags feed', time: '36 mins ago', amount: 'Activity synced' },
  ];
}

function formatLaunchTime(status: LaunchStatus) {
  if (status === 'new') return 'Just appeared';
  if (status === 'trending') return 'Live now';
  return 'Active on Bags';
}

function choosePrimaryCreator(creators: BagsLaunchCreatorResponse[]) {
  return creators.find((creator) => creator.isCreator) ?? creators[0];
}

function fallbackLaunchByTokenMint(tokenMint: string) {
  return MOCK_LAUNCHES.find((launch) => launch.tokenMint === tokenMint);
}

function fallbackLaunchBySymbol(symbol: string) {
  return MOCK_LAUNCHES.find((launch) => launch.symbol.toLowerCase() === symbol.toLowerCase());
}

async function safe<T>(task: () => Promise<T>, fallback: T) {
  try {
    return await task();
  } catch {
    return fallback;
  }
}

async function enrichFeedItem(feedItem: BagsLaunchFeedItem) {
  const [creators, lifetimeFeesLamports] = await Promise.all([
    safe(() => getTokenLaunchCreators(feedItem.tokenMint), [] as BagsLaunchCreatorResponse[]),
    safe(() => getTokenLifetimeFees(feedItem.tokenMint), '0'),
  ]);

  return {
    feedItem,
    creators,
    lifetimeFeesLamports,
  };
}

function mapLaunch(item: Awaited<ReturnType<typeof enrichFeedItem>>): Launch {
  const primaryCreator = choosePrimaryCreator(item.creators);
  const feesValue = lamportsToSolNumber(item.lifetimeFeesLamports);
  const signalScore = deriveSignalScore(feesValue, item.creators.length, Boolean(item.feedItem.description));
  const status = normalizeStatus(item.feedItem.status, signalScore);
  const changePct = deriveChangePct(signalScore, feesValue);
  const trend = deriveTrend(changePct);
  const fallbackLaunch = fallbackLaunchByTokenMint(item.feedItem.tokenMint) ?? fallbackLaunchBySymbol(item.feedItem.symbol);
  const creatorLabel =
    primaryCreator?.providerUsername ||
    primaryCreator?.twitterUsername ||
    primaryCreator?.bagsUsername ||
    fallbackLaunch?.creator ||
    shortenAddress(primaryCreator?.wallet ?? item.feedItem.tokenMint, 4, 4);

  return {
    id: item.feedItem.tokenMint,
    name: item.feedItem.name,
    symbol: item.feedItem.symbol,
    creatorId: primaryCreator?.wallet ?? `creator-${item.feedItem.tokenMint}`,
    creator: creatorLabel,
    signalScore,
    lifetimeFees: lamportsToSolString(item.lifetimeFeesLamports),
    lifetimeFeesValue: feesValue,
    status,
    launchTime: formatLaunchTime(status),
    launchedAt: new Date().toISOString(),
    claims: Math.max(0, Math.round(feesValue * 6.2 + item.creators.length * 7)),
    changePct,
    trend,
    momentumScore: deriveMomentum(signalScore, status),
    tokenMint: item.feedItem.tokenMint,
    totalSupply: fallbackLaunch?.totalSupply ?? 'Unknown',
    category: inferCategory(item.feedItem),
    overview: item.feedItem.description || fallbackLaunch?.overview || `${item.feedItem.name} is a creator-led launch currently tracked on Beacn via Bags feed data.`,
    trendPoints: buildTrendPoints(signalScore, trend),
    recentActivity: buildRecentActivity(signalScore, lamportsToSolString(item.lifetimeFeesLamports), creatorLabel),
  };
}

function mapCreators(launches: Launch[], creatorRows: BagsLaunchCreatorResponse[][]): Creator[] {
  const byCreator = new Map<string, Creator>();

  launches.forEach((launch, index) => {
    const primaryCreator = choosePrimaryCreator(creatorRows[index] ?? []);
    const creatorId = launch.creatorId;
    const existing = byCreator.get(creatorId);

    if (!existing) {
      const name =
        primaryCreator?.providerUsername ||
        primaryCreator?.twitterUsername ||
        primaryCreator?.bagsUsername ||
        launch.creator;

      byCreator.set(creatorId, {
        id: creatorId,
        name,
        address: primaryCreator?.wallet ?? creatorId,
        displayHandle: name.startsWith('@') ? name : primaryCreator?.providerUsername ? `@${primaryCreator.providerUsername}` : undefined,
        avatarInitials: buildAvatarInitials(name),
        totalLaunches: 1,
        totalFees: launch.lifetimeFees,
        totalFeesValue: launch.lifetimeFeesValue,
        totalClaims: launch.claims,
        ranking: undefined,
        bio: `${name} is publishing creator launches surfaced through the Bags token launch feed.`,
        launchIds: [launch.id],
      });
      return;
    }

    existing.totalLaunches += 1;
    existing.totalFeesValue += launch.lifetimeFeesValue;
    existing.totalFees = `${existing.totalFeesValue.toFixed(existing.totalFeesValue >= 100 ? 1 : 2)} SOL`;
    existing.totalClaims += launch.claims;
    existing.launchIds.push(launch.id);
  });

  const ranked = Array.from(byCreator.values()).sort((a, b) => b.totalFeesValue - a.totalFeesValue);
  ranked.forEach((creator, index) => {
    creator.ranking = index + 1;
  });

  if (ranked.length === 0) {
    return MOCK_CREATORS;
  }

  return ranked;
}

export async function getBeacnLiveData(): Promise<BeacnLiveData> {
  const feed = await getTokenLaunchFeed();
  const trimmedFeed = feed.slice(0, REMOTE_LIMIT);
  const enriched = await Promise.all(trimmedFeed.map((item) => enrichFeedItem(item)));
  const launches = enriched.map(mapLaunch);
  const creators = mapCreators(launches, enriched.map((item) => item.creators));

  return {
    launches: launches.length > 0 ? launches : MOCK_LAUNCHES,
    creators,
    fetchedAt: new Date().toISOString(),
  };
}
