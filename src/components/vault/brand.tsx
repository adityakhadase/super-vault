import { ShieldCheck } from "lucide-react";

export function Backdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] bg-[radial-gradient(#d4d4d8_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
    />
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2 font-semibold tracking-tight text-zinc-900">
      <span className="grid size-8 place-items-center rounded-lg border border-zinc-200 bg-white">
        <ShieldCheck className="size-4" aria-hidden />
      </span>
      Super Vault
    </span>
  );
}
