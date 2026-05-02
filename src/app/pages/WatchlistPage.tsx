import React from 'react';
import { Star, TrendingDown, TrendingUp } from 'lucide-react';
import { Badge } from '../components/Badge';
import { useBeacn } from '../providers/BeacnProvider';

export function WatchlistPage() {
  const { launches, watchlist, settings, updateSettings } = useBeacn();
  const items = launches.filter((launch) => watchlist.includes(launch.id));

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <Star className="w-8 h-8 text-[var(--brand)]" />
            <h1 className="text-4xl text-[var(--text-primary)]">Watchlist</h1>
          </div>
          <p className="text-lg text-[var(--text-secondary)]">Track your saved launches and manage alerts</p>
        </div>

        {items.length === 0 ? (
          <div className="bg-[var(--elevated)] border border-dashed border-[var(--border-color)] rounded-lg p-10 text-center">
            <p className="text-[var(--text-primary)] mb-2">Your watchlist is empty.</p>
            <p className="text-[var(--text-secondary)]">Star a launch from Discover or Trending to track it here.</p>
          </div>
        ) : (
          <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[var(--surface)] border-b border-[var(--border-color)]">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm text-[var(--text-secondary)]">Project</th>
                    <th className="text-left px-6 py-4 text-sm text-[var(--text-secondary)]">Creator</th>
                    <th className="text-left px-6 py-4 text-sm text-[var(--text-secondary)]">Signal</th>
                    <th className="text-left px-6 py-4 text-sm text-[var(--text-secondary)]">Movement</th>
                    <th className="text-left px-6 py-4 text-sm text-[var(--text-secondary)]">Status</th>
                    <th className="text-left px-6 py-4 text-sm text-[var(--text-secondary)]">Lifetime Fees</th>
                    <th className="text-left px-6 py-4 text-sm text-[var(--text-secondary)]">Alerts</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => {
                    const rising = item.status !== 'active';
                    const movement = item.status === 'trending' ? '+12%' : item.status === 'new' ? '+6%' : '-2%';
                    return (
                      <tr key={item.id} className="border-b border-[var(--border-color)] last:border-0 hover:bg-[var(--surface)] transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <div className="text-[var(--text-primary)] mb-1">{item.name}</div>
                            <div className="text-[var(--text-secondary)] text-sm">{item.symbol}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4"><span className="text-[var(--text-primary)] text-sm">{item.creatorName}</span></td>
                        <td className="px-6 py-4"><span className="text-[var(--brand)]">{item.signalScore}/100</span></td>
                        <td className="px-6 py-4">
                          <div className={`flex items-center gap-1 ${rising ? 'text-[var(--positive)]' : 'text-[var(--warning)]'}`}>
                            {rising ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                            <span>{movement}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <Badge variant={item.status === 'new' ? 'success' : item.status === 'trending' ? 'warning' : 'default'}>{item.status}</Badge>
                        </td>
                        <td className="px-6 py-4"><span className="text-[var(--positive)]">{item.lifetimeFees}</span></td>
                        <td className="px-6 py-4">
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              className="sr-only peer"
                              checked={settings.watchlistAlerts}
                              onChange={(event) => updateSettings({ watchlistAlerts: event.target.checked })}
                            />
                            <div className="w-11 h-6 bg-[var(--surface)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand)]"></div>
                          </label>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
