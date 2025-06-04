import FetchClient from '../base';
// Types
import type { GetAllContactsResponse } from '@/types/contact';

class ContactsProvider {
  private client: FetchClient;
  constructor() {
    this.client = new FetchClient({
      baseUrl: import.meta.env.VITE_API_URL,
    });
  }
  getAllContacts(): Promise<GetAllContactsResponse> {
    return this.client.get<GetAllContactsResponse>('/passenger');
  }
}

const ContactsServices = new ContactsProvider();

export default ContactsServices;
