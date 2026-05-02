import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'brand';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const variants = {
    default: 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border-color)]',
    success: 'bg-[var(--positive)]/10 text-[var(--positive)] border-[var(--positive)]/20',
    warning: 'bg-[var(--warning)]/10 text-[var(--warning)] border-[var(--warning)]/20',
    brand: 'bg-[var(--brand)]/10 text-[var(--brand)] border-[var(--brand)]/20'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs border ${variants[variant]}`}>
      {children}
    </span>
  );
}
