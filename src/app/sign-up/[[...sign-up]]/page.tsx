import { Suspense } from 'react';
import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f9f9fb] p-4">
      <Suspense fallback={<div className="text-sm text-zinc-500">Loading sign up...</div>}>
        <SignUp />
      </Suspense>
    </div>
  );
}
