import Link from "next/link";
import { FileText, Film, Globe, Play } from "lucide-react";

const cards = [
  { icon: Play, title: "MERN auth tutorial", meta: "YouTube", tone: "bg-rose-100 text-rose-700", pos: "lg:left-0 lg:top-6", tilt: "-6deg", delay: "0s" },
  { icon: Film, title: "Desk setup ideas", meta: "Instagram Reel", tone: "bg-indigo-100 text-indigo-700", pos: "lg:right-0 lg:top-0", tilt: "5deg", delay: "-2s" },
  { icon: FileText, title: "Semester notes", meta: "PDF", tone: "bg-emerald-100 text-emerald-700", pos: "lg:left-8 lg:bottom-4", tilt: "4deg", delay: "-4s" },
  { icon: Globe, title: "Tailwind CSS docs", meta: "Website", tone: "bg-cyan-100 text-cyan-700", pos: "lg:right-8 lg:bottom-10", tilt: "-4deg", delay: "-1s" },
];
const words = ["videos", "Reels", "PDFs", "links", "photos"];
const strip = ["YouTube tutorials", "Instagram Reels", "PDFs", "Drive links", "Photos", "Docs", "Websites"];

const css = `
@keyframes sv-float{0%,100%{translate:0 -8px}50%{translate:0 10px}}
@keyframes sv-word{0%{opacity:0;translate:0 100%}4%,18%{opacity:1;translate:0 0}22%,100%{opacity:0;translate:0 -100%}}
@keyframes sv-slide{to{translate:-50% 0}}
.sv-float{animation:sv-float 6s ease-in-out infinite}
.sv-word{opacity:0;animation:sv-word 10s infinite}
.sv-slide{animation:sv-slide 25s linear infinite}
@media(prefers-reduced-motion:reduce){.sv-float,.sv-slide,.sv-word{animation:none}.sv-word:first-child{opacity:1}}
`;

export function FloatingHero() {
  return (
    <div className="text-center">
      <style>{css}</style>
      <div className="relative flex flex-col items-center lg:min-h-[520px] lg:justify-center">
        <div className="max-w-xl">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Save everything. Find it in a second.</h1>
          <p className="mt-6 flex justify-center gap-2 text-xl text-zinc-600">
            One private home for your
            <span aria-hidden className="relative inline-grid w-20 overflow-hidden text-left font-semibold text-indigo-600">
              {words.map((w, i) => (
                <span key={w} className="sv-word [grid-area:1/1]" style={{ animationDelay: `${i * 2}s` }}>{w}</span>
              ))}
            </span>
            <span className="sr-only">{words.join(", ")}</span>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/sign-up" className="rounded-lg bg-zinc-900 px-5 py-3 font-medium text-white hover:bg-zinc-700">Open Your Vault</Link>
            <a href="#how" className="rounded-lg border border-zinc-200 bg-white px-5 py-3 font-medium hover:bg-zinc-100">See how it works</a>
          </div>
        </div>
        <div aria-hidden className="mt-12 grid w-full max-w-md grid-cols-2 gap-4 lg:contents">
          {cards.map(({ icon: Icon, title, meta, tone, pos, tilt, delay }) => (
            <div key={title} style={{ rotate: tilt, animationDelay: delay }} className={`sv-float ${pos} w-full rounded-2xl border border-zinc-200 bg-white p-3 text-left shadow-xl shadow-zinc-300/40 lg:absolute lg:w-44`}>
              <div className={`${tone} grid h-20 place-items-center rounded-xl`}><Icon className="size-6" /></div>
              <p className="mt-2 text-sm font-medium">{title}</p>
              <p className="text-xs text-zinc-500">{meta}</p>
            </div>
          ))}
        </div>
      </div>
      <div aria-hidden className="mt-14 overflow-hidden border-y border-zinc-200 py-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="sv-slide flex w-max">
          {[...strip, ...strip, ...strip, ...strip].map((s, i) => (
            <span key={i} className="whitespace-nowrap pr-12 text-lg font-medium text-zinc-500">{s}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
