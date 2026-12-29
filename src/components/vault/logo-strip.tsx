"use client";
import { useEffect, useRef, useState } from "react";
import {
  FaFigma,
  FaFilePdf,
  FaGithub,
  FaGlobe,
  FaGoogleDrive,
  FaImages,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { SiNotion } from "react-icons/si";

const logos = [
  { Icon: FaYoutube, color: "text-red-600", name: "YouTube" },
  { Icon: FaInstagram, color: "text-pink-600", name: "Instagram" },
  { Icon: FaFilePdf, color: "text-red-700", name: "PDF" },
  { Icon: FaGoogleDrive, color: "text-emerald-600", name: "Google Drive" },
  { Icon: FaGithub, color: "text-[var(--fg)]", name: "GitHub" },
  { Icon: FaImages, color: "text-amber-600", name: "Photos" },
  { Icon: FaLinkedin, color: "text-sky-700", name: "LinkedIn" },
  { Icon: FaXTwitter, color: "text-[var(--fg)]", name: "X" },
  { Icon: FaFigma, color: "text-violet-600", name: "Figma" },
  { Icon: SiNotion, color: "text-[var(--fg)]", name: "Notion" },
  { Icon: FaGlobe, color: "text-cyan-700", name: "Website" },
];

const stripCss = `
@keyframes sv-marquee-left{to{transform:translate3d(-50%,0,0)}}
.sv-logo-marquee{display:flex;width:max-content;will-change:transform;animation:sv-marquee-left 40s linear infinite}
.sv-logo-strip:hover .sv-logo-marquee{animation-play-state:paused}
`;

export function LogoStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [offscreen, setOffscreen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setOffscreen(!entry.isIntersecting),
      { threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-offscreen={offscreen ? "true" : undefined} className="w-full py-2">
      <style>{stripCss}</style>
      <p className="mb-4 text-center text-xs font-medium tracking-wider text-[var(--muted)] uppercase">
        Save from anywhere
      </p>

      <div className="sv-logo-strip relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="sv-logo-marquee">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
            >
              {logos.map(({ Icon, color, name }) => (
                <div
                  key={`${copy}-${name}`}
                  className="group flex w-20 shrink-0 flex-col items-center gap-2 transition-transform duration-200 hover:-translate-y-1.5 sm:w-24"
                >
                  <span className="grid size-14 place-items-center rounded-2xl border border-[var(--line)] bg-[var(--card)] shadow-sm transition-shadow group-hover:shadow-md sm:size-16">
                    <Icon className={`size-6 sm:size-7 ${color}`} aria-hidden />
                  </span>
                  <span className="text-xs font-medium text-[var(--muted)]">{name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
