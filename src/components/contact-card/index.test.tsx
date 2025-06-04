import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
// Component
import ContactCard from '.';
// Types
import type { Contact } from '@/types/contact';
import type { ReactElement } from 'react';

describe('ContactCard', () => {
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

  const renderWithRouter = (ui: ReactElement) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('renders the full name correctly', () => {
    renderWithRouter(<ContactCard contact={mockContact} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('renders the phone number correctly', () => {
    renderWithRouter(<ContactCard contact={mockContact} />);
    expect(screen.getByText('123-456-7890')).toBeInTheDocument();
  });

  it('renders the correct link', () => {
    renderWithRouter(<ContactCard contact={mockContact} />);
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/contacts/123');
  });

  it('applies the correct className', () => {
    renderWithRouter(<ContactCard contact={mockContact} />);
    const container = screen.getByRole('link').firstChild as HTMLElement;
    expect(container).toHaveClass('flex items-start gap-4');
  });
});
