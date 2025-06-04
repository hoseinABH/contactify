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
    <div className={composeClassNames(['flex items-start gap-4', className])}>
      <div className="bg-primary/60 size-12 rounded-full">
        <img src={contact.avatar} alt={fullName} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-base font-medium">{fullName}</p>
        <span className="text-muted-foreground text-sm">{contact.phone}</span>
      </div>
    </div>
  );
}
