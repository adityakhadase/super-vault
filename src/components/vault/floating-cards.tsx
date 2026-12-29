import { FaFilePdf, FaGithub, FaGoogleDrive, FaImages, FaInstagram, FaYoutube } from "react-icons/fa6";

const heroCards = [
  { icon: FaYoutube, color: "text-red-600", title: "MERN tutorial", meta: "YouTube", pos: "lg:left-0 lg:top-2", tilt: "-6deg", delay: "0s" },
  { icon: FaInstagram, color: "text-pink-600", title: "Desk setup", meta: "Instagram", pos: "lg:left-6 lg:top-44", tilt: "5deg", delay: "-1.5s" },
  { icon: FaFilePdf, color: "text-red-700", title: "Study notes", meta: "PDF", pos: "lg:left-2 lg:bottom-2", tilt: "-4deg", delay: "-3s" },
  { icon: FaGoogleDrive, color: "text-emerald-600", title: "Resume.docx", meta: "Google Drive", pos: "lg:right-0 lg:top-4", tilt: "6deg", delay: "-2s" },
  { icon: FaGithub, color: "text-[var(--fg)]", title: "super-vault", meta: "GitHub", pos: "lg:right-6 lg:top-44", tilt: "-5deg", delay: "-3.5s" },
  { icon: FaImages, color: "text-amber-600", title: "Trip album", meta: "Photos", pos: "lg:right-2 lg:bottom-2", tilt: "4deg", delay: "-1s" },
];

export function HeroFloatingCards({ hideOnMobile = false }: { hideOnMobile?: boolean }) {
  return (
    <div
      aria-hidden
      className={
        hideOnMobile
          ? "hidden lg:contents"
          : "mt-10 grid w-full max-w-md grid-cols-2 gap-3 lg:contents"
      }
    >
      {heroCards.map(({ icon: Icon, color, title, meta, pos, tilt, delay }) => (
        <div
          key={title}
          style={{ rotate: tilt, animationDelay: delay }}
          className={`sv-float ${pos} flex w-full items-center gap-2.5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-2.5 text-left shadow-lg shadow-zinc-900/5 transition-transform duration-200 hover:-translate-y-1 lg:absolute lg:w-44`}
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[var(--tile)]">
            <Icon className={`size-4 ${color}`} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold">{title}</p>
            <p className="truncate text-[11px] text-[var(--muted)]">{meta}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
