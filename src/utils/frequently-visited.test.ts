import {
  FREQUENTLY_VISITED_KEY,
  MAX_FREQUENT_CONTACTS,
  addToFrequentlyVisited,
} from './frequently-visited';
// TYpes
import type { Contact } from '@/types/contact';

describe('addToFrequentlyVisited', () => {
  const mockContact: Contact = {
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@example.com',
    gender: 'male',
    phone: '123-456-7890',
    avatar: 'avatar-url',
    id: 123,
    address: '123 Main St, Anytown, USA',
    company: 'Example Corp',
    note: 'This is a test contact.',
    telegram: 'John',
    createdAt: 0,
    updatedAt: 0,
  };
  const anotherMockContact: Contact = {
    first_name: 'Jane',
    last_name: 'Smith',
    email: 'jane.smith@example.com',
    gender: 'female',
    phone: '987-654-3210',
    avatar: 'avatar-url-2',
    id: 456,
    address: '456 Elm St, Othertown, USA',
    company: 'Another Corp',
    note: 'This is another test contact.',
    telegram: 'Jane',
    createdAt: 0,
    updatedAt: 0,
  };
  const mockLocalStorage = {
    getItem: vi.fn(),
    setItem: vi.fn(),
  };

  beforeAll(() => {
    Object.defineProperty(window, 'localStorage', {
      value: mockLocalStorage,
      writable: true,
    });
  });

  beforeEach(() => {
    mockLocalStorage.getItem.mockClear();
    mockLocalStorage.setItem.mockClear();
  });

  it('should replace an existing contact with the same id', () => {
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify([mockContact]));

    addToFrequentlyVisited(mockContact);

    expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
      FREQUENTLY_VISITED_KEY,
      JSON.stringify([mockContact]),
    );
  });

  it('should add a new contact when the list is not full', () => {
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify([mockContact]));

    addToFrequentlyVisited(anotherMockContact);

    expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
      FREQUENTLY_VISITED_KEY,
      JSON.stringify([anotherMockContact, mockContact]),
    );
  });

  it('should limit the number of frequently visited contacts', () => {
    const contacts = Array.from({ length: 10 }, (_, index) => ({
      ...mockContact,
      id: index,
    }));
    mockLocalStorage.getItem.mockReturnValue(JSON.stringify(contacts));

    addToFrequentlyVisited(mockContact);

    expect(mockLocalStorage.setItem).toHaveBeenCalledWith(
      FREQUENTLY_VISITED_KEY,
      JSON.stringify([mockContact, ...contacts.slice(0, MAX_FREQUENT_CONTACTS - 1)]),
    );
  });
});
``;
