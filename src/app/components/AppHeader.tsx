import React, { useState } from 'react';
import { Bell, RefreshCw, Wallet } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { Button } from './Button';
import { useBeacn } from '../providers/BeacnProvider';

export function AppHeader() {
  const [searchValue, setSearchValue] = useState('');
  const { mode, refresh, lastSync, isRefreshing } = useBeacn();

  return (
    <div className="h-20 bg-[var(--surface)] border-b border-[var(--border-color)] px-8 flex items-center justify-between gap-6">
      <div className="flex-1 max-w-2xl">
        <SearchBar
          placeholder="Search launches, creators, or projects..."
          value={searchValue}
          onChange={setSearchValue}
        />
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden xl:flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border-color)] bg-[var(--elevated)]">
          <span className={`inline-block w-2.5 h-2.5 rounded-full ${mode === 'live' ? 'bg-[var(--positive)]' : mode === 'loading' ? 'bg-[var(--warning)]' : 'bg-[var(--text-secondary)]'}`} />
          <span className="text-sm text-[var(--text-primary)] uppercase tracking-wide">{mode}</span>
          {lastSync ? <span className="text-xs text-[var(--text-secondary)]">{lastSync}</span> : null}
        </div>

        <Button variant="secondary" size="sm" onClick={() => void refresh()} disabled={isRefreshing}>
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>

        <button className="p-2 hover:bg-[var(--elevated)] rounded-lg transition-colors relative">
          <Bell className="w-5 h-5 text-[var(--text-secondary)]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[var(--brand)] rounded-full"></span>
        </button>

        <button className="flex items-center gap-2 px-4 py-2 bg-[var(--elevated)] hover:bg-[var(--brand)]/10 border border-[var(--border-color)] rounded-lg transition-all duration-200 group">
          <Wallet className="w-5 h-5 text-[var(--brand)]" />
          <span className="text-[var(--text-primary)] font-mono text-sm">Connect wallet</span>
        </button>
      </div>
    </div>
  );
}
