'use client';

import { useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

function FolderBoxSkeleton() {
  return (
    <div className="bg-[var(--d-card)] rounded-3xl p-6 border border-[var(--d-border)] flex flex-col break-inside-avoid mb-6">
      {/* Folder header */}
      <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-[var(--d-border)]">
        <div className="size-9 rounded-lg sv-shimmer shrink-0" />
        <div className="h-6 w-36 rounded-md sv-shimmer" />
        <div className="ml-auto flex items-center space-x-3">
          <div className="hidden sm:block h-7 w-28 rounded-lg sv-shimmer" />
          <div className="h-6 w-14 rounded-full sv-shimmer" />
        </div>
      </div>

      {/* 3 cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[0, 1, 2].map((idx) => (
          <div
            key={idx}
            className="flex flex-col rounded-2xl border border-[var(--d-border)] bg-[var(--d-card-inner)] overflow-hidden"
          >
            <div className="aspect-video w-full sv-shimmer" />
            <div className="p-3 flex flex-col flex-1">
              <div className="h-3.5 w-full rounded sv-shimmer mb-2" />
              <div className="h-3.5 w-3/4 rounded sv-shimmer mb-4" />
              <div className="mt-auto pt-3 border-t border-[var(--d-border)] flex items-center justify-between">
                <div className="h-3 w-12 rounded sv-shimmer" />
                <div className="h-3 w-14 rounded sv-shimmer" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), 15000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      aria-busy="true"
      aria-label="Loading Super Vault"
      className="sv-dash min-h-screen bg-[#f9f9fb] text-zinc-800 font-sans flex flex-col overflow-x-hidden"
    >
      {/* Navbar Pill Skeleton */}
      <header className="sticky top-0 z-40 pt-3 px-6 md:px-12 bg-gradient-to-b from-[var(--d-bg)] from-65% to-transparent shrink-0">
        <div className="mx-auto flex max-w-7xl min-h-[60px] items-center justify-between gap-3 rounded-full border border-[var(--line)] bg-[var(--card)] py-2.5 pl-5 pr-2.5 backdrop-blur-sm shadow-sm">
          <div className="flex items-center gap-2">
            <div className="size-5 rounded-md sv-shimmer" />
            <div className="h-4 w-24 rounded-md sv-shimmer" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-8 w-14 rounded-full sv-shimmer" />
            <div className="h-10 w-10 min-[480px]:w-24 rounded-full sv-shimmer" />
          </div>
        </div>
      </header>

      <main className="flex-1 w-full p-6 md:p-12">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Drop Zone & Action Bar */}
          <div className="w-full max-w-4xl mx-auto flex flex-col space-y-6">
            {timedOut && (
              <div
                role="status"
                className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl border border-[var(--d-border)] bg-[var(--d-card)] px-4 py-3 text-sm"
              >
                <span className="text-[var(--d-muted)]">
                  Taking longer than expected to load your vault.
                </span>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F46E5] hover:bg-[#4338CA] px-3.5 py-1.5 text-xs font-medium text-white transition-colors cursor-pointer shrink-0"
                >
                  <RefreshCw className="size-3.5" aria-hidden />
                  <span>Try again</span>
                </button>
              </div>
            )}

            {/* Drop Zone */}
            <div className="w-full max-w-4xl mx-auto border-2 border-dashed border-[var(--d-border)] rounded-3xl p-8 flex flex-col items-center justify-center space-y-4 bg-[var(--d-card)]">
              <div className="flex items-center justify-center space-x-6">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="size-7 rounded-lg sv-shimmer" />
                ))}
              </div>
              <div className="flex flex-col items-center space-y-2 w-full">
                <div className="h-4 w-72 max-w-full rounded-md sv-shimmer" />
                <div className="h-3 w-48 max-w-full rounded-md sv-shimmer" />
              </div>
            </div>

            {/* Action Bar: Search, URL Box, New Folder */}
            <div className="w-full flex flex-col sm:flex-row sm:items-center gap-3">
              <div className="w-full sm:w-[35%] sm:shrink-0 h-12 bg-[var(--d-card)] border border-[var(--d-border)] rounded-xl flex items-center px-3.5 gap-2.5">
                <div className="size-4 rounded sv-shimmer shrink-0" />
                <div className="h-3.5 flex-1 rounded sv-shimmer" />
              </div>
              <div className="w-full sm:flex-1 h-12 bg-[var(--d-card)] border border-[var(--d-border)] rounded-xl flex items-center pl-3.5 pr-1.5 gap-2.5">
                <div className="size-4 rounded sv-shimmer shrink-0" />
                <div className="h-3.5 flex-1 rounded sv-shimmer" />
                <div className="h-9 w-16 rounded-lg sv-shimmer shrink-0" />
              </div>
              <div className="w-full sm:w-32 h-12 bg-[var(--d-card)] border border-[var(--d-border)] rounded-xl flex items-center justify-center px-4 gap-2 shrink-0">
                <div className="size-4 rounded sv-shimmer shrink-0" />
                <div className="h-3.5 w-16 rounded sv-shimmer" />
              </div>
            </div>
          </div>

          {/* Two Folder Boxes */}
          <div className="columns-1 lg:columns-2 gap-6">
            <FolderBoxSkeleton />
            <FolderBoxSkeleton />
          </div>
        </div>
      </main>
    </div>
  );
}
