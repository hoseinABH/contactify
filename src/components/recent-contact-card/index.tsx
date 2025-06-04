// Common components
import { Avatar } from '@components/ui';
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
      <Avatar avatar={contact.avatar} username={fullName} />
      <p className="text-base font-medium">{fullName}</p>
    </div>
  );
}
