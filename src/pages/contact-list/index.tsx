// Common components
import { ContactCard, ContactCardSkelton, QueryStatus, RecentContactCard } from '@components';
import { SearchIcon } from '@components/icons';
import { Input, Spinner } from '@components/ui';
// Hooks
import { useContacts } from '@hooks/use-contacts';
import { useDebounce } from '@hooks/use-debounce';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

export default function ContactList() {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);

  const { data, status, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useContacts(debouncedSearch);
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage) fetchNextPage();
  }, [inView, hasNextPage, fetchNextPage]);

  return (
    <div className="space-y-6 py-6">
      <div className="px-6">
        <Input
          startIcon={<SearchIcon className="text-muted-foreground" />}
          placeholder="Search Contacts"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="space-y-4">
        <h2 className="px-6 text-xl font-semibold">Most Visited</h2>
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
        </div>
      </div>
      <div className="space-y-4 px-6">
        <h2 className="text-xl font-semibold">Contacts</h2>
        <div className="space-y-6">
          <QueryStatus status={status} loader={<ContactsLoader />}>
            {data?.pages.flatMap((page) =>
              page.items.length ? (
                page.items.map((contact) => <ContactCard key={contact.id} contact={contact} />)
              ) : (
                <p key="empty-msg" className="text-muted-foreground text-sm">
                  No contacts found.
                </p>
              ),
            )}
          </QueryStatus>
        </div>
        <div ref={ref} className="flex h-12 items-center justify-center">
          {isFetchingNextPage ? <Spinner /> : null}
        </div>
      </div>
    </div>
  );
}
export function ContactsLoader() {
  return Array.from({ length: 10 }).map((_, index) => (
    <ContactCardSkelton key={`skeleton-${index}`} />
  ));
}
