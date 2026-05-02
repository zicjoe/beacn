import type { ActivityItem, Creator, Launch, TrendPoint } from '../types/beacn';

export const creators: Creator[] = [
  {
    id: 'c_artblocks',
    name: 'ArtBlocks Studio',
    handle: '@artblocks',
    address: '6yq3...wF8z',
    bio: 'A creator collective turning premium digital art drops into funded communities.',
    avatar: 'AB',
    rank: 3,
    launches: 4,
    followers: 14300,
    totalFeesUsd: 412000,
    weeklyMomentum: 18,
    category: 'Art'
  },
  {
    id: 'c_cryptokicks',
    name: 'CryptoKicks Lab',
    handle: '@cryptokicks',
    address: '9Zj8...dQ1m',
    bio: 'Sneaker culture, membership drops, and premium merch launches built onchain.',
    avatar: 'CK',
    rank: 5,
    launches: 3,
    followers: 9800,
    totalFeesUsd: 307400,
    weeklyMomentum: 22,
    category: 'Fashion'
  },
  {
    id: 'c_metamusic',
    name: 'MetaMusic DAO',
    handle: '@metamusic',
    address: '4Uo1...vP7h',
    bio: 'Community funded releases, fan memberships, and creator collaboration infrastructure.',
    avatar: 'MM',
    rank: 8,
    launches: 5,
    followers: 12600,
    totalFeesUsd: 268900,
    weeklyMomentum: 14,
    category: 'Music'
  },
  {
    id: 'c_studiosix',
    name: 'Studio Six',
    handle: '@studiosix',
    address: '8Lw2...zA5c',
    bio: 'Independent creators shipping narrative-led experiments for internet communities.',
    avatar: 'S6',
    rank: 12,
    launches: 2,
    followers: 6400,
    totalFeesUsd: 184500,
    weeklyMomentum: 31,
    category: 'Media'
  }
];

export const launches: Launch[] = [
  {
    id: 'artblocks-genesis',
    name: 'ArtBlocks Genesis',
    symbol: 'ARTB',
    creatorId: 'c_artblocks',
    creatorName: 'ArtBlocks Studio',
    creatorAddress: '6yq3...wF8z',
    summary: 'Flagship generative collection with strong fee velocity and repeat creator trust.',
    category: 'Art',
    launchedAt: '2026-04-29T22:00:00.000Z',
    tokenMint: '5LhA4g9pQWm8y3b1fD2k9nYqV7rH8sJ3dM2eT9uK6Px',
    signalScore: 94,
    momentum: 27,
    lifetimeFeesUsd: 142500,
    claimActivity: 682,
    claims24h: 93,
    holders: 4210,
    status: 'trending',
    hotness: 98
  },
  {
    id: 'cryptokicks-season-zero',
    name: 'CryptoKicks Season Zero',
    symbol: 'KICKS',
    creatorId: 'c_cryptokicks',
    creatorName: 'CryptoKicks Lab',
    creatorAddress: '9Zj8...dQ1m',
    summary: 'A premium footwear membership launch with strong watchlist conversion.',
    category: 'Fashion',
    launchedAt: '2026-05-01T03:00:00.000Z',
    tokenMint: '9TjD7h2mVr5qG6xN3pW4kY1sL8bA2cF5hR7uM1qZ8Lv',
    signalScore: 89,
    momentum: 18,
    lifetimeFeesUsd: 98200,
    claimActivity: 514,
    claims24h: 61,
    holders: 3180,
    status: 'live',
    hotness: 87
  },
  {
    id: 'metamusic-dao',
    name: 'MetaMusic DAO',
    symbol: 'MUSIC',
    creatorId: 'c_metamusic',
    creatorName: 'MetaMusic DAO',
    creatorAddress: '4Uo1...vP7h',
    summary: 'A music fan community launch with consistent claims and broad creator traction.',
    category: 'Music',
    launchedAt: '2026-04-27T15:30:00.000Z',
    tokenMint: '7KsN2pR8uX4qD9mC5hB1vW6tZ3jL8fQ2yP4sM7eR1An',
    signalScore: 82,
    momentum: 9,
    lifetimeFeesUsd: 67400,
    claimActivity: 371,
    claims24h: 28,
    holders: 2905,
    status: 'live',
    hotness: 76
  },
  {
    id: 'studio-six-pass',
    name: 'Studio Six Pass',
    symbol: 'SIX',
    creatorId: 'c_studiosix',
    creatorName: 'Studio Six',
    creatorAddress: '8Lw2...zA5c',
    summary: 'Media access pass with breakout early momentum and strong watch growth.',
    category: 'Media',
    launchedAt: '2026-05-01T07:15:00.000Z',
    tokenMint: '3PaX9uD4mL6qS2hR8nW1kY7vC5bF3tJ9pE2zG4aM6Qx',
    signalScore: 86,
    momentum: 33,
    lifetimeFeesUsd: 41200,
    claimActivity: 204,
    claims24h: 47,
    holders: 1620,
    status: 'new',
    hotness: 91
  },
  {
    id: 'artblocks-curated',
    name: 'ArtBlocks Curated',
    symbol: 'CUR8',
    creatorId: 'c_artblocks',
    creatorName: 'ArtBlocks Studio',
    creatorAddress: '6yq3...wF8z',
    summary: 'Curated collector series with stable fee generation and resilient engagement.',
    category: 'Art',
    launchedAt: '2026-04-20T12:10:00.000Z',
    tokenMint: '2YvJ5qR8nL1sM4hD9wP7kF3tC6bA2xZ8eU5mN7gQ4Vr',
    signalScore: 79,
    momentum: -4,
    lifetimeFeesUsd: 109800,
    claimActivity: 590,
    claims24h: 19,
    holders: 3875,
    status: 'cooling',
    hotness: 63
  },
  {
    id: 'cryptokicks-club',
    name: 'CryptoKicks Club',
    symbol: 'CLUB',
    creatorId: 'c_cryptokicks',
    creatorName: 'CryptoKicks Lab',
    creatorAddress: '9Zj8...dQ1m',
    summary: 'Utility-heavy creator club with dependable watchlist retention and strong spend.',
    category: 'Fashion',
    launchedAt: '2026-04-24T18:20:00.000Z',
    tokenMint: '4ZdK8mN1qP5rY2wL7hV3sF9tB6cA1xE8uG4jQ2nM5Rx',
    signalScore: 84,
    momentum: 12,
    lifetimeFeesUsd: 73100,
    claimActivity: 402,
    claims24h: 37,
    holders: 2514,
    status: 'trending',
    hotness: 81
  }
];

