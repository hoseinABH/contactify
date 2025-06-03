import { composeClassNames } from '@utils';

interface SpinnerProps {
  wrapperClass?: string;
  className?: string;
}

export default function Spinner({ wrapperClass, className = 'bg-primary' }: SpinnerProps) {
  return (
    <div className={composeClassNames(['flex items-center gap-2', wrapperClass])}>
      <div className={composeClassNames(['spinner-item [animation-delay:0s]', className])} />
      <div className={composeClassNames(['spinner-item [animation-delay:0.5s]', className])} />
      <div className={composeClassNames(['spinner-item [animation-delay:1s]', className])} />
    </div>
  );
}
