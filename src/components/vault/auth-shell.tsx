import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Backdrop } from "./brand";

export const clerkAppearance = {
  variables: { colorPrimary: "#18181B", borderRadius: "0.75rem" },
  elements: {
    card: {
      background: "#FFFFFF",
      border: "1px solid #E5E7EB",
      borderRadius: "1rem",
      boxShadow: "0 10px 30px rgba(24,24,27,.06)",
    },
    formButtonPrimary: {
      background: "#18181B",
      boxShadow: "none",
      "&:hover": { background: "#27272A" },
    },
    socialButtonsBlockButton: {
      border: "1px solid #E5E7EB",
      boxShadow: "none",
      "&:hover": { background: "#F4F4F5" },
    },
    formFieldInput: {
      border: "1px solid #D4D4D8",
      boxShadow: "none",
      "&:focus": {
        borderColor: "#6366F1",
        boxShadow: "0 0 0 3px rgba(99,102,241,.2)",
      },
    },
  },
};

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative isolate flex min-h-dvh flex-col items-center justify-center overflow-x-clip bg-[#F8F9FA] px-4 py-10">
      <Backdrop />
      <Link href="/" className="mb-6 flex flex-col items-center text-center text-[#18181B]">
        <span className="grid size-12 place-items-center rounded-xl border border-[#E5E7EB] bg-white">
          <ShieldCheck className="size-6" aria-hidden />
        </span>
        <h1 className="mt-3 text-xl font-semibold tracking-tight">SUPER VAULT</h1>
        <span className="text-xs tracking-wide text-[#71717A]">PRIVATE DIGITAL SANCTUARY</span>
        <span className="mt-3 rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-xs text-[#52525B]">
          Isolated • Multi-Format • Private Vault
        </span>
      </Link>
      {children}
    </main>
  );
}
