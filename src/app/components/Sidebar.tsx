import React from 'react';
import { Compass, TrendingUp, Star, LayoutDashboard, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/app/discover', label: 'Discover', icon: Compass },
  { path: '/app/trending', label: 'Trending', icon: TrendingUp },
  { path: '/app/watchlist', label: 'Watchlist', icon: Star },
  { path: '/app/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/app/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 h-screen bg-[var(--surface)] border-r border-[var(--border-color)] flex flex-col">
      <div className="p-6 border-b border-[var(--border-color)]">
        <h1 className="text-2xl text-[var(--brand)]">Beacn</h1>
        <p className="text-xs text-[var(--text-secondary)] mt-1">Built for Bags</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-[var(--brand)]/10 text-[var(--brand)] border border-[var(--brand)]/20'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--elevated)]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[var(--border-color)]">
        <div className="text-xs text-[var(--text-secondary)]">Bags-native discovery platform</div>
      </div>
    </div>
  );
}
