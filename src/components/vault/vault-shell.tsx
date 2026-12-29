import Link from "next/link";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import { ShieldCheck } from "lucide-react";
import { CursorChain, ThemeToggle } from "./effects";

export const VAULT_THEME_CSS = `
html{scroll-behavior:smooth}
#sv-root{--bg:#F8F9FA;--fg:#18181B;--muted:#52525B;--line:#D4D4D8;--card:rgba(255,255,255,.88);--tile:rgba(244,244,245,.92);--blob:rgba(212,212,216,.55)}
html[data-theme=dark] #sv-root,#sv-root[data-theme=dark]{--bg:#0F1014;--fg:#F4F4F5;--muted:#A1A1AA;--line:#33343C;--card:rgba(30,31,38,.88);--tile:rgba(39,40,48,.92);--blob:rgba(63,63,70,.45);color-scheme:dark}
@media(pointer:fine){
  #sv-root, #sv-root a, #sv-root button, #sv-root label { cursor: none !important; }
  #sv-root input, #sv-root textarea { cursor: text !important; }
}
.sv-letter{display:inline-block;animation:sv-rise .7s cubic-bezier(.2,1.4,.4,1) both}
@keyframes sv-rise{from{opacity:0;transform:translate3d(0,.6em,0)}}
.sv-blob{position:absolute;width:30rem;height:30rem;border-radius:9999px;background:radial-gradient(circle,var(--blob) 0%,transparent 70%);will-change:transform,opacity;animation:sv-liquid 14s ease-in-out infinite alternate}
@keyframes sv-liquid{0%{opacity:.55;transform:translate3d(0,0,0) scale(1)}100%{opacity:.75;transform:translate3d(6vw,8vh,0) scale(1.08)}}
@keyframes sv-float{0%,100%{transform:translate3d(0,-6px,0)}50%{transform:translate3d(0,8px,0)}}
.sv-float{animation:sv-float 6s ease-in-out infinite}
#sv-root[data-hidden="true"] .sv-float,#sv-root[data-hidden="true"] .sv-blob,#sv-root[data-hidden="true"] .sv-logo-marquee,[data-offscreen="true"] .sv-logo-marquee,[data-offscreen="true"] .sv-float{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.sv-float,.sv-letter,.sv-blob,.sv-logo-marquee{animation:none!important}}
`;

export const darkPillButton =
  "rounded-full bg-[var(--fg)] px-5 py-2.5 font-medium text-[var(--bg)] hover:opacity-85";

export function VaultBackdrop() {
  return (
    <>
      <style>{VAULT_THEME_CSS}</style>
      <CursorChain />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[1050px] overflow-hidden [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
      >
        <div className="sv-blob -left-20 top-10" />
        <div className="sv-blob -right-24 top-60" />
        <div className="sv-blob bottom-0 left-1/3" />
      </div>
    </>
  );
}

export function VaultNavbar({
  showSectionLinks = true,
  authMode = false,
  dashboardRight,
}: {
  showSectionLinks?: boolean;
  authMode?: boolean;
  dashboardRight?: React.ReactNode;
}) {
  const isDashboard = Boolean(dashboardRight);

  if (isDashboard) {
    return (
      <header className="sticky top-0 z-40 pt-3 px-6 md:px-12 bg-gradient-to-b from-[var(--d-bg)] from-65% to-transparent shrink-0">
        <nav className="mx-auto flex max-w-7xl min-h-[60px] items-center justify-between gap-3 rounded-full border border-[var(--line)] bg-[var(--card)] py-2.5 pl-5 pr-2.5 text-sm text-[var(--fg)] shadow-sm backdrop-blur-sm">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-[var(--fg)] whitespace-nowrap min-w-0">
            <ShieldCheck className="size-5 shrink-0" aria-hidden />
            <span className="truncate">Super Vault</span>
          </Link>
          <div className="flex items-center gap-3 shrink-0">
            <div className="h-10 flex items-center">
              <ThemeToggle />
            </div>
            {dashboardRight}
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-3 z-20 mx-3">
      <nav className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-[var(--line)] bg-[var(--card)] py-2 pl-5 pr-2 text-sm backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <ShieldCheck className="size-5" aria-hidden />
          Super Vault
        </Link>
        {showSectionLinks && !authMode && (
          <div className="hidden gap-6 text-[var(--muted)] md:flex">
            <a href="#features">Features</a>
            <a href="#security">Security</a>
          </div>
        )}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {authMode ? (
            <Link href="/" className={`${darkPillButton} whitespace-nowrap`}>
              Back to home
            </Link>
          ) : (
            <>
              <SignedOut>
                <Link href="/sign-in" className="whitespace-nowrap px-2">
                  Sign in
                </Link>
                <Link href="/sign-up" className={`${darkPillButton} whitespace-nowrap`}>
                  Get Started
                </Link>
              </SignedOut>
              <SignedIn>
                <Link href="/dashboard" className={`${darkPillButton} whitespace-nowrap`}>
                  Go to Vault
                </Link>
                <UserButton />
              </SignedIn>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export function VaultFooter() {
  return (
    <footer className="mt-12 border-t border-[var(--line)] px-4 py-10 text-sm text-[var(--muted)]">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-semibold text-[var(--fg)]"
            >
              <ShieldCheck className="size-4" aria-hidden />
              <span>Super Vault</span>
            </Link>
            <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
              A private vault for your links, reels, videos, PDFs, docs and photos.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium md:justify-end">
            <a href="#features" className="transition hover:text-[var(--fg)]">
              Features
            </a>
            <a href="#security" className="transition hover:text-[var(--fg)]">
              Security
            </a>
            <Link href="/sign-in" className="transition hover:text-[var(--fg)]">
              Sign in
            </Link>
            <Link href="/sign-up" className="transition hover:text-[var(--fg)]">
              Get Started
            </Link>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[var(--line)] pt-6 text-center text-xs text-[var(--muted)] md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Super Vault. Designed and developed by Aditya Khadase.</p>
          <p>
            Built with Next.js, TypeScript, Tailwind CSS, Clerk, Prisma and Neon PostgreSQL.
            Secured by Clerk.
          </p>
        </div>
      </div>
    </footer>
  );
}
