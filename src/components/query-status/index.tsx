// Common components
import { Spinner } from '@components/ui';
// Types
import type { QueryStatus } from '@tanstack/react-query';
import type { ReactNode } from 'react';

interface QueryLoaderProps {
  status: QueryStatus | QueryStatus[];
  loader?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
}

export default function QueryLoader({
  loader = <Spinner wrapperClass="justify-center" />,
  error = <p className="text-muted-foreground text-sm">Somethings went wrong.</p>,
  children,
  status,
}: QueryLoaderProps) {
  const isSuccess = Array.isArray(status)
    ? status.every((item) => item === 'success')
    : status === 'success';
  const isLoading = Array.isArray(status)
    ? status.some((item) => item === 'pending')
    : status === 'pending';
  const isError = Array.isArray(status)
    ? status.some((item) => item === 'error')
    : status === 'error';
  return (
    <>
      {!isError && isLoading && loader}
      {isError && !isLoading && error}
      {isSuccess && children}
    </>
  );
}
