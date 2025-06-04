// Utilities
import { composeClassNames } from '@utils';
// Types
import type { Contact } from '@/types/contact';

export interface RecentContactCardProps {
  contact: Contact;
  className?: string;
}

export default function RecentContactCard({ contact, className }: RecentContactCardProps) {
  const fullName = `${contact.first_name} ${contact.last_name}`;
  return (
    <div
      className={composeClassNames([
        'bg-muted flex w-full max-w-40 min-w-40 flex-col items-center justify-center gap-3 rounded-lg p-4',
        className,
      ])}
    >
      <div className="bg-secondary/60 size-12 rounded-full">
        <img src={contact.avatar} alt={`${fullName}'s avatar`} />
      </div>
      <p className="text-base font-medium">{fullName}</p>
    </div>
  );
}
