import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Logo, LogoMark } from './Logo';

describe('Logo', () => {
  it('shows the name in Latin and Bengali script', () => {
    render(<Logo />);
    expect(screen.getByText('Md Moinuddin')).toBeInTheDocument();
    const bengali = screen.getByText('মোঃ মঈনউদ্দিন');
    expect(bengali).toHaveAttribute('lang', 'bn');
  });

  it('hides the decorative mark from assistive technology', () => {
    const { container } = render(<LogoMark />);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('path')).toHaveLength(2);
  });
});
