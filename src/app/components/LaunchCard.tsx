import React from 'react';
import { Star } from 'lucide-react';
import { Badge } from './Badge';

interface LaunchCardProps {
  name: string;
  symbol: string;
  creator: string;
  signalScore: number;
  lifetimeFees: string;
  status: 'active' | 'trending' | 'new';
  launchTime: string;
  isWatchlisted?: boolean;
  onWatchlistToggle?: () => void;
  onClick?: () => void;
}

export function LaunchCard({
  name,
  symbol,
  creator,
  signalScore,
  lifetimeFees,
  status,
  launchTime,
  isWatchlisted = false,
  onWatchlistToggle,
  onClick
}: LaunchCardProps) {
  return (
    <div
      className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-5 hover:border-[var(--brand)]/50 hover:shadow-lg hover:shadow-[var(--brand)]/10 transition-all duration-200 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-[var(--text-primary)] text-lg group-hover:text-[var(--brand)] transition-colors">
              {name}
            </h3>
            <Badge variant={status === 'new' ? 'success' : status === 'trending' ? 'warning' : 'default'}>
              {status}
            </Badge>
          </div>
          <div className="text-[var(--text-secondary)] text-sm">{symbol}</div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onWatchlistToggle?.();
          }}
          className="p-2 hover:bg-[var(--surface)] rounded-lg transition-colors"
        >
          <Star className={`w-5 h-5 ${isWatchlisted ? 'fill-[var(--brand)] text-[var(--brand)]' : 'text-[var(--text-secondary)]'}`} />
        </button>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Creator</span>
          <span className="text-[var(--text-primary)] font-mono">{creator}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Signal Score</span>
          <span className="text-[var(--brand)]">{signalScore}/100</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Lifetime Fees</span>
          <span className="text-[var(--positive)]">{lifetimeFees}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-[var(--text-secondary)]">Launched</span>
          <span className="text-[var(--text-secondary)]">{launchTime}</span>
        </div>
      </div>
    </div>
  );
}
