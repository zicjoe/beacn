const DEFAULT_BAGS_API_BASE_URL = 'https://public-api-v2.bags.fm/api/v1';

export interface BagsApiEnvelope<T> {
  success: boolean;
  response: T;
  error?: string;
}

export interface BagsLaunchCreatorResponse {
  username?: string;
  pfp?: string;
  royaltyBps?: number;
  isCreator?: boolean;
  wallet: string;
  provider?: string;
  providerUsername?: string;
  twitterUsername?: string;
  bagsUsername?: string;
  isAdmin?: boolean;
}

export interface BagsLaunchFeedItem {
  name: string;
  symbol: string;
  description?: string;
  image?: string;
  tokenMint: string;
  status: string;
  twitter?: string;
  website?: string;
  launchSignature?: string;
  accountKeys?: string[];
  numRequiredSigners?: number;
  uri?: string;
  dbcPoolKey?: string;
  dbcConfigKey?: string;
}

export interface BagsRuntimeConfig {
  apiBaseUrl: string;
  apiKeyConfigured: boolean;
}

export function getBagsRuntimeConfig(): BagsRuntimeConfig {
  const apiKey = import.meta.env.VITE_BAGS_API_KEY?.trim();
  return {
    apiBaseUrl: DEFAULT_BAGS_API_BASE_URL,
    apiKeyConfigured: Boolean(apiKey),
  };
}

function buildUrl(path: string, params?: Record<string, string | undefined>) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = new URL(`${DEFAULT_BAGS_API_BASE_URL}${normalizedPath}`);

  Object.entries(params ?? {}).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  return url;
}

async function bagsGet<T>(path: string, params?: Record<string, string | undefined>) {
  const apiKey = import.meta.env.VITE_BAGS_API_KEY?.trim();

  if (!apiKey) {
    throw new Error('Missing VITE_BAGS_API_KEY');
  }

  const response = await fetch(buildUrl(path, params).toString(), {
    headers: {
      'x-api-key': apiKey,
    },
  });

  if (!response.ok) {
    throw new Error(`Bags API request failed with ${response.status}`);
  }

  const json = (await response.json()) as BagsApiEnvelope<T>;

  if (!json.success) {
    throw new Error(json.error || 'Unknown Bags API error');
  }

  return json.response;
}

export function getTokenLaunchFeed() {
  return bagsGet<BagsLaunchFeedItem[]>('/token-launch/feed');
}

export function getTokenLaunchCreators(tokenMint: string) {
  return bagsGet<BagsLaunchCreatorResponse[]>('/token-launch/creator/v3', { tokenMint });
}

export function getTokenLifetimeFees(tokenMint: string) {
  return bagsGet<string>('/token-launch/lifetime-fees', { tokenMint });
}
