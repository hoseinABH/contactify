// Services
import ContactsServices from '@services/endpoints/contacts';
// Hooks
import { useInfiniteQuery } from '@tanstack/react-query';

export const useContacts = (search: string) => {
  return useInfiniteQuery({
    queryKey: ['contacts', search],
    queryFn: ({ pageParam = 0 }) => {
      return ContactsServices.getAllContacts({
        limit: 10,
        skip: pageParam,
        where: {
          first_name: search ? { contains: search } : undefined,
          last_name: search ? { contains: search } : undefined,
          mobile: search ? { contains: search } : undefined,
        },
      });
    },
    getNextPageParam: (lastPage, pages) => {
      const nextSkip = pages.length * 10;
      return nextSkip < lastPage.meta.total ? nextSkip : undefined;
    },
    initialPageParam: 0,
  });
};
