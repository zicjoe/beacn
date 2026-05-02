import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { buildCreatorsFromLaunches, buildMockLaunches, fetchBeacnLaunches } from '../lib/bags';
import type { BeacnContextValue, CreatorSummary, LaunchItem, SettingsState } from '../types/beacn';

const STORAGE_KEYS = {
  watchlist: 'beacn.watchlist',
  followedCreators: 'beacn.followedCreators',
  settings: 'beacn.settings',
};

const DEFAULT_SETTINGS: SettingsState = {
  emailNotifications: true,
  pushNotifications: true,
  watchlistAlerts: true,
  weeklyDigest: false,
  theme: 'dark',
};

const BeacnContext = createContext<BeacnContextValue | null>(null);

function readJson<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function BeacnProvider({ children }: { children: React.ReactNode }) {
  const [launches, setLaunches] = useState<LaunchItem[]>([]);
  const [mode, setMode] = useState<'loading' | 'live' | 'mock'>('loading');
  const [error, setError] = useState<string | null>(null);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [followedCreators, setFollowedCreators] = useState<string[]>([]);
  const [settings, setSettings] = useState<SettingsState>(DEFAULT_SETTINGS);

  const refresh = async () => {
    setIsRefreshing(true);
    setError(null);

    try {
      const nextLaunches = await fetchBeacnLaunches();
      setLaunches(nextLaunches);
      const resolvedMode = nextLaunches.some((launch) => !launch.id.startsWith('mock-')) ? 'live' : 'mock';
      setMode(resolvedMode);
      setLastSync(new Date().toLocaleString());
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : 'Unable to load Bags data';
      setError(message);
      setMode('mock');
      setLaunches(buildMockLaunches());
      setLastSync(new Date().toLocaleString());
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    setWatchlist(readJson<string[]>(STORAGE_KEYS.watchlist, []));
    setFollowedCreators(readJson<string[]>(STORAGE_KEYS.followedCreators, []));
    setSettings(readJson<SettingsState>(STORAGE_KEYS.settings, DEFAULT_SETTINGS));
  }, []);

  useEffect(() => {
    void refresh();
  }, []);

  useEffect(() => {
    writeJson(STORAGE_KEYS.watchlist, watchlist);
  }, [watchlist]);

  useEffect(() => {
    writeJson(STORAGE_KEYS.followedCreators, followedCreators);
  }, [followedCreators]);

  useEffect(() => {
    writeJson(STORAGE_KEYS.settings, settings);
  }, [settings]);

  const creators = useMemo<CreatorSummary[]>(() => buildCreatorsFromLaunches(launches), [launches]);

  const value = useMemo<BeacnContextValue>(
    () => ({
      mode,
      launches,
      creators,
      watchlist,
      followedCreators,
      settings,
      error,
      lastSync,
      isRefreshing,
      toggleWatchlist: (launchId) => {
        setWatchlist((current) =>
          current.includes(launchId) ? current.filter((item) => item !== launchId) : [...current, launchId],
        );
      },
      toggleFollowCreator: (creatorId) => {
        setFollowedCreators((current) =>
          current.includes(creatorId) ? current.filter((item) => item !== creatorId) : [...current, creatorId],
        );
      },
      updateSettings: (next) => setSettings((current) => ({ ...current, ...next })),
      refresh,
      getLaunchById: (id) => launches.find((launch) => launch.id === id || launch.tokenMint === id),
      getCreatorById: (id) => creators.find((creator) => creator.id === id || creator.address === id),
    }),
    [mode, launches, creators, watchlist, followedCreators, settings, error, lastSync, isRefreshing],
  );

  return <BeacnContext.Provider value={value}>{children}</BeacnContext.Provider>;
}

export function useBeacn() {
  const value = useContext(BeacnContext);
  if (!value) throw new Error('useBeacn must be used within BeacnProvider');
  return value;
}
