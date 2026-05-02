import React from 'react';
import { Sparkles } from 'lucide-react';

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-[28px] border border-dashed border-[rgba(200,155,60,0.22)] bg-[rgba(200,155,60,0.05)] p-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[rgba(200,155,60,0.2)] bg-[rgba(200,155,60,0.08)] text-[var(--brand)]">
        <Sparkles className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg text-[var(--text-primary)]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[var(--text-secondary)]">{body}</p>
    </div>
  );
}
