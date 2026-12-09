import { Suspense } from 'react';
import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f9fb] p-4">
      <Suspense fallback={<div className="text-sm text-zinc-500">Loading sign in...</div>}>
        <SignIn />
      </Suspense>
    </div>
  );
}
