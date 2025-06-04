import { Link } from 'react-router';
// Common components
import { ArrowLeftIcon } from '@components/icons';

export default function ContactDetails() {
  return (
    <div className="space-y-6 p-6">
      <div>
        <Link to="/">
          <ArrowLeftIcon />
          <span className="sr-only">back</span>
        </Link>
      </div>
      <div className="flex flex-col items-center justify-center">
        <div className="bg-primary/20 mb-2 rounded-full p-4">
          <img
            src="https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1"
            alt="Contact Avatar"
            className="h-24 w-24 rounded-full"
          />
        </div>
        <h2 className="text-xl font-semibold">{'Jabez Robberts'}</h2>
        <p className="text-muted-foreground text-lg">{'178-752-5707'}</p>
      </div>
      <div className="space-y-4">
        <InfoBox label="Email" value="jrobberts0@a8.net" />
        <InfoBox label="Gender" value="Genderqueer" />
        <InfoBox label="Company" value="Twitterwire" />
      </div>
    </div>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-3">
      <span className="text-muted-foreground text-sm">{label}</span>
      <p className="text-base">{value}</p>
    </div>
  );
}
