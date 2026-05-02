import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { User, Award } from 'lucide-react';
import { MetricCard } from '../components/MetricCard';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useBeacn } from '../providers/BeacnProvider';

export function CreatorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getCreatorById, followedCreators, toggleFollowCreator } = useBeacn();
  const creator = getCreatorById(id);

  if (!creator) {
    return (
      <div className="p-8">
        <div className="max-w-5xl mx-auto bg-[var(--elevated)] border border-dashed border-[var(--border-color)] rounded-lg p-8 text-center text-[var(--text-secondary)]">
          Creator not found.
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-start gap-6 mb-6">
            <div className="w-20 h-20 rounded-full bg-[var(--surface)] border border-[var(--border-color)] flex items-center justify-center overflow-hidden">
              {creator.pfp ? <img src={creator.pfp} alt={creator.name} className="w-full h-full object-cover" /> : <User className="w-10 h-10 text-[var(--brand)]" />}
            </div>
            <div className="flex-1">
              <h1 className="text-4xl text-[var(--text-primary)] mb-2">{creator.name}</h1>
              <div className="text-[var(--text-secondary)] font-mono mb-4">{creator.address}</div>
              <Button variant="primary" onClick={() => toggleFollowCreator(creator.id)}>
                {followedCreators.includes(creator.id) ? 'Following' : 'Follow Creator'}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard label="Total Launches" value={String(creator.totalLaunches)} icon={<Award className="w-5 h-5" />} />
          <MetricCard label="Total Fees" value={creator.totalFees} />
          <MetricCard label="Total Claims" value={String(creator.totalClaims)} />
          <MetricCard label="Creator Rank" value={`#${creator.ranking}`} />
        </div>

        <div>
          <h2 className="text-2xl text-[var(--text-primary)] mb-6">Launches</h2>
          <div className="space-y-4">
            {creator.launches.map((launch) => (
              <div
                key={launch.id}
                className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6 hover:border-[var(--brand)]/30 transition-all cursor-pointer"
                onClick={() => navigate(`/app/project/${launch.id}`)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl text-[var(--text-primary)]">{launch.name}</h3>
                      <Badge variant={launch.status === 'trending' ? 'warning' : launch.status === 'new' ? 'success' : 'default'}>{launch.status}</Badge>
                    </div>
                    <div className="text-[var(--text-secondary)]">{launch.symbol}</div>
                  </div>
                  <div className="text-[var(--brand)] text-xl">{launch.signalScore}/100</div>
                </div>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-[var(--text-secondary)] text-sm mb-1">Lifetime Fees</div>
                    <div className="text-[var(--positive)]">{launch.lifetimeFees}</div>
                  </div>
                  <div>
                    <div className="text-[var(--text-secondary)] text-sm mb-1">Claim Activity</div>
                    <div className="text-[var(--text-primary)]">{launch.claimCount}</div>
                  </div>
                  <div>
                    <div className="text-[var(--text-secondary)] text-sm mb-1">Launch Status</div>
                    <div className="text-[var(--text-primary)] capitalize">{launch.rawStatus.replaceAll('_', ' ').toLowerCase()}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
