export type LaunchStatus = 'active' | 'trending' | 'new';
export type TrendDirection = 'up' | 'down';
export type DataSource = 'mock' | 'bags-live';

export interface TrendPoint {
  time: string;
  value: number;
}

export interface LaunchActivity {
  type: 'claim' | 'milestone';
  user?: string;
  text?: string;
  time: string;
  amount?: string;
}

export interface Launch {
  id: string;
  name: string;
  symbol: string;
  creatorId: string;
  creator: string;
  signalScore: number;
  lifetimeFees: string;
  lifetimeFeesValue: number;
  status: LaunchStatus;
  launchTime: string;
  launchedAt: string;
  claims: number;
  changePct: number;
  trend: TrendDirection;
  momentumScore: number;
  tokenMint: string;
  totalSupply: string;
  category: string;
  overview: string;
  trendPoints: TrendPoint[];
  recentActivity: LaunchActivity[];
}

export interface Creator {
  id: string;
  name: string;
  address: string;
  displayHandle?: string;
  avatarInitials: string;
  totalLaunches: number;
  totalFees: string;
  totalFeesValue: number;
  totalClaims: number;
  ranking?: number;
  bio: string;
  launchIds: string[];
}

export interface NotificationSettings {
  watchlistAlerts: boolean;
  newLaunches: boolean;
  trendingSignals: boolean;
}

export interface ConnectedAccount {
  provider: 'Twitter' | 'Discord';
  status: 'connected' | 'not_connected';
  handle?: string;
}

export interface UserSettings {
  walletAddress: string;
  displayName: string;
  theme: 'Dark (Default)' | 'Light' | 'Auto';
  notifications: NotificationSettings;
  connectedAccounts: ConnectedAccount[];
}
