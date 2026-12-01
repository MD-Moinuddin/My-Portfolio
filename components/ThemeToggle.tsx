'use client';

import { NavIcon } from '@/components/layout/NavIcon';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="inline-flex h-11 w-11 items-center lg:h-9 lg:w-9 justify-center rounded-full border border-ink/15 transition-colors hover:bg-ink/5 dark:border-snow/15 dark:hover:bg-snow/10"
    >
      <NavIcon name={theme === 'dark' ? 'sun' : 'moon'} className="h-[18px] w-[18px]" />
    </button>
  );
}
