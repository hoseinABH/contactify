import { Link, useParams } from 'react-router';
// Common components
import { Heading, QueryStatus } from '@components';
import { ArrowLeftIcon } from '@components/icons';
import { Avatar } from '@components/ui';
// Hooks
import { useContact } from '@hooks/use-contacts';

export default function ContactDetails() {
  const { id } = useParams<{ id: string }>();
  const { data, status } = useContact(id!);
  const fullName = `${data?.first_name} ${data?.last_name}`;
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
          <Avatar avatar={data?.avatar!} username={fullName} className="mb-2 size-24" />
          <Heading>{fullName}</Heading>
          <a href={`tel:${data?.phone}`} className="text-muted-foreground text-lg">
            {data?.phone}
          </a>
        </div>
        <div className="space-y-4">
          <InfoBox label="Email" value={data?.email} />
          <InfoBox label="Gender" value={data?.gender} />
          <InfoBox label="Company" value={data?.company} />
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
