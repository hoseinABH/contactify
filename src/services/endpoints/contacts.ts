import FetchClient from '../base';
// Types
import type { Contact, GetAllContactsQuery, GetAllContactsResponse } from '@/types/contact';

class ContactsProvider {
  private client: FetchClient;
  constructor() {
    this.client = new FetchClient({
      baseUrl: import.meta.env.VITE_API_URL,
    });
  }
  getAllContacts(query: GetAllContactsQuery): Promise<GetAllContactsResponse> {
    const url = new URLSearchParams();
    if (query.limit) url.append('limit', String(query.limit));
    if (query.skip) url.append('skip', String(query.skip));
    if (query.where) url.append('where', JSON.stringify(query.where));
    if (query.sort) url.append('sort', query.sort);
    return this.client.get<GetAllContactsResponse>(`/passenger?${url.toString()}`, {
      cancelToken: 'search-contacts',
    });
  }
  getContactById(contactId: string): Promise<Contact> {
    return this.client.get<Contact>(`/passenger/${contactId}`);
  }
}

const ContactsServices = new ContactsProvider();

export default ContactsServices;
