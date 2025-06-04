import { render } from '@testing-library/react';
import HorizontalScroll from './';

describe('HorizontalScroll Component', () => {
  it('renders children correctly', () => {
    const { getByText } = render(
      <HorizontalScroll>
        <div>Child Element</div>
      </HorizontalScroll>,
    );
    expect(getByText('Child Element')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(
      <HorizontalScroll className="custom-class">
        <div>Child Element</div>
      </HorizontalScroll>,
    );
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
