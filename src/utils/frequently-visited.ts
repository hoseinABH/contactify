// Types
import type { Contact } from '@/types/contact';

export const FREQUENTLY_VISITED_KEY = 'frequently-visited-contacts';
export const MAX_FREQUENT_CONTACTS = 4;

export function getFrequentlyVisited(): Contact[] {
  try {
    const stored = localStorage.getItem(FREQUENTLY_VISITED_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading frequently visited contacts:', error);
    return [];
  }
}

export function addToFrequentlyVisited(contact: Contact): void {
  try {
    let frequentlyVisited = getFrequentlyVisited();

    frequentlyVisited = frequentlyVisited.filter((c) => c.id !== contact.id);

    frequentlyVisited.unshift(contact);

    frequentlyVisited = frequentlyVisited.slice(0, MAX_FREQUENT_CONTACTS);

    localStorage.setItem(FREQUENTLY_VISITED_KEY, JSON.stringify(frequentlyVisited));
  } catch (error) {
    console.error('Error saving frequently visited contacts:', error);
  }
}
