"use client";
import { useRef } from "react";
import { domAnimation, LazyMotion, m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, Lock, ShieldCheck } from "lucide-react";
import { FaFilePdf, FaInstagram, FaYoutube } from "react-icons/fa6";

const securityPoints = [
  "Sign-in and sessions handled by Clerk",
  "Data stored in Neon PostgreSQL",
  "Every query scoped to your user ID",
];

export function SecuritySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-24, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [24, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.7], prefersReducedMotion ? [1, 1] : [0.35, 1]);

  return (
    <LazyMotion features={domAnimation}>
      <section id="security" ref={sectionRef} className="mx-auto max-w-5xl scroll-mt-28 px-4 py-24">
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm sm:p-10">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <div className="inline-flex size-14 items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--tile)]">
                <ShieldCheck className="size-7 text-[var(--fg)]" aria-hidden />
              </div>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
                Your vault is yours alone
              </h2>
              <p className="mt-3 text-sm text-[var(--muted)] sm:text-base">
                Each account opens an isolated workspace. Queries and mutations verify your
                authenticated user ID before reading or modifying records.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {securityPoints.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--tile)] text-[var(--fg)]">
                      <Check className="size-3" aria-hidden />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative grid grid-cols-1 items-stretch gap-3 sm:grid-cols-[1fr_auto_1fr]">
              <m.div
                style={{ x: leftX, opacity: cardOpacity }}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  User A Vault
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--tile)] px-2.5 py-2">
                    <FaYoutube className="size-3.5 shrink-0 text-red-600" aria-hidden />
                    <span className="truncate font-medium">MERN_auth.mp4</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--tile)] px-2.5 py-2">
                    <FaFilePdf className="size-3.5 shrink-0 text-red-700" aria-hidden />
                    <span className="truncate font-medium">Notes.pdf</span>
                  </div>
                </div>
              </m.div>

              <div className="flex items-center justify-center sm:flex-col">
                <div className="h-px flex-1 bg-[var(--line)] sm:h-auto sm:w-px" />
                <span className="mx-2 my-1 grid size-8 shrink-0 place-items-center rounded-full border border-[var(--line)] bg-[var(--card)] shadow-sm">
                  <Lock className="size-3.5 text-[var(--fg)]" aria-hidden />
                </span>
                <div className="h-px flex-1 bg-[var(--line)] sm:h-auto sm:w-px" />
              </div>

              <m.div
                style={{ x: rightX, opacity: cardOpacity }}
                className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                  User B Vault
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--tile)] px-2.5 py-2">
                    <FaInstagram className="size-3.5 shrink-0 text-pink-600" aria-hidden />
                    <span className="truncate font-medium">Desk_Reel.mp4</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--tile)] px-2.5 py-2">
                    <FaFilePdf className="size-3.5 shrink-0 text-red-700" aria-hidden />
                    <span className="truncate font-medium">Resume.pdf</span>
                  </div>
                </div>
              </m.div>
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
}
