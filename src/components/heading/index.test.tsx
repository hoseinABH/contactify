import { render, screen } from '@testing-library/react';
import Heading from '.';

describe('Heading Component', () => {
  test('renders the heading text', () => {
    render(<Heading>Welcome to Snapp Pay</Heading>);
    const headingElement = screen.getByText(/Welcome to Snapp Pay/i);
    expect(headingElement).toBeInTheDocument();
  });

  test('renders with correct class name', () => {
    render(<Heading className="heading-class">Welcome to Snapp Pay</Heading>);
    const headingElement = screen.getByText(/Welcome to Snapp Pay/i);
    expect(headingElement).toHaveClass('heading-class');
  });
});
