"use client";
import { useEffect, useRef, useState } from "react";
import { domAnimation, LazyMotion, m, useReducedMotion } from "framer-motion";
import { Check, Folder, FolderOpen, Link2, Search } from "lucide-react";
import { FaFilePdf, FaImages, FaInstagram, FaYoutube } from "react-icons/fa6";

const queueItems = [
  { label: "youtube.com/watch?v=mern", icon: FaYoutube, color: "text-red-600" },
  { label: "instagram.com/reel/setup", icon: FaInstagram, color: "text-pink-600" },
  { label: "drive.google.com/notes.pdf", icon: FaFilePdf, color: "text-red-700" },
];

const searchRows = [
  { title: "MERN auth tutorial", kind: "YouTube", isPdf: false },
  { title: "Semester_Notes.pdf", kind: "PDF document", isPdf: true },
  { title: "Desk setup ideas", kind: "Instagram Reel", isPdf: false },
];

const reelCovers = [
  { label: "Desk setup", sub: "Minimal workspace" },
  { label: "UI motion", sub: "Frame-by-frame" },
  { label: "Studio tour", sub: "Lighting guide" },
];

export function FeaturesBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [tick, setTick] = useState(0);
  const [folderHovered, setFolderHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !inView || !tabVisible) return;
    const id = setInterval(() => {
      setTick((t) => (t + 1) % 60);
    }, 240);
    return () => clearInterval(id);
  }, [prefersReducedMotion, inView, tabVisible]);

  const coverIndex = prefersReducedMotion ? 0 : Math.floor(tick / 10) % reelCovers.length;
  const queuePhase = prefersReducedMotion ? 59 : tick % 30;
  const barProgress = [
    Math.min(100, Math.round((queuePhase / 8) * 100)),
    Math.min(100, Math.round((Math.max(0, queuePhase - 8) / 8) * 100)),
    Math.min(100, Math.round((Math.max(0, queuePhase - 16) / 8) * 100)),
  ];

  const searchPhase = prefersReducedMotion ? 8 : tick % 20;
  const searchWord = "pdf".slice(0, Math.min(3, Math.floor(searchPhase / 3)));
  const searchMatched = searchWord === "pdf";
  const tagVisible = prefersReducedMotion ? true : (tick % 16) >= 5;

  const tileMotion = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.45, delay },
          whileHover: { y: -4 },
        };

  return (
    <LazyMotion features={domAnimation}>
      <section
        id="features"
        ref={sectionRef}
        className="mx-auto max-w-5xl scroll-mt-28 px-4 pt-16 pb-24 md:pt-24"
      >
        <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Everything in one place
        </h2>
        <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">
          Built for links, reels, documents, and media without clutter.
        </p>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-4 md:grid-cols-6">
          {/* 1. All-in-one dropzone (large) */}
          <m.article
            {...tileMotion(0)}
            className="flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-4"
          >
            <div className="relative flex min-h-[150px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[var(--line)] bg-[var(--tile)] p-5">
              <div className="flex items-center gap-4">
                {[
                  { Icon: FaYoutube, color: "text-red-600", delay: 0 },
                  { Icon: FaFilePdf, color: "text-red-700", delay: 0.3 },
                  { Icon: FaImages, color: "text-amber-600", delay: 0.6 },
                  { Icon: Link2, color: "text-[var(--fg)]", delay: 0.9 },
                ].map(({ Icon, color, delay }, idx) => (
                  <m.span
                    key={idx}
                    animate={
                      prefersReducedMotion || !inView || !tabVisible
                        ? undefined
                        : { y: [-8, 4, -8], scale: [0.95, 1.05, 0.95] }
                    }
                    transition={{ duration: 2.8, repeat: Infinity, delay, ease: "easeInOut" }}
                    className="grid size-11 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--card)] shadow-sm"
                  >
                    <Icon className={`size-5 ${color}`} aria-hidden />
                  </m.span>
                ))}
              </div>
              <p className="mt-4 text-xs font-medium text-[var(--muted)]">
                Drop links, videos, PDFs, or images into one bar
              </p>
            </div>
            <div className="mt-5">
              <h3 className="text-lg font-semibold tracking-tight">All-in-one dropzone</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Paste any URL or drop local files directly into your vault.
              </p>
            </div>
          </m.article>

          {/* 2. Full reel previews (tall, spans 2 rows on desktop) */}
          <m.article
            {...tileMotion(0.06)}
            className="mx-auto flex w-full max-w-[320px] flex-col rounded-3xl border border-[var(--line)] bg-[var(--card)] p-5 shadow-sm transition-shadow hover:shadow-lg md:col-span-2 md:row-span-2 md:max-w-none"
          >
            <div className="relative flex aspect-[3/4] w-full flex-1 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--tile)] p-4 text-center">
              <span className="absolute left-2.5 top-2.5 rounded bg-[var(--fg)] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[var(--bg)]">
                REEL
              </span>
              <FaInstagram className="size-10 text-pink-600" aria-hidden />
              <p className="mt-3 text-sm font-semibold">{reelCovers[coverIndex].label}</p>
              <p className="text-xs text-[var(--muted)]">{reelCovers[coverIndex].sub}</p>
              <div className="mt-4 flex gap-1">
                {reelCovers.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all ${
                      i === coverIndex ? "w-4 bg-[var(--fg)]" : "w-1.5 bg-[var(--line)]"
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-semibold tracking-tight">Full reel previews</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Portrait 3:4 covers for Instagram Reels, or upload your own cover image.
              </p>
            </div>
          </m.article>

          {/* 3. Background queue */}
          <m.article
            {...tileMotion(0.12)}
            className="flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
          >
            <div className="space-y-2.5">
              {queueItems.map(({ label, icon: Icon, color }, idx) => {
                const pct = barProgress[idx];
                const done = pct === 100;
                return (
                  <div
                    key={label}
                    className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="flex min-w-0 items-center gap-1.5 font-medium">
                        <Icon className={`size-3.5 shrink-0 ${color}`} aria-hidden />
                        <span className="truncate">{label}</span>
                      </span>
                      {done ? (
                        <Check className="size-3.5 shrink-0 text-[var(--fg)]" aria-hidden />
                      ) : (
                        <span className="shrink-0 text-[10px] text-[var(--muted)]">{pct}%</span>
                      )}
                    </div>
                    <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-zinc-400/20">
                      <div
                        className="h-full origin-left rounded-full bg-[var(--fg)] transition-transform duration-150"
                        style={{ transform: `scaleX(${pct / 100})` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-5">
              <h3 className="text-lg font-semibold tracking-tight">Background queue</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Keep pasting links while items finish saving in the background.
              </p>
            </div>
          </m.article>

          {/* 4. Folders, playlists and tags */}
          <m.article
            {...tileMotion(0.18)}
            onMouseEnter={() => setFolderHovered(true)}
            onMouseLeave={() => setFolderHovered(false)}
            className="flex flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-2"
          >
            <div className="relative flex min-h-[148px] flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--tile)] p-4">
              <span
                className="absolute -top-1.5 right-3 inline-flex items-center gap-1 rounded-r-sm bg-[var(--fg)] py-1 pl-2.5 pr-2 text-[9px] font-bold uppercase tracking-wider text-[var(--bg)] shadow-md transition-all duration-300"
                style={{
                  clipPath: "polygon(8px 0%, 100% 0%, 100% 100%, 8px 100%, 0% 50%)",
                  opacity: tagVisible ? 1 : 0,
                  transform: tagVisible ? "rotate(5deg) scale(1)" : "rotate(5deg) scale(0.8)",
                }}
              >
                <span className="size-1 rounded-full bg-[var(--bg)]" />
                MERN
              </span>

              <div className="flex items-center gap-3">
                <m.div
                  animate={
                    prefersReducedMotion || !inView || !tabVisible
                      ? undefined
                      : { x: folderHovered ? 12 : [0, 10, 0] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-2 shadow-sm"
                >
                  <FaYoutube className="size-4 text-red-600" aria-hidden />
                </m.div>
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] px-4 py-2.5 shadow-sm">
                  {folderHovered ? (
                    <FolderOpen className="size-6 text-[var(--fg)]" aria-hidden />
                  ) : (
                    <Folder className="size-6 text-[var(--fg)]" aria-hidden />
                  )}
                </div>
              </div>
              <p className="mt-3 text-[11px] font-medium text-[var(--muted)]">
                {folderHovered ? "Folder opened" : "Hover folder to open"}
              </p>
            </div>
            <div className="mt-5">
              <h3 className="text-lg font-semibold tracking-tight">Folders, playlists &amp; tags</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Organize folders, play playlists, edit titles, and add corner tags.
              </p>
            </div>
          </m.article>

          {/* 5. Instant search */}
          <m.article
            {...tileMotion(0.24)}
            className="flex flex-col justify-between gap-5 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm transition-shadow hover:shadow-lg md:col-span-6 md:flex-row md:items-center"
          >
            <div className="md:max-w-xs">
              <h3 className="text-lg font-semibold tracking-tight">Instant search</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Filter saved links, PDFs, tags, and media in real time as you type.
              </p>
            </div>

            <div className="flex-1 space-y-2.5 rounded-2xl border border-[var(--line)] bg-[var(--tile)] p-3.5">
              <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-xs">
                <Search className="size-3.5 shrink-0 text-[var(--muted)]" aria-hidden />
                <span className="font-mono text-xs font-medium">
                  {searchWord || <span className="text-[var(--muted)]">Search...</span>}
                </span>
              </div>
              <div className="space-y-1.5">
                {searchRows.map(({ title, kind, isPdf }) => {
                  const active = searchMatched && isPdf;
                  const dimmed = searchMatched && !isPdf;
                  return (
                    <div
                      key={title}
                      className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs transition-opacity duration-300 ${
                        active
                          ? "border-[var(--fg)] bg-[var(--bg)] font-semibold shadow-sm"
                          : "border-[var(--line)] bg-[var(--card)]"
                      } ${dimmed ? "opacity-35" : "opacity-100"}`}
                    >
                      <span className="truncate">{title}</span>
                      <span className="ml-2 shrink-0 text-[10px] text-[var(--muted)]">{kind}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </m.article>
        </div>
      </section>
    </LazyMotion>
  );
}
