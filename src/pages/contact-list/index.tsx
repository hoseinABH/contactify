// Common components
import { ContactCard, RecentContactCard } from '@components';
import { SearchIcon } from '@components/icons';
import { Input } from '@components/ui';
// Hooks
import { useState } from 'react';

export default function ContactList() {
  const [search, setSearch] = useState('');
  return (
    <div className="space-y-6 py-8">
      <div className="px-6">
        <Input
          startIcon={<SearchIcon className="text-muted-foreground" />}
          placeholder="Search Contacts"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="no-scrollbar flex flex-nowrap items-center gap-6 overflow-x-auto px-6">
        <RecentContactCard
          contact={{
            first_name: 'Jabez',
            last_name: 'Robberts',
            email: 'jrobberts0@a8.net',
            gender: 'Genderfluid',
            phone: '1787525707',
            note: 'Integer ac leo. Pellentesque ultrices mattis odio. Donec vitae nisi.',
            telegram: 'jrobberts0',
            avatar: 'https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1',
            company: 'Twitterwire',
            address: null,
            createdAt: 1637996519400,
            updatedAt: 1637996519400,
            id: 1,
          }}
        />
        <RecentContactCard
          contact={{
            first_name: 'Jabez',
            last_name: 'Robberts',
            email: 'jrobberts0@a8.net',
            gender: 'Genderfluid',
            phone: '1787525707',
            note: 'Integer ac leo. Pellentesque ultrices mattis odio. Donec vitae nisi.',
            telegram: 'jrobberts0',
            avatar: 'https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1',
            company: 'Twitterwire',
            address: null,
            createdAt: 1637996519400,
            updatedAt: 1637996519400,
            id: 1,
          }}
        />
        <RecentContactCard
          contact={{
            first_name: 'Jabez',
            last_name: 'Robberts',
            email: 'jrobberts0@a8.net',
            gender: 'Genderfluid',
            phone: '1787525707',
            note: 'Integer ac leo. Pellentesque ultrices mattis odio. Donec vitae nisi.',
            telegram: 'jrobberts0',
            avatar: 'https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1',
            company: 'Twitterwire',
            address: null,
            createdAt: 1637996519400,
            updatedAt: 1637996519400,
            id: 1,
          }}
        />
        <RecentContactCard
          contact={{
            first_name: 'Jabez',
            last_name: 'Robberts',
            email: 'jrobberts0@a8.net',
            gender: 'Genderfluid',
            phone: '1787525707',
            note: 'Integer ac leo. Pellentesque ultrices mattis odio. Donec vitae nisi.',
            telegram: 'jrobberts0',
            avatar: 'https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1',
            company: 'Twitterwire',
            address: null,
            createdAt: 1637996519400,
            updatedAt: 1637996519400,
            id: 1,
          }}
        />
        <RecentContactCard
          contact={{
            first_name: 'Jabez',
            last_name: 'Robberts',
            email: 'jrobberts0@a8.net',
            gender: 'Genderfluid',
            phone: '1787525707',
            note: 'Integer ac leo. Pellentesque ultrices mattis odio. Donec vitae nisi.',
            telegram: 'jrobberts0',
            avatar: 'https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1',
            company: 'Twitterwire',
            address: null,
            createdAt: 1637996519400,
            updatedAt: 1637996519400,
            id: 1,
          }}
        />
        <RecentContactCard
          contact={{
            first_name: 'Jabez',
            last_name: 'Robberts',
            email: 'jrobberts0@a8.net',
            gender: 'Genderfluid',
            phone: '1787525707',
            note: 'Integer ac leo. Pellentesque ultrices mattis odio. Donec vitae nisi.',
            telegram: 'jrobberts0',
            avatar: 'https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1',
            company: 'Twitterwire',
            address: null,
            createdAt: 1637996519400,
            updatedAt: 1637996519400,
            id: 1,
          }}
        />
      </div>
      <div className="space-y-6 px-6">
        <ContactCard
          contact={{
            first_name: 'Jabez',
            last_name: 'Robberts',
            email: 'jrobberts0@a8.net',
            gender: 'Genderfluid',
            phone: '1787525707',
            note: 'Integer ac leo. Pellentesque ultrices mattis odio. Donec vitae nisi.',
            telegram: 'jrobberts0',
            avatar: 'https://robohash.org/nihildictadistinctio.png?size=300x300&set=set1',
            company: 'Twitterwire',
            address: null,
            createdAt: 1637996519400,
            updatedAt: 1637996519400,
            id: 1,
          }}
        />
      </div>
    </div>
  );
}
