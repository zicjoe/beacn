import React from 'react';
import { Bell, Link as LinkIcon, Palette, User } from 'lucide-react';
import { Button } from '../components/Button';
import { useBeacn } from '../providers/BeacnProvider';

export function SettingsPage() {
  const { settings, updateSettings } = useBeacn();

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl text-[var(--text-primary)] mb-3">Settings</h1>
          <p className="text-lg text-[var(--text-secondary)]">Manage your account, preferences, and notification settings</p>
        </div>

        <div className="space-y-8">
          <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6"><User className="w-5 h-5 text-[var(--brand)]" /><h2 className="text-xl text-[var(--text-primary)]">Account</h2></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Field label="Display name" value="Beacn Builder" />
              <Field label="Wallet" value="Connect wallet" />
            </div>
          </div>

          <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6"><Bell className="w-5 h-5 text-[var(--brand)]" /><h2 className="text-xl text-[var(--text-primary)]">Notifications</h2></div>
            <div className="space-y-4">
              <ToggleRow label="Email notifications" checked={settings.emailNotifications} onChange={(checked) => updateSettings({ emailNotifications: checked })} />
              <ToggleRow label="Push notifications" checked={settings.pushNotifications} onChange={(checked) => updateSettings({ pushNotifications: checked })} />
              <ToggleRow label="Watchlist alerts" checked={settings.watchlistAlerts} onChange={(checked) => updateSettings({ watchlistAlerts: checked })} />
              <ToggleRow label="Weekly digest" checked={settings.weeklyDigest} onChange={(checked) => updateSettings({ weeklyDigest: checked })} />
            </div>
          </div>

          <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6"><Palette className="w-5 h-5 text-[var(--brand)]" /><h2 className="text-xl text-[var(--text-primary)]">Appearance</h2></div>
            <div>
              <label className="text-[var(--text-secondary)] text-sm mb-2 block">Theme</label>
              <select className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none focus:border-[var(--brand)]" value={settings.theme} onChange={(event) => updateSettings({ theme: event.target.value as typeof settings.theme })}>
                <option value="dark">Dark</option>
                <option value="light">Light</option>
                <option value="auto">Auto</option>
              </select>
            </div>
          </div>

          <div className="bg-[var(--elevated)] border border-[var(--border-color)] rounded-lg p-6">
            <div className="flex items-center gap-3 mb-6"><LinkIcon className="w-5 h-5 text-[var(--brand)]" /><h2 className="text-xl text-[var(--text-primary)]">Connected Accounts</h2></div>
            <div className="space-y-3">
              {['Twitter', 'Discord'].map((account) => (
                <div key={account} className="flex items-center justify-between p-4 bg-[var(--surface)] border border-[var(--border-color)] rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[var(--brand)]/10 rounded-lg flex items-center justify-center"><span className="text-[var(--brand)]">{account[0]}</span></div>
                    <div><div className="text-[var(--text-primary)]">{account}</div><div className="text-[var(--text-secondary)] text-sm">Not connected</div></div>
                  </div>
                  <Button variant="secondary" size="sm">Connect</Button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end"><Button variant="primary">Save Changes</Button></div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <label className="text-[var(--text-secondary)] text-sm mb-2 block">{label}</label>
      <input value={value} readOnly className="w-full bg-[var(--surface)] border border-[var(--border-color)] rounded-lg px-4 py-3 text-[var(--text-primary)] focus:outline-none" />
    </div>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-[var(--border-color)] last:border-0">
      <div className="text-[var(--text-primary)]">{label}</div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input type="checkbox" className="sr-only peer" checked={checked} onChange={(event) => onChange(event.target.checked)} />
        <div className="w-11 h-6 bg-[var(--surface)] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand)]"></div>
      </label>
    </div>
  );
}
