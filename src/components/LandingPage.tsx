import Link from "next/link";
import {
  Lock,
  Search,
  Link2,
  UploadCloud,
  Globe,
  Play,
  Layers,
  FolderTree,
  Zap,
  ShieldCheck,
  ClipboardPaste,
  Workflow,
  MonitorSmartphone,
  Check,
  Image as ImageIcon,
  FileText,
  Folder,
  FolderOutput,
  Camera,
} from "lucide-react";

const sans = {
  fontFamily:
    "var(--font-outfit), ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
};

function Tag({
  children,
  tone = "emerald",
}: {
  children: React.ReactNode;
  tone?: "indigo" | "cyan" | "emerald";
}) {
  const tones = {
    indigo: {
      bg: "bg-indigo-500 text-white",
      filter:
        "drop-shadow(0 2px 8px rgba(99,102,241,0.7)) drop-shadow(0 0 4px rgba(129,140,248,0.8))",
    },
    cyan: {
      bg: "bg-cyan-500 text-white",
      filter:
        "drop-shadow(0 2px 8px rgba(6,182,212,0.7)) drop-shadow(0 0 4px rgba(34,211,238,0.8))",
    },
    emerald: {
      bg: "bg-emerald-500 text-white",
      filter:
        "drop-shadow(0 2px 8px rgba(16,185,129,0.75)) drop-shadow(0 0 4px rgba(52,211,153,0.85))",
    },
  };
  const style = tones[tone];
  return (
    <div
      className="absolute -top-1.5 -right-1 z-20 rotate-6 select-none"
      style={{ filter: style.filter }}
    >
      <span
        className={`inline-flex items-center gap-1 pl-2.5 pr-2 py-1 rounded-r-sm uppercase text-[9px] font-bold tracking-wider leading-none ${style.bg}`}
        style={{ clipPath: "polygon(8px 0%, 100% 0%, 100% 100%, 8px 100%, 0% 50%)" }}
      >
        <span className="h-1 w-1 rounded-full bg-white/95 shrink-0" />
        <span>{children}</span>
      </span>
    </div>
  );
}

