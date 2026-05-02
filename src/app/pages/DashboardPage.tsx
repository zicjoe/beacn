import React, { useMemo } from 'react';
import { Activity, Award, TrendingUp, Zap } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { MetricCard } from '../components/MetricCard';
import { Badge } from '../components/Badge';
import { useBeacn } from '../providers/BeacnProvider';

export function DashboardPage() {
  const { launches, creators, watchlist } = useBeacn();
  const trackedLaunches = launches.filter((launch) => watchlist.includes(launch.id));
  const dashboardLaunches = trackedLaunches.length > 0 ? trackedLaunches : launches.slice(0, 3);
  const primaryCreator = creators[0];

  const performanceData = useMemo(
    () =>
      dashboardLaunches.map((launch, index) => ({
        name: launch.symbol || `L${index + 1}`,
        fees: Number(launch.lifetimeFees.replace(' SOL', '').replace(/,/g, '')) || 0,
      })),
    [dashboardLaunches],
  );

  const totalFees = dashboardLaunches.reduce((sum, launch) => sum + (Number(launch.lifetimeFees.replace(' SOL', '').replace(/,/g, '')) || 0), 0);
  const totalClaims = dashboardLaunches.reduce((sum, launch) => sum + launch.claimCount, 0);
  const averageSignal = dashboardLaunches.length > 0 ? Math.round(dashboardLaunches.reduce((sum, launch) => sum + launch.signalScore, 0) / dashboardLaunches.length) : 0;

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-[var(--text-primary)] mb-3">Creator Dashboard</h1>
          <p className="text-lg text-[var(--text-secondary)]">Track launches, fees, momentum, and ecosystem ranking</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard label="Tracked Launches" value={String(dashboardLaunches.length)} icon={<Zap className="w-5 h-5" />} />
          <MetricCard label="Total Fees" value={`${totalFees.toLocaleString(undefined, { maximumFractionDigits: 2 })} SOL`} change={24} trend="up" icon={<TrendingUp className="w-5 h-5" />} />
          <MetricCard label="Total Claims" value={String(totalClaims)} change={18} trend="up" icon={<Activity className="w-5 h-5" />} />
          <MetricCard label="Top Creator Rank" value={primaryCreator ? `#${primaryCreator.ranking}` : '—'} change={3} trend="up" icon={<Award className="w-5 h-5" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Fee Performance</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="name" stroke="var(--text-secondary)" style={{ fontSize: '12px' }} />
                  <YAxis stroke="var(--text-secondary)" style={{ fontSize: '12px' }} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--elevated)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-primary)' }} />
                  <Bar dataKey="fees" fill="var(--brand)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Tracked Launches</h2>
              <div className="space-y-4">
                {dashboardLaunches.map((launch) => (
                  <div key={launch.id} className="bg-[var(--surface)] border border-[var(--border-color)] rounded-lg p-4 hover:border-[var(--brand)]/30 transition-all cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-[var(--text-primary)]">{launch.name}</h3>
                          <Badge variant={launch.status === 'trending' ? 'warning' : launch.status === 'new' ? 'success' : 'default'}>{launch.status}</Badge>
                        </div>
                        <div className="text-[var(--text-secondary)] text-sm">{launch.symbol}</div>
                      </div>
                      <div className="text-[var(--brand)]">{launch.signalScore}/100</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-[var(--text-secondary)] mb-1">Lifetime Fees</div>
                        <div className="text-[var(--positive)]">{launch.lifetimeFees}</div>
                      </div>
                      <div>
                        <div className="text-[var(--text-secondary)] mb-1">Claim Activity</div>
                        <div className="text-[var(--text-primary)]">{launch.claimCount}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Ecosystem Ranking</h2>
              <div className="space-y-4">
                {creators.slice(0, 5).map((creator) => (
                  <div key={creator.id} className="flex items-center justify-between py-2">
                    <div>
                      <div className="text-[var(--text-primary)]">{creator.name}</div>
                      <div className="text-[var(--text-secondary)] text-sm">{creator.totalFees}</div>
                    </div>
                    <span className="text-[var(--brand)]">#{creator.ranking}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Quick Insights</h2>
              <div className="space-y-4 text-sm">
                <Insight label="Average signal" value={`${averageSignal}/100`} />
                <Insight label="Watchlist coverage" value={`${watchlist.length} launches`} />
                <Insight label="Top creator" value={primaryCreator?.name ?? 'No live data yet'} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Insight({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
      <span className="text-[var(--text-secondary)]">{label}</span>
      <span className="text-[var(--text-primary)]">{value}</span>
    </div>
  );
}
