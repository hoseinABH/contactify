import { fireEvent, render, screen } from '@testing-library/react';
import SearchBar from '.';

describe('SearchBar Component', () => {
  test('renders SearchBar component', () => {
    render(<SearchBar />);
    const inputElement = screen.getByPlaceholderText(/Search Contacts/i) as HTMLInputElement;
    expect(inputElement).toBeInTheDocument();
  });

  test('updates input value on change', () => {
    render(<SearchBar />);
    const inputElement = screen.getByPlaceholderText(/Search Contacts/i) as HTMLInputElement;
    fireEvent.change(inputElement, { target: { value: 'test' } });
    expect(inputElement.value).toBe('test');
  });

  test('calls search function on input change', () => {
    const mockSearch = vi.fn();
    render(<SearchBar onSearch={mockSearch} />);
    const inputElement = screen.getByPlaceholderText(/Search Contacts/i) as HTMLInputElement;
    fireEvent.change(inputElement, { target: { value: 'test' } });
    expect(mockSearch).toHaveBeenCalledWith('test');
  });
});
