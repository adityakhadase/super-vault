import { Suspense } from "react";
import { SignIn } from "@clerk/nextjs";
import { AuthShell, clerkAppearance } from "@/components/vault/auth-shell";

export default function Page() {
  return (
    <AuthShell>
      <Suspense fallback={<div className="text-sm text-[#71717A]">Loading sign in...</div>}>
        <SignIn appearance={clerkAppearance} />
      </Suspense>
    </AuthShell>
  );
}
