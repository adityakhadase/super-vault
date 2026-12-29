import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { AuthShell, clerkAppearance } from "@/components/vault/auth-shell";

export default function Page() {
  return (
    <AuthShell heading="Create your vault.">
      <Suspense fallback={<div className="text-sm text-[var(--muted)]">Loading sign up...</div>}>
        <SignUp appearance={clerkAppearance} />
      </Suspense>
    </AuthShell>
  );
}
