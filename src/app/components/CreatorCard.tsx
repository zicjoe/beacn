import React from 'react';
import { User } from 'lucide-react';

interface CreatorCardProps {
  name: string;
  address: string;
  totalLaunches: number;
  totalFees: string;
  ranking?: number;
  onClick?: () => void;
}

export function CreatorCard({ name, address, totalLaunches, totalFees, ranking, onClick }: CreatorCardProps) {
  return (
    <div
      className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-5 hover:border-[var(--brand)]/50 transition-all duration-200 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-[var(--surface)] flex items-center justify-center border border-[var(--border-color)]">
          <User className="w-6 h-6 text-[var(--brand)]" />
        </div>
        <div className="flex-1">
          <h3 className="text-[var(--text-primary)] mb-1 group-hover:text-[var(--brand)] transition-colors">
            {name}
          </h3>
          <div className="text-[var(--text-secondary)] text-sm font-mono mb-3">
            {address}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-[var(--text-secondary)] text-xs mb-1">Total Launches</div>
              <div className="text-[var(--text-primary)]">{totalLaunches}</div>
            </div>
            <div>
              <div className="text-[var(--text-secondary)] text-xs mb-1">Total Fees</div>
              <div className="text-[var(--positive)]">{totalFees}</div>
            </div>
          </div>
          {ranking && (
            <div className="mt-3 pt-3 border-t border-[var(--border-color)]">
              <span className="text-[var(--text-secondary)] text-xs">Rank #{ranking}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
