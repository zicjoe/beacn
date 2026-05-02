import React from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp } from 'lucide-react';
import { LaunchCard } from '../components/LaunchCard';
import { useBeacn } from '../providers/BeacnProvider';

export function TrendingPage() {
  const navigate = useNavigate();
  const { launches, watchlist, toggleWatchlist } = useBeacn();
  const trendingLaunches = [...launches].sort((a, b) => b.signalScore - a.signalScore).slice(0, 12);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="w-8 h-8 text-[var(--brand)]" />
            <h1 className="text-4xl text-[var(--text-primary)]">Trending Launches</h1>
          </div>
          <p className="text-lg text-[var(--text-secondary)]">Top momentum gainers from the current Bags launch feed</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingLaunches.map((launch) => (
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
      </div>
    </div>
  );
}
