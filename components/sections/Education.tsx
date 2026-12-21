'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { formatRange, type EducationEntry } from '@/lib/data/education';
import { initialsFor } from '@/lib/initials';
import { CourseGroups, CourseworkToggle } from './Coursework';

interface EducationProps {
  entries: EducationEntry[];
}

function tabLabelFor(entry: EducationEntry): string {
  return entry.tabLabel ?? entry.degree.split(/[,(]/)[0].trim();
}

function SchoolMark({ entry }: { entry: EducationEntry }) {
  return (
    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-ink/10 bg-white md:h-[4.5rem] md:w-[4.5rem] dark:border-snow/10">
      {entry.logo ? (
        <Image
          src={entry.logo}
          alt={`${entry.institution} logo`}
          width={56}
          height={56}
          className="h-11 w-11 object-contain md:h-14 md:w-14"
        />
      ) : (
        <span aria-hidden="true" className="text-sm font-bold text-accent-text">
          {initialsFor(entry.institution, entry.initials)}
        </span>
      )}
    </span>
  );
}

// One card with a Master's / Bachelor's switch. The left side holds the school and grades; the
// coursework sits on the right from `md` up and folds into a toggle on phones.
export function Education({ entries }: EducationProps) {
  const [selected, setSelected] = useState(0);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const entry = entries[selected] ?? entries[0];
  if (!entry) return null;

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const last = entries.length - 1;
    let next = selected;
    if (event.key === 'ArrowRight') next = selected === last ? 0 : selected + 1;
    else if (event.key === 'ArrowLeft') next = selected === 0 ? last : selected - 1;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else return;
    event.preventDefault();
    setSelected(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <section id="education" className="mx-auto max-w-4xl px-4 py-6 md:px-6 md:py-8">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] opacity-60">Education</h2>
      <RevealOnScroll>
        <div className="mt-8 rounded-2xl border border-ink/10 bg-white p-4 md:p-6 dark:border-snow/10 dark:bg-white/[0.03]">
          {entries.length > 1 && (
            <div
              role="tablist"
              aria-label="Degrees"
              onKeyDown={onKeyDown}
              className="mb-5 inline-flex rounded-full bg-ink/5 p-1 dark:bg-snow/10"
            >
              {entries.map((item, index) => {
                const active = index === selected;
                return (
                  <button
                    key={`${item.institution}-${item.startDate}`}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${index}`}
                    aria-selected={active}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => setSelected(index)}
                    className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors md:min-h-9 ${
                      active
                        ? 'bg-white text-accent-text shadow-sm dark:bg-canvas dark:text-accent'
                        : 'text-ink/65 hover:text-ink dark:text-snow/65 dark:hover:text-snow'
                    }`}
                  >
                    {tabLabelFor(item)}
                  </button>
                );
              })}
            </div>
          )}

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={entries.length > 1 ? `${baseId}-tab-${selected}` : undefined}
            className="md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-8"
          >
            <div className="md:border-r md:border-ink/10 md:pr-8 dark:md:border-snow/10">
              <div className="flex items-center gap-3.5 md:block">
                <SchoolMark entry={entry} />
                <h3 className="text-lg font-bold leading-snug md:mt-4 md:text-xl">{entry.institution}</h3>
              </div>
              <p className="mt-3 text-sm font-medium text-accent-text md:mt-1 dark:text-accent">{entry.degree}</p>
              <p className="mt-1 text-xs opacity-60">
                {formatRange(entry)} · {entry.location}
              </p>

              {entry.stats && entry.stats.length > 0 && (
                <dl className="mt-4 grid grid-cols-2 gap-2.5">
                  {entry.stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl bg-ink/[0.04] px-3.5 py-2.5 dark:bg-snow/[0.06]">
                      <dd className="text-xl font-bold leading-tight">{stat.value}</dd>
                      <dt className="mt-0.5 text-xs opacity-60">{stat.label}</dt>
                    </div>
                  ))}
                </dl>
              )}

              {entry.highlights && entry.highlights.length > 0 && (
                <ul className="mt-4 list-disc list-outside space-y-1.5 pl-4 text-sm opacity-80 marker:text-accent-text dark:marker:text-accent">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}

              {entry.coursework && (
                <div className="md:hidden">
                  <CourseworkToggle coursework={entry.coursework} />
                </div>
              )}

              {entry.link && (
                <Link
                  href={entry.link.href}
                  className="mt-2 inline-block py-3 text-sm font-semibold text-accent-text hover:underline md:mt-3 dark:text-accent"
                >
                  {entry.link.label} <span aria-hidden="true">→</span>
                </Link>
              )}
            </div>

            {entry.coursework && (
              <div className="hidden md:block">
                <CourseGroups coursework={entry.coursework} />
              </div>
            )}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
