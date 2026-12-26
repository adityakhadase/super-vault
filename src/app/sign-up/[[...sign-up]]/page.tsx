import { Suspense } from "react";
import { SignUp } from "@clerk/nextjs";
import { AuthShell, clerkAppearance } from "@/components/vault/auth-shell";

export default function Page() {
  return (
    <AuthShell>
      <Suspense fallback={<div className="text-sm text-[#71717A]">Loading sign up...</div>}>
        <SignUp appearance={clerkAppearance} />
      </Suspense>
    </AuthShell>
  );
}
