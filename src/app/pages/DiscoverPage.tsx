import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreatorCard } from '../components/CreatorCard';
import { LaunchCard } from '../components/LaunchCard';
import { Tabs, FilterChip } from '../components/Tabs';
import { useBeacn } from '../providers/BeacnProvider';
import type { LaunchItem } from '../types/beacn';

type LaunchTab = 'New' | 'Rising' | 'Top Creators' | 'Watchlist';
type FilterLabel = 'All' | 'High Signal' | 'Active' | 'Trending';

function sortBySignal(list: LaunchItem[]): LaunchItem[] {
  return [...list].sort((a, b) => {
    if (b.signalScore !== a.signalScore) return b.signalScore - a.signalScore;
    if (b.momentumScore !== a.momentumScore) return b.momentumScore - a.momentumScore;
    return b.claimCount - a.claimCount;
  });
}

function applyFilter(list: LaunchItem[], filter: FilterLabel): LaunchItem[] {
  if (filter === 'High Signal') return list.filter((launch) => launch.signalScore >= 75);
  if (filter === 'Active') return list.filter((launch) => launch.status === 'active');
  if (filter === 'Trending') return list.filter((launch) => launch.status === 'trending');
  return list;
}

export function DiscoverPage() {
  const [activeTab, setActiveTab] = useState<LaunchTab>('Rising');
  const [activeFilter, setActiveFilter] = useState<FilterLabel>('All');
  const navigate = useNavigate();
  const { launches, creators, watchlist, toggleWatchlist, mode, error } = useBeacn();

  const pageState = useMemo(() => {
    const rankedLaunches = sortBySignal(launches);
    const newLaunches = launches.filter((launch) => launch.status === 'new');
    const watchlistLaunches = rankedLaunches.filter((launch) => watchlist.includes(launch.id));

    const hasRealNewLaunches = newLaunches.length > 0;
    const newTabPool = hasRealNewLaunches ? sortBySignal(newLaunches) : rankedLaunches;
    const risingTabPool = rankedLaunches;
    const watchlistPool = watchlistLaunches;

    if (activeTab === 'Watchlist') {
      const filtered = applyFilter(watchlistPool, activeFilter);
      return {
        banner:
          watchlistPool.length === 0
            ? 'Your watchlist is empty. Save launches to keep them here.'
            : null,
        featuredTitle: 'Watchlist Highlights',
        sectionTitle: 'Saved Launches',
        featuredLaunches: filtered.slice(0, 3),
        sectionLaunches: filtered.slice(3, 12),
        sectionEmptyMessage:
          watchlistPool.length === 0
            ? 'Save a launch from Discover or Trending and it will show up here.'
            : 'No saved launches match the current filter.',
      };
    }

    if (activeTab === 'New') {
      const filtered = applyFilter(newTabPool, activeFilter);
      const featuredLaunches = filtered.slice(0, 3);
      const sectionLaunches = filtered.slice(3, 12);

      return {
        banner: hasRealNewLaunches ? null : 'No pre-launch items are available right now, so Beacn is showing the latest live launches instead.',
        featuredTitle: hasRealNewLaunches ? 'Featured New Launches' : 'Featured Latest Launches',
        sectionTitle: hasRealNewLaunches ? 'More New Launches' : 'Latest from the Feed',
        featuredLaunches,
        sectionLaunches,
        sectionEmptyMessage: 'No launches match the current filter.',
      };
    }

    const filtered = applyFilter(risingTabPool, activeFilter);
    return {
      banner: null,
      featuredTitle: 'Featured Launches',
      sectionTitle: 'Trending Launches',
      featuredLaunches: filtered.slice(0, 3),
      sectionLaunches: filtered.slice(3, 12),
      sectionEmptyMessage: 'Nothing to show here yet.',
    };
  }, [activeFilter, activeTab, launches, watchlist]);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-[var(--text-primary)] mb-3">Discover promising creator launches early</h1>
          <p className="text-lg text-[var(--text-secondary)]">Track high-signal launches and creators in the Bags ecosystem</p>
          {mode !== 'live' ? (
            <p className="mt-3 text-sm text-[var(--warning)]">
              Showing fallback data. {error || 'Add a valid Bags API key to load live launches.'}
            </p>
          ) : null}
          {pageState.banner ? <p className="mt-3 text-sm text-[var(--text-secondary)]">{pageState.banner}</p> : null}
        </div>

        <div className="mb-6">
          <Tabs tabs={['New', 'Rising', 'Top Creators', 'Watchlist']} activeTab={activeTab} onTabChange={(tab) => setActiveTab(tab as LaunchTab)} />
        </div>

        <div className="flex gap-3 mb-8 flex-wrap">
          {(['All', 'High Signal', 'Active', 'Trending'] as FilterLabel[]).map((label) => (
            <FilterChip key={label} label={label} active={activeFilter === label} onClick={() => setActiveFilter(label)} />
          ))}
        </div>

        {activeTab === 'Top Creators' ? (
          <section>
            <h2 className="text-2xl text-[var(--text-primary)] mb-6">Top Creators</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {creators.slice(0, 9).map((creator) => (
                <CreatorCard
                  key={creator.id}
                  name={creator.name}
                  address={creator.address}
                  totalLaunches={creator.totalLaunches}
                  totalFees={creator.totalFees}
                  ranking={creator.ranking}
                  onClick={() => navigate(`/app/creator/${creator.id}`)}
                />
              ))}
            </div>
          </section>
        ) : (
          <>
            <section className="mb-12">
              <h2 className="text-2xl text-[var(--text-primary)] mb-6">{pageState.featuredTitle}</h2>
              {pageState.featuredLaunches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pageState.featuredLaunches.map((launch) => (
                    <LaunchCard
                      key={launch.id}
                      {...launch}
                      creator={launch.creatorName}
                      isWatchlisted={watchlist.includes(launch.id)}
                      onWatchlistToggle={() => toggleWatchlist(launch.id)}
                      onClick={() => navigate(`/app/project/${launch.id}`)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyCard message={pageState.sectionEmptyMessage} />
              )}
            </section>

            <section className="mb-12">
              <h2 className="text-2xl text-[var(--text-primary)] mb-6">{pageState.sectionTitle}</h2>
              {pageState.sectionLaunches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {pageState.sectionLaunches.map((launch) => (
                    <LaunchCard
                      key={launch.id}
                      {...launch}
                      creator={launch.creatorName}
                      isWatchlisted={watchlist.includes(launch.id)}
                      onWatchlistToggle={() => toggleWatchlist(launch.id)}
                      onClick={() => navigate(`/app/project/${launch.id}`)}
                    />
                  ))}
                </div>
              ) : (
                <EmptyCard message={pageState.sectionEmptyMessage} />
              )}
            </section>

            <section>
              <h2 className="text-2xl text-[var(--text-primary)] mb-6">Top Creators</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {creators.slice(0, 3).map((creator) => (
                  <CreatorCard
                    key={creator.id}
                    name={creator.name}
                    address={creator.address}
                    totalLaunches={creator.totalLaunches}
                    totalFees={creator.totalFees}
                    ranking={creator.ranking}
                    onClick={() => navigate(`/app/creator/${creator.id}`)}
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

function EmptyCard({ message }: { message: string }) {
  return (
    <div className="bg-[var(--elevated)] border border-dashed border-[var(--border-color)] rounded-lg p-8 text-center text-[var(--text-secondary)]">
      {message}
    </div>
  );
}
