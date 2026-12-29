"use client";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { useAuth, UserButton } from "@clerk/nextjs";
import { Moon, Sun } from "lucide-react";

export function NavbarAuthActions({ buttonClassName }: { buttonClassName: string }) {
  const { isSignedIn, isLoaded } = useAuth();

  if (isLoaded && isSignedIn) {
    return (
      <>
        <Link href="/dashboard" className={`${buttonClassName} whitespace-nowrap`}>
          Go to Vault
        </Link>
        <UserButton />
      </>
    );
  }

  return (
    <>
      <Link href="/sign-in" className="whitespace-nowrap px-2">
        Sign in
      </Link>
      <Link href="/sign-up" className={`${buttonClassName} whitespace-nowrap`}>
        Get Started
      </Link>
    </>
  );
}

export function RisingText({ text, start = 0 }: { text: string; start?: number }) {
  let n = start;
  return (
    <span className="block">
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, w) => (
          <span key={w}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((c, i) => (
                <span key={i} className="sv-letter" style={{ animationDelay: `${n++ * 40}ms` }}>
                  {c}
                </span>
              ))}
            </span>{" "}
          </span>
        ))}
      </span>
    </span>
  );
}

const subscribeTheme = (cb: () => void) => {
  addEventListener("sv-theme-change", cb);
  addEventListener("storage", cb);
  const mq = typeof window !== "undefined" ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  mq?.addEventListener?.("change", cb);
  return () => {
    removeEventListener("sv-theme-change", cb);
    removeEventListener("storage", cb);
    mq?.removeEventListener?.("change", cb);
  };
};
const getThemeSnapshot = () => {
  try {
    const saved = localStorage.getItem("sv-theme");
    if (saved === "dark") return true;
    if (saved === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
};

export function useVaultTheme() {
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => false);

  useEffect(() => {
    const theme = dark ? "dark" : "light";
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", dark);
    root.style.colorScheme = theme;
    document.getElementById("sv-root")?.setAttribute("data-theme", theme);
  }, [dark]);

  return dark;
}

export function ThemeToggle() {
  const dark = useVaultTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      onClick={() => {
        try {
          localStorage.setItem("sv-theme", dark ? "light" : "dark");
        } catch {}
        dispatchEvent(new Event("sv-theme-change"));
      }}
      className="relative h-8 w-14 shrink-0 rounded-full border border-[var(--line)] bg-zinc-300/40 shadow-inner"
    >
      <span
        className={`absolute left-0.5 top-0.5 grid h-[26px] w-[26px] place-items-center rounded-full border border-white/70 bg-white/80 text-zinc-900 shadow-md transition-transform duration-300 ${
          dark ? "translate-x-6" : ""
        }`}
      >
        {dark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
      </span>
    </button>
  );
}

export function CursorChain() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    // Pause CSS animations when tab is hidden
    const onVisibility = () => {
      const root = document.getElementById("sv-root");
      if (root) {
        if (document.hidden) root.setAttribute("data-hidden", "true");
        else root.removeAttribute("data-hidden");
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => document.removeEventListener("visibilitychange", onVisibility);
    }

    const pointer = ref.current;
    if (!pointer) {
      return () => document.removeEventListener("visibilitychange", onVisibility);
    }

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let visible = false;

    const flush = () => {
      rafId = 0;
      pointer.style.opacity = visible ? "1" : "0";
      pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    };

    const move = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
      }
    };

    const leave = () => {
      visible = false;
      if (!rafId) {
        rafId = requestAnimationFrame(flush);
      }
    };

    addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      removeEventListener("pointermove", move);
      document.removeEventListener("mouseleave", leave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-50 hidden text-[var(--fg)] [@media(pointer:fine)]:block"
    >
      <svg
        ref={ref}
        width="16"
        height="16"
        viewBox="0 0 16 16"
        className="absolute left-0 top-0 opacity-0 will-change-transform"
        fill="currentColor"
      >
        <polygon points="0,0 14,5.5 5.5,14" />
      </svg>
    </div>
  );
}
