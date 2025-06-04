import { Link, useParams } from 'react-router';
// Common components
import { Heading, QueryStatus } from '@components';
import { ArrowLeftIcon } from '@components/icons';
import { Avatar } from '@components/ui';
// Utilities
import { addToFrequentlyVisited } from '@utils';
// Hooks
import { useContact } from '@hooks/use-contacts';
import { useEffect } from 'react';

export default function ContactDetails() {
  const { id } = useParams<{ id: string }>();
  const { data: contact, status } = useContact(id!);
  const fullName = `${contact?.first_name} ${contact?.last_name}`;
  useEffect(() => {
    if (contact) {
      addToFrequentlyVisited(contact);
    }
  }, [contact]);
  return (
    <div className="space-y-6 p-6">
      <div>
        <Link to="/">
          <ArrowLeftIcon />
          <span className="sr-only">back</span>
        </Link>
      </div>
      <QueryStatus status={status}>
        <div className="flex flex-col items-center justify-center">
          <Avatar avatar={contact?.avatar!} username={fullName} className="mb-2 size-24" />
          <Heading>{fullName}</Heading>
          <a href={`tel:${contact?.phone}`} className="text-muted-foreground text-lg">
            {contact?.phone}
          </a>
        </div>
        <div className="space-y-4">
          <InfoBox label="Email" value={contact?.email} />
          <InfoBox label="Gender" value={contact?.gender} />
          <InfoBox label="Company" value={contact?.company} />
        </div>
      </QueryStatus>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value?: string }) {
  return (
    <div className="space-y-3">
      <span className="text-muted-foreground text-sm">{label}</span>
      <p className="text-base">{value || '-'}</p>
    </div>
  );
}