export const launchActivity: ActivityItem[] = [
  {
    id: 'a1',
    launchId: 'artblocks-genesis',
    type: 'milestone',
    title: 'Crossed $140k in lifetime fees',
    detail: 'Momentum stayed strong after the first collector wave.',
    time: '18m ago'
  },
  {
    id: 'a2',
    launchId: 'artblocks-genesis',
    type: 'claim',
    title: 'Claim spike from top collectors',
    detail: '23 claims landed within the last hour.',
    time: '42m ago',
    amountUsd: 1840
  },
  {
    id: 'a3',
    launchId: 'studio-six-pass',
    type: 'surge',
    title: 'Watchlist growth accelerated',
    detail: 'Up 31% after creator mentions across social.',
    time: '1h ago'
  },
  {
    id: 'a4',
    launchId: 'cryptokicks-season-zero',
    type: 'watchlist',
    title: 'Added to 142 watchlists today',
    detail: 'Strong conversion from discovery to saved intent.',
    time: '2h ago'
  },
  {
    id: 'a5',
    launchId: 'metamusic-dao',
    type: 'claim',
    title: 'Royalty claim volume held steady',
    detail: 'Healthy community usage without volatility.',
    time: '4h ago',
    amountUsd: 920
  }
];

export const signalTrend: Record<string, TrendPoint[]> = {
  'artblocks-genesis': [
    { label: 'Mon', signal: 72, fees: 18, watchers: 320 },
    { label: 'Tue', signal: 78, fees: 25, watchers: 410 },
    { label: 'Wed', signal: 82, fees: 33, watchers: 486 },
    { label: 'Thu', signal: 87, fees: 41, watchers: 580 },
    { label: 'Fri', signal: 90, fees: 55, watchers: 690 },
    { label: 'Sat', signal: 92, fees: 68, watchers: 745 },
    { label: 'Sun', signal: 94, fees: 82, watchers: 810 }
  ],
  'cryptokicks-season-zero': [
    { label: 'Mon', signal: 66, fees: 11, watchers: 210 },
    { label: 'Tue', signal: 70, fees: 18, watchers: 280 },
    { label: 'Wed', signal: 74, fees: 24, watchers: 346 },
    { label: 'Thu', signal: 79, fees: 29, watchers: 402 },
    { label: 'Fri', signal: 83, fees: 37, watchers: 460 },
    { label: 'Sat', signal: 86, fees: 42, watchers: 515 },
    { label: 'Sun', signal: 89, fees: 50, watchers: 570 }
  ],
  'metamusic-dao': [
    { label: 'Mon', signal: 74, fees: 9, watchers: 180 },
    { label: 'Tue', signal: 73, fees: 14, watchers: 188 },
    { label: 'Wed', signal: 75, fees: 19, watchers: 195 },
    { label: 'Thu', signal: 77, fees: 23, watchers: 208 },
    { label: 'Fri', signal: 80, fees: 29, watchers: 222 },
    { label: 'Sat', signal: 81, fees: 35, watchers: 240 },
    { label: 'Sun', signal: 82, fees: 39, watchers: 255 }
  ],
  'studio-six-pass': [
    { label: 'Mon', signal: 49, fees: 2, watchers: 52 },
    { label: 'Tue', signal: 56, fees: 5, watchers: 96 },
    { label: 'Wed', signal: 61, fees: 8, watchers: 132 },
    { label: 'Thu', signal: 71, fees: 15, watchers: 201 },
    { label: 'Fri', signal: 78, fees: 22, watchers: 244 },
    { label: 'Sat', signal: 83, fees: 31, watchers: 298 },
    { label: 'Sun', signal: 86, fees: 39, watchers: 344 }
  ],
  'artblocks-curated': [
    { label: 'Mon', signal: 88, fees: 51, watchers: 690 },
    { label: 'Tue', signal: 87, fees: 49, watchers: 675 },
    { label: 'Wed', signal: 84, fees: 46, watchers: 651 },
    { label: 'Thu', signal: 82, fees: 44, watchers: 620 },
    { label: 'Fri', signal: 81, fees: 43, watchers: 598 },
    { label: 'Sat', signal: 80, fees: 42, watchers: 575 },
    { label: 'Sun', signal: 79, fees: 40, watchers: 560 }
  ],
  'cryptokicks-club': [
    { label: 'Mon', signal: 69, fees: 15, watchers: 206 },
    { label: 'Tue', signal: 71, fees: 18, watchers: 221 },
    { label: 'Wed', signal: 75, fees: 25, watchers: 246 },
    { label: 'Thu', signal: 78, fees: 32, watchers: 278 },
    { label: 'Fri', signal: 80, fees: 38, watchers: 315 },
    { label: 'Sat', signal: 83, fees: 44, watchers: 351 },
    { label: 'Sun', signal: 84, fees: 48, watchers: 387 }
  ]
};

