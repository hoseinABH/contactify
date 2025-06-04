// Utilities
import { composeClassNames } from '@utils';
// Types
import type { ReactNode } from 'react';

export default function Heading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h2 className={composeClassNames(['text-xl font-semibold', className])}>{children}</h2>;
}
