import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ExperienceHighlights } from './ExperienceHighlights';

const items = ['First win.', 'Second win.', 'Third win.', 'Fourth win.'];

describe('ExperienceHighlights', () => {
  it('keeps every achievement in the page, but hides the later ones on phones until asked', () => {
    render(<ExperienceHighlights items={items} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
    expect(screen.getByText('First win.').closest('li')).not.toHaveClass('max-sm:hidden');
    expect(screen.getByText('Second win.').closest('li')).not.toHaveClass('max-sm:hidden');
    expect(screen.getByText('Third win.').closest('li')).toHaveClass('max-sm:hidden');
    expect(screen.getByText('Fourth win.').closest('li')).toHaveClass('max-sm:hidden');
  });

  it('shows how many more there are and reveals them on request', () => {
    render(<ExperienceHighlights items={items} />);
    const button = screen.getByRole('button', { name: 'Show 2 more' });
    expect(button).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(button);
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Fourth win.').closest('li')).not.toHaveClass('max-sm:hidden');

    fireEvent.click(screen.getByRole('button', { name: 'Show less' }));
    expect(screen.getByText('Fourth win.').closest('li')).toHaveClass('max-sm:hidden');
  });

  it('has no button when everything already fits', () => {
    render(<ExperienceHighlights items={['One.', 'Two.']} />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('highlights numbers wrapped in double asterisks', () => {
    render(<ExperienceHighlights items={['Cut load time by **33%**.']} />);
    expect(screen.getByText('33%')).toBeInTheDocument();
  });
});
