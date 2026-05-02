import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Activity, ExternalLink, Star, TrendingUp, User, Zap } from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { MetricCard } from '../components/MetricCard';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useBeacn } from '../providers/BeacnProvider';

export function ProjectDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getLaunchById, creators, watchlist, toggleWatchlist } = useBeacn();
  const launch = getLaunchById(id);
  const creator = creators.find((entry) => entry.id === launch?.creatorId);

  const chartData = useMemo(
    () =>
      launch
        ? [
            { time: 'Feed', value: Math.max(launch.signalScore - 18, 20) },
            { time: 'Signal', value: Math.max(launch.signalScore - 10, 30) },
            { time: 'Fees', value: Math.max(launch.signalScore - 6, 40) },
            { time: 'Claims', value: Math.max(launch.signalScore - 2, 45) },
            { time: 'Now', value: launch.signalScore },
          ]
        : [],
    [launch],
  );

  if (!launch) {
    return (
      <div className="p-8">
        <div className="max-w-5xl mx-auto bg-[var(--elevated)] border border-dashed border-[var(--border-color)] rounded-lg p-8 text-center text-[var(--text-secondary)]">
          Project not found.
        </div>
      </div>
    );
  }

  const relatedLaunches = creators.find((entry) => entry.id === launch.creatorId)?.launches.filter((item) => item.id !== launch.id).slice(0, 3) ?? [];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-3">
                <h1 className="text-4xl text-[var(--text-primary)]">{launch.name}</h1>
                <Badge variant={launch.status === 'new' ? 'success' : launch.status === 'trending' ? 'warning' : 'default'}>{launch.status}</Badge>
              </div>
              <div className="flex items-center gap-6 text-[var(--text-secondary)] flex-wrap">
                <span className="font-mono">{launch.symbol}</span>
                <span>•</span>
                <span>Created by {launch.creatorName}</span>
                <span>•</span>
                <span>{launch.launchTime}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" onClick={() => toggleWatchlist(launch.id)}>
                <Star className={`w-5 h-5 ${watchlist.includes(launch.id) ? 'fill-[var(--brand)] text-[var(--brand)]' : ''}`} />
                Watchlist
              </Button>
              {launch.website ? (
                <Button variant="secondary" onClick={() => window.open(launch.website, '_blank', 'noopener,noreferrer')}>
                  <ExternalLink className="w-5 h-5" />
                  View site
                </Button>
              ) : null}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard label="Signal Score" value={`${launch.signalScore}/100`} change={12} trend="up" icon={<Zap className="w-5 h-5" />} />
          <MetricCard label="Lifetime Fees" value={launch.lifetimeFees} change={24} trend="up" icon={<TrendingUp className="w-5 h-5" />} />
          <MetricCard label="Claim Activity" value={String(launch.claimCount)} change={launch.claimCount > 0 ? 8 : 0} trend={launch.claimCount > 0 ? 'up' : 'down'} icon={<Activity className="w-5 h-5" />} />
          <MetricCard label="Momentum Score" value={`${launch.momentumScore}/100`} change={6} trend="up" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-4">Overview</h2>
              <p className="text-[var(--text-secondary)] leading-relaxed">{launch.description}</p>
            </div>

            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Signal Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                  <XAxis dataKey="time" stroke="var(--text-secondary)" style={{ fontSize: '12px' }} />
                  <YAxis stroke="var(--text-secondary)" style={{ fontSize: '12px' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--elevated)',
                      border: '1px solid var(--border-color)',
                      borderRadius: '8px',
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Line type="monotone" dataKey="value" stroke="var(--brand)" strokeWidth={2} dot={{ fill: 'var(--brand)', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {[
                  `Creator profile linked as ${launch.creatorName}`,
                  `${launch.claimCount || 0} claimers tracked for this launch`,
                  `Lifetime fees currently at ${launch.lifetimeFees}`,
                  `${launch.rawStatus.replaceAll('_', ' ')} status from Bags feed`,
                ].map((text, index) => (
                  <div key={text} className="flex items-center justify-between py-3 border-b border-[var(--border-color)] last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${index % 2 === 0 ? 'bg-[var(--positive)]' : 'bg-[var(--brand)]'}`}></div>
                      <span className="text-[var(--text-primary)]">{text}</span>
                    </div>
                    <span className="text-[var(--text-secondary)] text-sm">Live snapshot</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Quick Facts</h2>
              <div className="space-y-4">
                <FactRow label="Token Mint" value={launch.tokenMint} mono />
                <FactRow label="Feed Status" value={launch.rawStatus.replaceAll('_', ' ')} />
                <FactRow label="Twitter" value={launch.twitter || 'Not provided'} />
                <FactRow label="Pool Key" value={launch.dbcPoolKey || 'Not provided'} mono />
              </div>
            </div>

            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Creator</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate(`/app/creator/${launch.creatorId}`)}>
                  <div className="w-12 h-12 rounded-full bg-[var(--surface)] border border-[var(--border-color)] flex items-center justify-center overflow-hidden">
                    {launch.creatorPfp ? <img src={launch.creatorPfp} alt={launch.creatorName} className="w-full h-full object-cover" /> : <User className="w-6 h-6 text-[var(--brand)]" />}
                  </div>
                  <div>
                    <div className="text-[var(--text-primary)]">{launch.creatorName}</div>
                    <div className="text-[var(--text-secondary)] text-sm font-mono">{launch.creator}</div>
                  </div>
                </div>
                <div className="pt-4 border-t border-[var(--border-color)] space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Total Launches</span>
                    <span className="text-[var(--text-primary)]">{creator?.totalLaunches ?? 1}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Total Fees</span>
                    <span className="text-[var(--positive)]">{creator?.totalFees ?? launch.lifetimeFees}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--text-secondary)]">Rank</span>
                    <span className="text-[var(--text-primary)]">#{creator?.ranking ?? '—'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
              <h2 className="text-xl text-[var(--text-primary)] mb-6">Related Launches</h2>
              <div className="space-y-3">
                {relatedLaunches.length > 0 ? (
                  relatedLaunches.map((item) => (
                    <button key={item.id} className="w-full text-left p-3 rounded-lg bg-[var(--surface)] hover:bg-[var(--surface)]/80 border border-[var(--border-color)] transition-colors" onClick={() => navigate(`/app/project/${item.id}`)}>
                      <div className="text-[var(--text-primary)]">{item.name}</div>
                      <div className="text-[var(--text-secondary)] text-sm">{item.lifetimeFees}</div>
                    </button>
                  ))
                ) : (
                  <p className="text-[var(--text-secondary)] text-sm">No related launches yet.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FactRow({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <div className="text-[var(--text-secondary)] text-sm mb-1">{label}</div>
      <div className={`text-[var(--text-primary)] ${mono ? 'font-mono text-sm break-all' : ''}`}>{value}</div>
    </div>
  );
}
