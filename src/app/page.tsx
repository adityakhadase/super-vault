import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import { ShieldCheck } from "lucide-react";
import { SearchStage } from "@/components/vault/search-stage";

const features = [
  ["All-in-one dropzone", "Links, videos, PDFs, docs and images go in from one bar."],
  ["Full reel previews", "Tall covers for Instagram Reels, or upload your own."],
  ["Background queue", "Paste link after link without waiting."],
  ["Folders, playlists and tags", "Rename inline, add corner tags, make a playlist in one click."],
  ["Instant search", "Filter titles, tags and saved media as you type."],
  ["Private per user", "Each vault is scoped by user ID with Clerk and Neon PostgreSQL."],
];
const steps = [
  ["Drop or paste", "Add a file or a link."],
  ["It processes quietly", "Previews load while you carry on."],
  ["Find it in a second", "Browse folders or search."],
];
const rows = ["Tutorials  Reels  PDFs  Links", "Photos  Videos  Docs  Ideas"];
const css = `
html{scroll-behavior:smooth}
@keyframes sv-float{0%,100%{translate:0 -6px}50%{translate:0 8px}}
@keyframes sv-slide{to{translate:-50% 0}}
.sv-float{animation:sv-float 6s ease-in-out infinite}
.sv-slide{animation:sv-slide 30s linear infinite}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.sv-float,.sv-slide{animation:none}}
`;
const dark = "rounded-full bg-zinc-900 px-5 py-2.5 font-medium text-white hover:bg-zinc-700";

async function AuthRedirectCheck() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }
  return null;
}

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F9FA] text-zinc-900">
      <Suspense fallback={null}>
        <AuthRedirectCheck />
      </Suspense>
      <style>{css}</style>
      <header className="sticky top-3 z-20 mx-3">
        <nav className="mx-auto flex max-w-4xl items-center justify-between rounded-full border border-zinc-200 bg-white/85 py-2 pl-5 pr-2 text-sm backdrop-blur">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <ShieldCheck className="size-5" aria-hidden />
            Super Vault
          </Link>
          <div className="hidden gap-6 text-zinc-600 md:flex">
            <a href="#features" className="hover:text-zinc-900">Features</a>
            <a href="#how" className="hover:text-zinc-900">How It Works</a>
            <a href="#security" className="hover:text-zinc-900">Security</a>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/sign-in" className="whitespace-nowrap px-2">Sign in</Link>
            <Link href="/sign-up" className={`${dark} whitespace-nowrap`}>Get Started</Link>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-5xl px-4 pb-24 pt-20 text-center">
          <h1 className="text-5xl font-semibold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl">
            Save everything.<br />Find it in a second.
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-zinc-600">
            Your private home for tutorials, reels, PDFs, links and media.
          </p>
          <div className="mb-14 mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/sign-up" className={dark}>Open Your Vault</Link>
            <a href="#how" className="rounded-full border border-zinc-300 bg-white px-5 py-2.5 font-medium">
              See how it works
            </a>
          </div>
          <SearchStage />
        </section>

        <div aria-hidden className="-rotate-2 space-y-2 border-y border-zinc-200 bg-white py-6">
          {rows.map((r, i) => (
            <div key={r} className="sv-slide flex w-max" style={{ animationDirection: i ? "reverse" : "normal" }}>
              {[0, 1, 2, 3].map((n) => (
                <span key={n} className={`whitespace-pre pr-8 text-5xl font-semibold tracking-tight md:text-7xl ${i ? "text-zinc-300" : ""}`}>
                  {r}
                </span>
              ))}
            </div>
          ))}
        </div>

        <section id="features" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-28">
          <h2 className="max-w-md text-4xl font-semibold tracking-tight">Everything you save, in one place</h2>
          <div className="mt-12">
            {features.map(([t, d]) => (
              <div
                key={t}
                id={t === "Private per user" ? "security" : undefined}
                className="grid scroll-mt-24 gap-2 border-t border-zinc-200 py-7 transition-all hover:bg-white hover:px-4 md:grid-cols-2"
              >
                <h3 className="text-2xl font-medium tracking-tight">{t}</h3>
                <p className="text-zinc-600">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="how" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-28">
          <h2 className="text-4xl font-semibold tracking-tight">How it works</h2>
          <ol className="mt-10">
            {steps.map(([t, d], i) => (
              <li
                key={t}
                className="sticky mb-6 rounded-3xl border border-zinc-200 bg-white p-8 shadow-lg md:p-12"
                style={{ top: `${96 + i * 24}px` }}
              >
                <p className="text-sm text-zinc-500">Step {i + 1}</p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">{t}</h3>
                <p className="mt-2 text-zinc-600">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-3 rounded-[2rem] bg-zinc-900 px-6 py-24 text-center text-white">
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Your digital sanctuary, ready when you are.
          </h2>
          <Link href="/sign-up" className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-medium text-zinc-900">
            Create Free Vault
          </Link>
        </section>
      </main>
      <footer className="py-8 text-center text-sm text-zinc-500">Super Vault. Secured by Clerk.</footer>
    </div>
  );
}