export function getLaunchById(id: string) {
  return launches.find((launch) => launch.id === id);
}

export function getCreatorById(id: string) {
  return creators.find((creator) => creator.id === id);
}

export function getCreatorLaunches(creatorId: string) {
  return launches.filter((launch) => launch.creatorId === creatorId);
}

export function getRelatedLaunches(launchId: string, creatorId: string) {
  return launches.filter((launch) => launch.id !== launchId && launch.creatorId === creatorId).slice(0, 3);
}

export function getTrendingLaunches() {
  return [...launches].sort((a, b) => b.hotness - a.hotness);
}

export function getNewLaunches() {
  return [...launches].sort((a, b) => new Date(b.launchedAt).getTime() - new Date(a.launchedAt).getTime());
}

export function getFeaturedLaunches() {
  return getTrendingLaunches().slice(0, 3);
}

export function getTopCreators() {
  return [...creators].sort((a, b) => a.rank - b.rank);
}

export function getLaunchTrend(launchId: string) {
  return signalTrend[launchId] ?? [];
}

export function getLaunchActivity(launchId: string) {
  return launchActivity.filter((item) => item.launchId === launchId);
}

export function getDashboardInsights() {
  return {
    trackedLaunches: launches.length,
    creatorCoverage: creators.length,
    signalsAbove80: launches.filter((launch) => launch.signalScore >= 80).length,
    totalFeesUsd: launches.reduce((sum, launch) => sum + launch.lifetimeFeesUsd, 0)
  };
}
