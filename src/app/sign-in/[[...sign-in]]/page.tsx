import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";
import { AuthShell, clerkAppearance } from "@/components/vault/auth-shell";

export default function Page() {
  return (
    <AuthShell heading="Welcome back.">
      <Suspense fallback={<div className="text-sm text-[var(--muted)]">Loading sign in...</div>}>
        <SignIn appearance={clerkAppearance} />
      </Suspense>
    </AuthShell>
  );
}
