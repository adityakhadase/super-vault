import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { AuthShell, clerkAppearance } from "@/components/vault/auth-shell";

export default async function Page() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <AuthShell heading="Create your vault.">
      <Suspense fallback={<div className="text-sm text-[var(--muted)]">Loading sign up...</div>}>
        <SignUp appearance={clerkAppearance} fallbackRedirectUrl="/dashboard" />
      </Suspense>
    </AuthShell>
  );
}
