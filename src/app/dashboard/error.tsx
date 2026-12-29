'use client';

import { RefreshCw } from 'lucide-react';
import { VaultNavbar } from '@/components/vault/vault-shell';

export default function DashboardError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="sv-dash min-h-screen bg-[#f9f9fb] text-zinc-800 font-sans flex flex-col overflow-x-hidden">
      <VaultNavbar dashboardRight={<div className="h-10 w-10 min-[480px]:w-24" />} />
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl border border-[var(--d-border)] bg-[var(--d-card)] p-8 text-center space-y-4">
          <h2 className="text-lg font-semibold text-[var(--d-heading)]">
            Could not load your vault
          </h2>
          <p className="text-sm text-[var(--d-muted)]">
            A network or database error interrupted loading. Please try again.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] px-5 py-2.5 text-sm font-medium text-white transition-colors cursor-pointer"
          >
            <RefreshCw className="size-4" aria-hidden />
            <span>Try again</span>
          </button>
        </div>
      </main>
    </div>
  );
}
