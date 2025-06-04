import type { ReactNode } from 'react';

export default function HorizontalScroll({ children }: { children: ReactNode }) {
  return (
    <div className="no-scrollbar flex flex-nowrap items-center gap-6 overflow-x-auto px-6">
      {children}
    </div>
  );
}
