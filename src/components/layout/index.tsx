import type { ReactNode } from 'react';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <main className="relative m-auto h-full min-h-screen w-full max-w-lg overflow-x-hidden overflow-y-auto">
      {children}
    </main>
  );
}
