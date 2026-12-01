'use client';

import { useState } from 'react';
import { Emphasis } from '@/components/Emphasis';

const PHONE_VISIBLE = 2;

// The achievements for one role. On phones only the first few show, with a button for the rest;
// from `sm` up every one is always visible.
export function ExperienceHighlights({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);
  const extra = items.length - PHONE_VISIBLE;

  return (
    <>
      <ul className="mt-3 max-w-3xl list-disc list-outside space-y-1.5 pl-4 text-sm opacity-85 marker:text-accent-text dark:marker:text-accent">
        {items.map((highlight, index) => (
          <li key={highlight} className={!open && index >= PHONE_VISIBLE ? 'max-sm:hidden' : undefined}>
            <Emphasis text={highlight} />
          </li>
        ))}
      </ul>
      {extra > 0 && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((previous) => !previous)}
          className="-mb-2 mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-accent-text sm:hidden dark:text-accent"
        >
          {open ? 'Show less' : `Show ${extra} more`}
        </button>
      )}
    </>
  );
}
