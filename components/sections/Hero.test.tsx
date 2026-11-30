import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Hero } from './Hero';
import { about } from '@/lib/data/about';
import { site } from '@/lib/site';

describe('Hero', () => {
  it('renders the name, role, and description', () => {
    render(<Hero name="Jane Doe" role="Test Engineer" description="A description." />);
    expect(screen.getByRole('heading', { level: 1, name: 'Jane Doe' })).toBeInTheDocument();
    expect(screen.getByText('Test Engineer')).toBeInTheDocument();
    expect(screen.getByText('A description.')).toBeInTheDocument();
  });

  it('links to projects and to LinkedIn and GitHub via icon links', () => {
    render(<Hero name="Jane Doe" role="Test Engineer" description="A description." />);
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '#projects');
    expect(screen.queryByRole('link', { name: 'Contact' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', site.social.linkedin);
    expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', site.social.github);
  });

  it('shows the portrait with descriptive alt text', () => {
    render(<Hero name="Jane Doe" role="Test Engineer" description="A description." />);
    expect(screen.getByRole('img', { name: about.photoAlt })).toBeInTheDocument();
  });

  it('renders the availability badge when provided', () => {
    render(
      <Hero name="Jane Doe" role="Test Engineer" description="A description." availability="Open to new roles" />,
    );
    expect(screen.getByText('Open to new roles')).toBeInTheDocument();
  });

  it('omits the availability badge when not provided', () => {
    render(<Hero name="Jane Doe" role="Test Engineer" description="A description." />);
    expect(screen.queryByText(/Open to/)).not.toBeInTheDocument();
  });

  it('shows the short availability wording for phones next to the full wording for larger screens', () => {
    render(
      <Hero
        name="Jane Doe"
        role="Test Engineer"
        description="A description."
        availability="Open to new roles in software"
        availabilityShort="Open to work"
      />,
    );
    expect(screen.getByText('Open to work')).toHaveClass('md:hidden');
    expect(screen.getByText('Open to new roles in software')).toHaveClass('hidden', 'md:inline');
  });

  it('shows the at-a-glance stat tiles used by the phone layout', () => {
    render(<Hero name="Jane Doe" role="Test Engineer" description="A description." />);
    for (const stat of about.heroStats) {
      expect(screen.getByText(stat.value)).toBeInTheDocument();
      expect(screen.getByText(stat.label)).toBeInTheDocument();
    }
  });

  it('has exactly one main heading, shared by the phone and desktop layouts', () => {
    render(<Hero name="Jane Doe" role="Test Engineer" description="A description." />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
  });
});
