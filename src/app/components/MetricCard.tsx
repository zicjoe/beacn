import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string;
  change?: number;
  trend?: 'up' | 'down';
  icon?: React.ReactNode;
}

export function MetricCard({ label, value, change, trend, icon }: MetricCardProps) {
  return (
    <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6 hover:border-[var(--brand)]/30 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="text-[var(--text-secondary)] text-sm">{label}</div>
        {icon && <div className="text-[var(--brand)]">{icon}</div>}
      </div>
      <div className="text-[var(--text-primary)] text-3xl mb-2">{value}</div>
      {change !== undefined && (
        <div className={`flex items-center gap-1 text-sm ${trend === 'up' ? 'text-[var(--positive)]' : 'text-[var(--warning)]'}`}>
          {trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{Math.abs(change)}%</span>
        </div>
      )}
    </div>
  );
}
