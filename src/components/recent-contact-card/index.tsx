// Common components
import { Avatar } from '@components/ui';
// Utilities
import { composeClassNames } from '@utils';
// Types
import type { Contact } from '@/types/contact';
import { Link } from 'react-router';

export interface RecentContactCardProps {
  contact: Contact;
  className?: string;
}

export default function RecentContactCard({ contact, className }: RecentContactCardProps) {
  const fullName = `${contact.first_name} ${contact.last_name}`;
  return (
    <Link to={`/contacts/${contact.id}`}>
      <div
        className={composeClassNames([
          'bg-muted flex aspect-square size-full max-w-40 min-w-40 flex-col items-center justify-center rounded-lg',
          className,
        ])}
      >
        <Avatar avatar={contact.avatar} username={fullName} />
        <div className="flex h-12 flex-col justify-end">
          <p className="text-center text-sm font-medium">{fullName}</p>
        </div>
      </div>
    </Link>
  );
}
