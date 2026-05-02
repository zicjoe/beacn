export type LaunchStatus = 'active' | 'trending' | 'new';
export type DataMode = 'loading' | 'live' | 'mock';

export interface LaunchItem {
  id: string;
  tokenMint: string;
  name: string;
  symbol: string;
  description: string;
  image?: string;
  creator: string;
  creatorId: string;
  creatorName: string;
  creatorPfp?: string;
  creatorProvider?: string;
  signalScore: number;
  lifetimeFees: string;
  lifetimeFeesLamports: string;
  claimCount: number;
  totalClaimed: string;
  status: LaunchStatus;
  rawStatus: string;
  launchTime: string;
  momentumScore: number;
  website?: string;
  twitter?: string;
  launchSignature?: string;
  dbcPoolKey?: string;
}

export interface CreatorSummary {
  id: string;
  name: string;
  address: string;
  pfp?: string;
  provider?: string;
  totalLaunches: number;
  totalFeesLamports: bigint;
  totalFees: string;
  totalClaims: number;
  launches: LaunchItem[];
  ranking: number;
  averageSignal: number;
}

export interface SettingsState {
  emailNotifications: boolean;
  pushNotifications: boolean;
  watchlistAlerts: boolean;
  weeklyDigest: boolean;
  theme: 'dark' | 'light' | 'auto';
}

export interface BeacnContextValue {
  mode: DataMode;
  launches: LaunchItem[];
  creators: CreatorSummary[];
  watchlist: string[];
  followedCreators: string[];
  settings: SettingsState;
  error: string | null;
  lastSync: string | null;
  isRefreshing: boolean;
  toggleWatchlist: (launchId: string) => void;
  toggleFollowCreator: (creatorId: string) => void;
  updateSettings: (next: Partial<SettingsState>) => void;
  refresh: () => Promise<void>;
  getLaunchById: (id?: string) => LaunchItem | undefined;
  getCreatorById: (id?: string) => CreatorSummary | undefined;
}
