"use client";
import { useEffect, useState } from "react";
import { FileText, Film, Globe, ImageIcon, Play, Search } from "lucide-react";

const items = [
  { icon: Play, title: "MERN auth tutorial", kind: "YouTube video", tone: "from-rose-100 to-rose-50" },
  { icon: Film, title: "Desk setup ideas", kind: "Instagram reel", tone: "from-indigo-100 to-indigo-50" },
  { icon: FileText, title: "Semester notes", kind: "PDF", tone: "from-emerald-100 to-emerald-50" },
  { icon: Globe, title: "Tailwind CSS docs", kind: "Website link", tone: "from-cyan-100 to-cyan-50" },
  { icon: ImageIcon, title: "Goa trip photos", kind: "Photo album", tone: "from-amber-100 to-amber-50" },
  { icon: FileText, title: "Resume final", kind: "Drive document", tone: "from-zinc-200 to-zinc-50" },
];
const demos = ["mern", "reel", "pdf", "tailwind", "photo", "resume"];

export function SearchStage() {
  const [query, setQuery] = useState("");
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tick = 0;
    const id = setInterval(() => {
      const word = demos[Math.floor(tick / 18) % demos.length];
      setQuery(word.slice(0, tick % 18));
      tick++;
    }, 130);
    return () => clearInterval(id);
  }, [auto]);

  const q = query.trim().toLowerCase();
  return (
    <div>
      <label className="mx-auto flex max-w-xl items-center gap-3 rounded-full border border-zinc-200 bg-white px-5 py-4 shadow-lg shadow-zinc-200/70 focus-within:ring-4 focus-within:ring-indigo-200">
        <Search className="size-5 text-zinc-500" aria-hidden />
        <input
          value={query}
          aria-label="Try searching the sample vault"
          placeholder="Search your vault..."
          onFocus={() => {
            setAuto(false);
            setQuery("");
          }}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-transparent text-lg outline-none"
        />
      </label>
      <div className="mt-10 grid grid-cols-2 gap-4 pb-4 md:grid-cols-3 md:gap-6">
        {items.map(({ icon: Icon, title, kind, tone }, i) => {
          const hit = q !== "" && `${title} ${kind}`.toLowerCase().includes(q);
          return (
            <div key={title} className="sv-float" style={{ animationDelay: `${-i * 1.1}s` }}>
              <div
                className={`rounded-3xl border bg-white p-2 text-left transition duration-500 ${
                  hit
                    ? "scale-105 border-indigo-400 shadow-2xl shadow-indigo-200"
                    : "border-zinc-200 shadow-md"
                } ${q && !hit ? "scale-95 opacity-35" : ""}`}
              >
                <div className={`grid h-28 place-items-center rounded-2xl bg-gradient-to-br md:h-36 ${tone}`}>
                  <Icon className="size-8 text-zinc-800" aria-hidden />
                </div>
                <p className="px-2 pt-3 text-sm font-semibold">{title}</p>
                <p className="px-2 pb-2 text-xs text-zinc-500">{kind}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
