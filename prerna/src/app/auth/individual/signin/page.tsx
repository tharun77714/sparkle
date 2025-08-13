"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function IndividualSignInPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the new unified signin page
    router.replace('/auth/signin');
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-400 mx-auto mb-4"></div>
        <p className="text-violet-700">Redirecting to sign in...</p>
      </div>
    </div>
  );
}
