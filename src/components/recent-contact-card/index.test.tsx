import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import RecentContactCard from '.';
// Types
import type { Contact } from '@/types/contact';
import type { ReactElement } from 'react';

describe('RecentContactCard', () => {
  const mockContact: Contact = {
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@example.com',
    gender: 'male',
    phone: '123-456-7890',
    avatar: 'avatar-url',
    id: 1,
    address: '123 Main St, Anytown, USA',
    company: 'Example Corp',
    note: 'This is a test contact.',
    telegram: 'John',
    createdAt: 0,
    updatedAt: 0,
  };
  const renderWithRouter = (ui: ReactElement) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('renders the contact full name', () => {
    const { getByText } = renderWithRouter(<RecentContactCard contact={mockContact} />);
    expect(getByText('John Doe')).toBeInTheDocument();
  });
  it('renders the correct link', () => {
    renderWithRouter(<RecentContactCard contact={mockContact} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/contacts/1');
  });
});
