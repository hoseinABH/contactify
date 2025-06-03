import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
// Utilities
import { composeClassNames } from '@utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, startIcon, onChange, inputMode, endIcon, type, value, ...props }, ref) => {
    return (
      <div
        className={composeClassNames([
          'bg-card flex w-full items-center gap-x-2 overflow-hidden rounded-xl border px-4 text-base transition-all',
          className,
        ])}
      >
        {startIcon}
        <input className="size-full bg-transparent py-3 outline-none" ref={ref} {...props} />
        {endIcon}
      </div>
    );
  },
);

export default Input;
