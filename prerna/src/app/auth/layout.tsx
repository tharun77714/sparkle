
import React from 'react';

// Layout for all /auth pages. Royal theme, Playfair Display for headings.
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-violet-200 via-purple-100 to-amber-100 font-sans">
      <div className="w-full max-w-md">
        {children}
      </div>
    </main>
  );
}

// End AuthLayout component
