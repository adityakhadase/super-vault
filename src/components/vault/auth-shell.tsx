import { CursorChain, RisingText } from "./effects";
import { VAULT_THEME_CSS, VaultNavbar } from "./vault-shell";

export const clerkAppearance = {
  variables: {
    colorPrimary: "#18181B",
    borderRadius: "0.75rem",
  },
  elements: {
    rootBox: { width: "100%", maxWidth: "420px" },
    cardBox: {
      width: "100%",
      maxWidth: "420px",
      background: "var(--auth-card)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      border: "1px solid var(--auth-card-border)",
      borderRadius: "1.5rem",
      boxShadow: "0 18px 45px rgba(24,24,27,0.08)",
      overflow: "hidden",
    },
    card: {
      background: "transparent",
      border: "none",
      boxShadow: "none",
      padding: "1.25rem 1.35rem 0.75rem",
      gap: "0.75rem",
    },
    main: { gap: "0.75rem" },
    header: { display: "none" },
    headerTitle: { display: "none" },
    headerSubtitle: { display: "none" },
    socialButtons: { marginBottom: "0" },
    socialButtonsBlockButton: {
      background: "var(--bg)",
      color: "var(--fg)",
      border: "1px solid var(--line)",
      borderRadius: "0.75rem",
      boxShadow: "none",
    },
    socialButtonsBlockButtonText: { color: "var(--fg)" },
    dividerRow: { marginTop: "0.25rem", marginBottom: "0.25rem" },
    dividerLine: { background: "var(--line)" },
    dividerText: { color: "var(--muted)" },
    formFieldLabel: { color: "var(--fg)" },
    formFieldInput: {
      background: "var(--bg)",
      color: "var(--fg)",
      border: "1px solid var(--line)",
      borderRadius: "0.75rem",
      boxShadow: "none",
    },
    formButtonPrimary: {
      background: "var(--fg)",
      color: "var(--bg)",
      borderRadius: "9999px",
      boxShadow: "none",
      marginBottom: "1.5rem",
    },
    footerActionText: { color: "var(--muted)" },
    footerActionLink: { color: "var(--fg)" },
    identityPreviewText: { color: "var(--fg)" },
    identityPreviewEditButton: { color: "var(--muted)" },
    formResendCodeLink: { color: "var(--fg)" },
    footer: {
      background: "transparent",
      borderTop: "1px solid var(--line)",
    },
  },
};

const authBgCss = `
#sv-root{--auth-card:rgba(255,255,255,0.72);--auth-card-border:rgba(228,228,231,0.9);--auth-glow:rgba(24,24,27,0.11)}
html[data-theme=dark] #sv-root,#sv-root[data-theme=dark]{--auth-card:rgba(24,25,32,0.72);--auth-card-border:rgba(63,63,70,0.65);--auth-glow:rgba(244,244,245,0.08)}
@keyframes sv-wave-drift{to{transform:translate3d(-50%,0,0)}}
.sv-wave-1{animation:sv-wave-drift 40s linear infinite}
.sv-wave-2{animation:sv-wave-drift 32s linear infinite reverse}
.sv-wave-3{animation:sv-wave-drift 26s linear infinite}
#sv-root[data-hidden="true"] .sv-wave-1,#sv-root[data-hidden="true"] .sv-wave-2,#sv-root[data-hidden="true"] .sv-wave-3{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){.sv-wave-1,.sv-wave-2,.sv-wave-3{animation:none!important}}
`;

export function AuthShell({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div
      id="sv-root"
      className="relative isolate flex min-h-dvh flex-col overflow-x-clip bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300"
    >
      <style>{VAULT_THEME_CSS + authBgCss}</style>
      <CursorChain />

      {/* Soft grey-to-charcoal glows (top-left + behind form) */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -left-28 -top-28 size-[34rem] rounded-full"
          style={{ background: "radial-gradient(circle, var(--auth-glow) 0%, transparent 70%)" }}
        />
        <div
          className="absolute right-[4%] top-[22%] size-[32rem] rounded-full"
          style={{ background: "radial-gradient(circle, var(--auth-glow) 0%, transparent 70%)" }}
        />
      </div>

      {/* 3 layered drifting SVG waves along the bottom (~40% height) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-[40vh] overflow-hidden text-[var(--fg)]"
      >
        {/* Wave 1 (5% opacity) */}
        <svg
          viewBox="0 0 2400 320"
          preserveAspectRatio="none"
          className="sv-wave-1 absolute bottom-0 left-0 h-full w-[200%] opacity-[0.05] will-change-transform"
          fill="currentColor"
        >
          <path d="M0,120 C300,20 600,220 900,120 C1050,70 1125,95 1200,120 C1500,20 1800,220 2100,120 C2250,70 2325,95 2400,120 L2400,320 L0,320 Z" />
        </svg>

        {/* Wave 2 (8% opacity) */}
        <svg
          viewBox="0 0 2400 320"
          preserveAspectRatio="none"
          className="sv-wave-2 absolute bottom-0 left-0 h-[85%] w-[200%] opacity-[0.08] will-change-transform"
          fill="currentColor"
        >
          <path d="M0,160 C250,240 550,60 850,150 C1020,200 1110,180 1200,160 C1450,240 1750,60 2050,150 C2220,200 2310,180 2400,160 L2400,320 L0,320 Z" />
        </svg>

        {/* Wave 3 (12% opacity) */}
        <svg
          viewBox="0 0 2400 320"
          preserveAspectRatio="none"
          className="sv-wave-3 absolute bottom-0 left-0 h-[68%] w-[200%] opacity-[0.12] will-change-transform"
          fill="currentColor"
        >
          <path d="M0,190 C320,110 620,260 920,185 C1060,150 1130,170 1200,190 C1520,110 1820,260 2120,185 C2260,150 2330,170 2400,190 L2400,320 L0,320 Z" />
        </svg>
      </div>

      <VaultNavbar showSectionLinks={false} authMode />

      <main className="mx-auto flex w-full max-w-4xl flex-1 items-center px-4 py-4">
        <div className="grid w-full items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="text-center lg:text-left">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              <RisingText text={heading} />
            </h1>
            <p className="mt-2.5 text-sm text-[var(--muted)] sm:text-base">
              All your links and files in one private place.
            </p>
          </div>

          <div className="flex justify-center lg:justify-end">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
