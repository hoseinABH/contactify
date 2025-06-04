import { Link } from 'react-router';
// Common components
import { Avatar } from '@components/ui';
// Utilities
import { composeClassNames } from '@utils';
// Types
import type { Contact } from '@/types/contact';

export interface ContactCardProps {
  contact: Contact;
  className?: string;
}

export default function ContactCard({ contact, className }: ContactCardProps) {
  const fullName = `${contact.first_name} ${contact.last_name}`;
  return (
    <Link to={`/contacts/${contact.id}`}>
      <div
        className={composeClassNames(['flex items-start gap-4', className])}
        aria-labelledby={`contact-${contact.id}`}
      >
        <Avatar avatar={contact.avatar} username={fullName} />
        <div className="min-w-0 flex-1">
          <p id={`contact-${contact.id}`} className="text-base font-medium">
            {fullName}
          </p>
          <span className="text-muted-foreground text-sm">{contact.phone}</span>
        </div>
      </div>
    </Link>
  );
}

export function ContactCardSkelton() {
  return (
    <div className="flex animate-pulse items-start gap-4">
      <div className="size-12 rounded-full bg-gray-200" />
      <div className="min-w-0 flex-1">
        <p className="h-4 w-32 rounded-lg bg-gray-200" />
        <span className="mt-1 block h-3 w-24 rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}
