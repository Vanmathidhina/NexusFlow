import { render, screen } from '@testing-library/react';
import Page from '../src/app/page';

describe('Landing Page', () => {
  it('renders the hero title', () => {
    render(<Page />);
    const heading = screen.getByText(/NexusFlow/i);
    expect(heading).toBeInTheDocument();
  });

  it('renders the Get Started button', () => {
    render(<Page />);
    const button = screen.getByText(/Get Started/i);
    expect(button).toBeInTheDocument();
  });
});
