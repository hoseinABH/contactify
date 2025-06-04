// Common components
import {
  ContactCard,
  ContactCardSkelton,
  Heading,
  HorizontalScroll,
  QueryStatus,
  RecentContactCard,
} from '@components';
import { SearchIcon } from '@components/icons';
import { Input, Spinner } from '@components/ui';
// Utilities
import { getFrequentlyVisited } from '@utils';
// Hooks
import { useContacts } from '@hooks/use-contacts';
import { useDebounce } from '@hooks/use-debounce';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
// Types
import type { Contact } from '@/types/contact';

export default function ContactList() {
  const [search, setSearch] = useState('');
  const [frequentlyVisitedContacts, setFrequentlyVisitedContacts] = useState<Contact[]>([]);

  useEffect(() => {
    const frequent = getFrequentlyVisited();
    setFrequentlyVisitedContacts(frequent);
  }, []);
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
      {frequentlyVisitedContacts.length && !debouncedSearch ? (
        <div className="space-y-4">
          <Heading className="px-6">Frequently Visited</Heading>
          <HorizontalScroll className="items-baseline">
            {frequentlyVisitedContacts.map((contact) => (
              <RecentContactCard key={contact.id} contact={contact} />
            ))}
          </HorizontalScroll>
        </div>
      ) : null}
      <div className="space-y-4 px-6">
        <Heading>Contacts</Heading>
        <div className="flex flex-col gap-y-6">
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
