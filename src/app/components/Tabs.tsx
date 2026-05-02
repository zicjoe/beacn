import React from 'react';

interface TabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Tabs({ tabs, activeTab, onTabChange }: TabsProps) {
  return (
    <div className="flex gap-1 bg-[var(--surface)] p-1 rounded-lg border border-[var(--border-color)]">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-4 py-2 rounded-md transition-all duration-200 ${
            activeTab === tab
              ? 'bg-[var(--elevated)] text-[var(--text-primary)] shadow-sm'
              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

interface FilterChipProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function FilterChip({ label, active = false, onClick }: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm transition-all duration-200 border ${
        active
          ? 'bg-[var(--brand)]/10 text-[var(--brand)] border-[var(--brand)]/30'
          : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border-color)] hover:border-[var(--brand)]/20 hover:text-[var(--text-primary)]'
      }`}
    >
      {label}
    </button>
  );
}