function PreviewCard() {
  return (
    <div className="relative mx-auto mt-14 w-full max-w-3xl rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-[0_20px_60px_-30px_rgba(24,24,27,0.25)] sm:p-5">
      {/* Window chrome */}
      <div className="mb-3 flex items-center gap-1.5 px-1">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
        <span className="ml-3 text-xs text-[#A1A1AA]">My Vault</span>
      </div>

      {/* Universal dropzone matching VaultDashboard */}
      <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-[#E5E7EB] bg-[#F8F9FA] px-4 py-6 text-center">
        <div className="flex items-center justify-center gap-4 text-[#A1A1AA]">
          <ImageIcon className="h-5 w-5" aria-hidden />
          <FileText className="h-5 w-5" aria-hidden />
          <Play className="h-5 w-5" aria-hidden />
          <Link2 className="h-5 w-5" aria-hidden />
          <Folder className="h-5 w-5" aria-hidden />
        </div>
        <div>
          <p className="text-xs font-medium text-[#52525B] sm:text-sm">
            Drag &amp; drop links, photos, videos, files, docs, or PDFs here
          </p>
          <p className="mt-0.5 text-[11px] text-[#A1A1AA]">
            or{" "}
            <span className="font-semibold text-[#18181B] underline decoration-[#E5E7EB] underline-offset-4">
              click to browse
            </span>{" "}
            from your computer
          </p>
        </div>
      </div>

      {/* Search & Paste URL bar matching VaultDashboard */}
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex h-11 flex-1 items-center gap-2 rounded-2xl border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#A1A1AA] shadow-sm">
          <Search className="h-4 w-4 shrink-0" aria-hidden />
          <span className="truncate">Search your vault...</span>
        </div>
        <div className="flex h-11 flex-[1.5] items-center justify-between gap-2 rounded-2xl border border-[#E5E7EB] bg-white pl-3.5 pr-1.5 text-sm text-[#A1A1AA] shadow-sm">
          <div className="flex min-w-0 items-center gap-2">
            <Link2 className="h-4 w-4 shrink-0" aria-hidden />
            <span className="truncate">Paste URL (YouTube, Drive, Site)...</span>
          </div>
          <span className="inline-flex h-8 shrink-0 items-center justify-center rounded-xl bg-[#18181B] px-3.5 text-xs font-medium text-white">
            Save Link
          </span>
        </div>
      </div>

      {/* Centered softly fading status pill */}
      <div className="mt-3 flex justify-center">
        <span className="sv-status inline-flex items-center gap-1.5 text-[11px] font-medium text-[#52525B]">
          <span className="h-2.5 w-2.5 animate-spin rounded-full border-[1.5px] border-[#E5E7EB] border-t-[#18181B]" />
          Processing 1 item...
        </span>
      </div>

      {/* 2-column folder preview */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-3">
          {/* YouTube tutorial card with notched glowing MERN corner tag */}
          <div className="group relative flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA]/70 transition hover:-translate-y-0.5 hover:shadow-md">
            <Tag tone="emerald">MERN</Tag>
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-t-2xl bg-gradient-to-br from-zinc-800 via-zinc-700 to-zinc-600">
              <span className="absolute left-2 top-2 rounded-lg border border-[#E5E7EB] bg-white/95 p-1.5 shadow-sm">
                <Play className="h-3.5 w-3.5 text-red-500" aria-hidden />
              </span>
              <svg
                viewBox="0 0 48 34"
                className="h-8 w-11 text-white/90 drop-shadow"
                fill="none"
                aria-hidden
              >
                <rect width="48" height="34" rx="8" fill="rgba(255,255,255,0.14)" />
                <path d="M20 11.5L31 17L20 22.5V11.5Z" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-1 flex-col p-3">
              <p className="truncate text-sm font-medium text-[#18181B]">
                MERN stack crash course
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-[#E5E7EB]/70 pt-2.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                  Video
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#52525B] shadow-sm">
                  <span className="hidden sm:inline">Move to</span>
                  <FolderOutput className="h-3.5 w-3.5 sm:hidden" aria-hidden />
                </span>
              </div>
            </div>
          </div>

          {/* Website bookmark card */}
          <div className="group relative flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA]/70 p-3 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-cyan-700 shadow-sm">
                <Globe className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#18181B]">
                  Postgres indexing guide
                </p>
                <p className="truncate text-xs text-[#71717A]">use-the-index-luke.com</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-[#E5E7EB]/70 pt-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                Website
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#52525B] shadow-sm">
                <span className="hidden sm:inline">Move to</span>
                <FolderOutput className="h-3.5 w-3.5 sm:hidden" aria-hidden />
              </span>
            </div>
          </div>
        </div>

        {/* Tall aspect-[3/4] Instagram Reel card */}
        <div className="group relative flex flex-col rounded-2xl border border-[#E5E7EB] bg-[#F8F9FA]/70 transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-t-2xl bg-gradient-to-br from-indigo-200 via-rose-200 to-amber-100">
            <span className="absolute left-2 top-2 rounded-lg border border-[#E5E7EB] bg-white/95 p-1.5 shadow-sm">
              <Camera className="h-3.5 w-3.5 text-pink-500" aria-hidden />
            </span>
            <Play
              className="h-10 w-10 text-white drop-shadow"
              fill="currentColor"
              aria-hidden
            />
          </div>
          <div className="flex flex-1 flex-col p-3">
            <p className="truncate text-sm font-medium text-[#18181B]">
              Minimal UI motion &amp; typography tips
            </p>
            <div className="mt-auto flex items-center justify-between border-t border-[#E5E7EB]/70 pt-2.5">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#A1A1AA]">
                REEL
              </span>
              <span className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#52525B] shadow-sm">
                <span className="hidden sm:inline">Move to</span>
                <FolderOutput className="h-3.5 w-3.5 sm:hidden" aria-hidden />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    icon: UploadCloud,
    title: "All-in-one dropzone",
    body: "Save links, videos, PDFs, docs, and images from a single bar. Paste it or drop it.",
    span: "md:col-span-2",
  },
  {
    icon: Camera,
    title: "Full Instagram Reel previews",
    body: "Reels get a vertical cover instead of a broken icon. Set your own cover if you prefer.",
    span: "",
  },
  {
    icon: Zap,
    title: "Background queue",
    body: "Paste link after link. Nothing waits on a spinner; every item processes quietly in the background.",
    span: "",
  },
  {
    icon: FolderTree,
    title: "Folders, playlists, and tags",
    body: "Sort into custom folders, build one-click playlists, edit titles in place, and add glowing corner tags.",
    span: "md:col-span-2",
  },
  {
    icon: Search,
    title: "Instant search",
    body: "Filter across every saved link, title, and file as you type.",
    span: "",
  },
  {
    icon: ShieldCheck,
    title: "Private by default",
    body: "Every account gets its own isolated vault, protected by Clerk authentication. Only you can open it.",
    span: "md:col-span-2",
  },
];

const steps = [
  {
    icon: ClipboardPaste,
    title: "Drop or paste",
    body: "Drag a file in, or paste a YouTube, Drive, Instagram, or website link.",
  },
  {
    icon: Workflow,
    title: "Organized in the background",
    body: "Covers, titles, and previews are fetched while you keep saving. No waiting.",
  },
  {
    icon: MonitorSmartphone,
    title: "Access anywhere",
    body: "Sign in on any device and search your whole vault in a second.",
  },
];

export default function LandingPage() {
  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#F8F9FA] text-[#52525B] antialiased"
      style={sans}
    >
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes sv-fade { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .sv-status { animation: sv-fade 2.8s ease-in-out infinite; }
        @keyframes sv-rise { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }
        .sv-hero > * { animation: sv-rise .6s ease-out both; }
        .sv-hero > *:nth-child(2) { animation-delay: .06s }
        .sv-hero > *:nth-child(3) { animation-delay: .12s }
        .sv-hero > *:nth-child(4) { animation-delay: .18s }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto }
          .sv-status, .sv-hero > * { animation: none }
        }
      `}</style>

      {/* Faint technical grid overlay with radial mask */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px] bg-[linear-gradient(to_right,#E5E7EB_1px,transparent_1px),linear-gradient(to_bottom,#E5E7EB_1px,transparent_1px)] bg-[size:48px_48px] opacity-70 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent_75%)]"
      />

      {/* Sticky minimal navbar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-[#F8F9FA]/85 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 text-[#18181B]">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#18181B] text-white">
              <Lock className="h-4 w-4" aria-hidden />
            </span>
            <span className="font-semibold tracking-tight">Super Vault</span>
          </Link>

          <div className="hidden items-center gap-7 text-sm md:flex">
            <a href="#features" className="transition hover:text-[#18181B]">
              Features
            </a>
            <a href="#how" className="transition hover:text-[#18181B]">
              How It Works
            </a>
            <a href="#security" className="transition hover:text-[#18181B]">
              Security
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/sign-in"
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#18181B] transition hover:bg-[#F1F2F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            >
              Sign in
            </Link>
            <Link
              href="/sign-up"
              className="rounded-lg bg-[#18181B] px-3.5 py-2 text-sm font-medium text-white transition hover:bg-[#27272A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      <main className="relative">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
          <div className="sv-hero flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[11px] font-medium tracking-wider text-[#52525B]">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
              </span>
              PRIVATE DIGITAL SANCTUARY
            </span>

            <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-[#18181B] sm:text-6xl">
              Save everything. Find it in a second.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              Keep your links, Instagram Reels, YouTube tutorials, PDFs, and media
              organized in one private space that only you can open.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="rounded-lg bg-[#18181B] px-5 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#27272A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                Open Your Vault
              </Link>
              <a
                href="#how"
                className="rounded-lg border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-medium text-[#18181B] transition hover:border-[#D4D4D8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
              >
                See how it works
              </a>
            </div>
          </div>

          <PreviewCard />
        </section>

        {/* Bento Feature Grid */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
            Built for the way you actually save things
          </h2>
          <p className="mt-3 max-w-lg">
            One bar for everything you find online, and a calm place to keep it.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map(({ icon: Icon, title, body, span }) => (
              <article
                key={title}
                className={`group rounded-2xl border border-[#E5E7EB] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(24,24,27,0.25)] ${span}`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F8F9FA] text-[#18181B] transition group-hover:border-indigo-200 group-hover:text-indigo-600">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <h3 className="mt-5 font-semibold tracking-tight text-[#18181B]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#18181B] sm:text-4xl">
            Three steps, no setup
          </h2>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li
                key={title}
                className="relative rounded-2xl border border-[#E5E7EB] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#18181B] text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  <Icon className="h-5 w-5 text-[#A1A1AA]" aria-hidden />
                </div>
                <h3 className="mt-5 font-semibold tracking-tight text-[#18181B]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Security */}
        <section id="security" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 sm:px-6">
          <div className="grid items-center gap-8 rounded-2xl border border-[#E5E7EB] bg-white p-8 md:grid-cols-2 md:p-12">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#18181B]">
                Your vault is yours alone
              </h2>
              <p className="mt-3 leading-relaxed">
                Accounts are handled by Clerk, and each vault is isolated from every
                other user. Nobody else can see what you save.
              </p>
            </div>
            <ul className="space-y-3 text-sm">
              {[
                "Sign-in and sessions handled by Clerk",
                "Separate, isolated vault for every user",
                "Your links and files are never shown to anyone else",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check className="h-3 w-3" aria-hidden />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white px-6 py-14 text-center">
            <Layers className="mx-auto h-6 w-6 text-[#18181B]" aria-hidden />
            <h2 className="mx-auto mt-4 max-w-md text-3xl font-semibold tracking-[-0.03em] text-[#18181B]">
              Your digital sanctuary, ready when you are.
            </h2>
            <Link
              href="/sign-up"
              className="mt-7 inline-block rounded-lg bg-[#18181B] px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-[#27272A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
            >
              Create Free Vault
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E5E7EB]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm sm:flex-row sm:px-6">
          <span className="flex items-center gap-2 font-medium text-[#18181B]">
            <Lock className="h-4 w-4" aria-hidden /> Super Vault
          </span>
          <span className="flex items-center gap-1.5 text-[#71717A]">
            <ShieldCheck className="h-4 w-4" aria-hidden /> Secured by Clerk
          </span>
        </div>
      </footer>
    </div>
  );
}
