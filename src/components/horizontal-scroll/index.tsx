// Utilities
import { composeClassNames } from '@utils';
// Types
import type { ReactNode } from 'react';

export default function HorizontalScroll({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={composeClassNames([
        'no-scrollbar flex flex-nowrap items-center gap-6 overflow-x-auto px-6',
        className,
      ])}
    >
      {children}
    </div>
  );
}
