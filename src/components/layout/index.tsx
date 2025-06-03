import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main className="relative m-auto h-full min-h-screen w-full max-w-md overflow-x-hidden overflow-y-auto bg-gradient-to-br from-violet-50 via-purple-50 to-pink-50">
      {children}
    </main>
  );
}
