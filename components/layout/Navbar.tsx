'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { DOCK_LINKS, MORE_LINKS, NAV_LINKS, SECTION_IDS, getActiveHref } from './nav-config';
import { NavIcon } from './NavIcon';
import { useActiveSection } from './useActiveSection';
import { useScrolled } from './useScrolled';

// Frosted-glass surface shared by the floating pieces of the navigation.
const GLASS =
  'border border-ink/10 bg-paper/75 shadow-lg shadow-ink/5 backdrop-blur-md dark:border-snow/10 dark:bg-canvas/70 dark:shadow-black/40';

// The dock sits over body text, so it is more opaque than the desktop capsule.
const DOCK_GLASS =
  'border border-ink/10 bg-paper/90 shadow-lg shadow-ink/10 backdrop-blur-md dark:border-snow/10 dark:bg-canvas/90 dark:shadow-black/50';

const PILL_LINK = 'rounded-full px-3.5 py-1.5 text-sm transition-colors';
const PILL_IDLE = 'text-ink/70 hover:bg-ink/5 hover:text-ink dark:text-snow/70 dark:hover:bg-snow/10 dark:hover:text-snow';
const PILL_ACTIVE = 'bg-accent-text/10 font-medium text-accent-text dark:bg-accent/15 dark:text-accent';

const DOCK_ITEM = 'flex w-full flex-col items-center gap-0.5 rounded-2xl px-1 py-2 text-[0.68rem] transition-colors';
const DOCK_IDLE = 'text-ink/70 dark:text-snow/70';
const DOCK_ACTIVE = 'bg-accent-text/10 font-semibold text-accent-text dark:bg-accent/15 dark:text-accent';

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

function ResumeButton({ className }: { className: string }) {
  return (
    <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className={className}>
      Resume
      {NEW_TAB}
    </a>
  );
}

export function Navbar() {
  const pathname = usePathname() ?? '/';
  const sectionId = useActiveSection(SECTION_IDS);
  const scrolled = useScrolled();
  const activeHref = getActiveHref(pathname, sectionId);

  const moreRef = useRef<HTMLDialogElement>(null);
  const [moreOpen, setMoreOpen] = useState(false);

  function openMore() {
    setMoreOpen(true);
    document.body.style.overflow = 'hidden';
    moreRef.current?.showModal();
  }
  function closeMore() {
    moreRef.current?.close();
  }
  // Runs for every way of closing (a link, Esc, or a tap outside), so scrolling is always restored.
  function handleMoreClosed() {
    setMoreOpen(false);
    document.body.style.overflow = '';
  }

  const onMoreSection = MORE_LINKS.some((link) => link.href === activeHref);
  const homeActive = pathname === '/' && activeHref === null && !moreOpen;

  return (
    <>
      {/* Desktop: logo on the left, links in a floating glass capsule, actions on the right. */}
      <header className="pointer-events-none sticky top-0 z-50 hidden lg:block">
        <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-6 py-3.5">
          <div className="flex justify-start">
            <Link
              href="/"
              aria-label="Md Moinuddin, home"
              className={`pointer-events-auto rounded-full px-3.5 py-1.5 text-ink transition-all duration-200 dark:text-snow ${
                scrolled ? GLASS : 'border border-transparent'
              }`}
            >
              <Logo />
            </Link>
          </div>

          <nav aria-label="Primary" className={`pointer-events-auto rounded-full p-1.5 ${GLASS}`}>
            <ul className="flex items-center gap-0.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={link.href === activeHref ? 'location' : undefined}
                    className={`block ${PILL_LINK} ${link.href === activeHref ? PILL_ACTIVE : PILL_IDLE}`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div
            className={`pointer-events-auto flex items-center gap-2 justify-self-end rounded-full p-1.5 transition-all duration-200 ${
              scrolled ? GLASS : 'border border-transparent'
            }`}
          >
            <ThemeToggle />
            <ResumeButton className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/10 dark:bg-snow dark:text-canvas dark:hover:shadow-snow/10" />
          </div>
        </div>
      </header>

      {/* Mobile and tablet: a slim top bar, then the main sections in a floating bottom dock. */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/80 backdrop-blur dark:border-snow/10 dark:bg-canvas/80 lg:hidden">
        <div className="flex items-center justify-between px-4 py-2.5">
          <Link href="/" aria-label="Md Moinuddin, home" className="-my-2 py-2 text-ink dark:text-snow">
            <Logo />
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <nav
        aria-label="Primary mobile"
        className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 rounded-3xl p-1.5 lg:hidden ${DOCK_GLASS}`}
      >
        <ul className="flex items-stretch">
          <li className="flex-1">
            <Link
              href="/"
              aria-current={homeActive ? 'location' : undefined}
              className={`${DOCK_ITEM} ${homeActive ? DOCK_ACTIVE : DOCK_IDLE}`}
            >
              <NavIcon name="home" />
              Home
            </Link>
          </li>
          {DOCK_LINKS.map((link) => {
            const active = link.href === activeHref && !moreOpen;
            return (
              <li key={link.href} className="flex-1">
                <Link
                  href={link.href}
                  aria-current={active ? 'location' : undefined}
                  className={`${DOCK_ITEM} ${active ? DOCK_ACTIVE : DOCK_IDLE}`}
                >
                  <NavIcon name={link.icon} />
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="flex-1">
            <button
              type="button"
              onClick={openMore}
              aria-haspopup="dialog"
              aria-expanded={moreOpen}
              className={`${DOCK_ITEM} ${moreOpen || onMoreSection ? DOCK_ACTIVE : DOCK_IDLE}`}
            >
              <NavIcon name="more" />
              More
            </button>
          </li>
        </ul>
      </nav>

      <dialog
        ref={moreRef}
        aria-label="More sections"
        onClose={handleMoreClosed}
        onClick={(event) => {
          // A tap on the dimmed backdrop lands on the <dialog> itself, not on its content.
          if (event.target === event.currentTarget) closeMore();
        }}
        className="fixed inset-x-3 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] top-auto m-0 w-auto max-w-none rounded-3xl border border-ink/10 bg-paper p-2 text-ink shadow-2xl backdrop:bg-black/50 dark:border-snow/10 dark:bg-canvas dark:text-snow lg:hidden"
      >
        <ul>
          {MORE_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMore}
                aria-current={link.href === activeHref ? 'location' : undefined}
                className={`flex items-center gap-3 rounded-2xl px-4 py-3.5 text-base ${
                  link.href === activeHref ? PILL_ACTIVE : ''
                }`}
              >
                <NavIcon name={link.icon} />
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMore}
              className="flex items-center gap-3 rounded-2xl px-4 py-3.5 text-base"
            >
              <NavIcon name="resume" />
              Resume (PDF)
              {NEW_TAB}
            </a>
          </li>
        </ul>
      </dialog>
    </>
  );
}
