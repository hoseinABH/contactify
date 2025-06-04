// Services
import ContactsServices from '@services/endpoints/contacts';
// Hooks
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
// Types
import type { Contact } from '@/types/contact';

export function useContacts(search: string) {
  return useInfiniteQuery({
    queryKey: ['contacts', search],
    queryFn: ({ pageParam = 0 }) => {
      const where = search
        ? {
            or: [
              { first_name: { contains: search } },
              { last_name: { contains: search } },
              { phone: { contains: search } },
            ],
          }
        : {};
      return ContactsServices.getAllContacts({
        limit: 10,
        skip: pageParam,
        where,
      });
    },
    getNextPageParam: (lastPage, pages) => {
      const nextSkip = pages.length * 10;
      return nextSkip < lastPage.meta.total ? nextSkip : undefined;
    },
    initialPageParam: 0,
  });
}

export function useContact(contactId: string) {
  return useQuery<Contact>({
    queryKey: ['contact', contactId],
    queryFn: () => ContactsServices.getContactById(contactId),
    enabled: !!contactId,
  });
}
