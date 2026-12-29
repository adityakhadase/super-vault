import { Suspense } from "react";
import { redirect } from "next/navigation";
import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { AuthShell, clerkAppearance } from "@/components/vault/auth-shell";

export default async function Page() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <AuthShell heading="Welcome back.">
      <Suspense fallback={<div className="text-sm text-[var(--muted)]">Loading sign in...</div>}>
        <SignIn appearance={clerkAppearance} fallbackRedirectUrl="/dashboard" />
      </Suspense>
    </AuthShell>
  );
}
