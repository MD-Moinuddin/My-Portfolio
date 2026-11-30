import { beforeAll, describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from './Navbar';

const nav = vi.hoisted(() => ({ pathname: '/', section: null as string | null }));

vi.mock('next/navigation', () => ({ usePathname: () => nav.pathname }));
vi.mock('./useActiveSection', () => ({ useActiveSection: () => nav.section }));

// jsdom does not implement the <dialog> methods.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
});

beforeEach(() => {
  nav.pathname = '/';
  nav.section = null;
  document.body.style.overflow = '';
});

function renderNavbar() {
  return render(
    <ThemeProvider>
      <Navbar />
    </ThemeProvider>,
  );
}

// The desktop capsule and the mobile dock both live in the DOM (CSS shows one at a time), so the
// tests look inside each landmark.
const desktopNav = () => screen.getByRole('navigation', { name: 'Primary' });
const dock = () => screen.getByRole('navigation', { name: 'Primary mobile' });
const moreDialog = () => document.querySelector('dialog') as HTMLDialogElement;

describe('Navbar: desktop capsule', () => {
  it('has an accessible primary navigation landmark', () => {
    renderNavbar();
    expect(desktopNav()).toBeInTheDocument();
  });

  it('links to every homepage section with a root-relative anchor', () => {
    renderNavbar();
    const links = within(desktopNav());
    expect(links.getByRole('link', { name: 'Experience' })).toHaveAttribute('href', '/#experience');
    expect(links.getByRole('link', { name: 'Education' })).toHaveAttribute('href', '/#education');
    expect(links.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '/#skills');
    expect(links.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#projects');
    expect(links.getByRole('link', { name: 'Thesis' })).toHaveAttribute('href', '/#thesis');
    expect(links.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact');
  });

  it('links the resume to the CV PDF in a new tab', () => {
    renderNavbar();
    const header = desktopNav().closest('header')!;
    const resume = within(header).getByRole('link', { name: /^Resume/ });
    expect(resume).toHaveAttribute('href', '/cv.pdf');
    expect(resume).toHaveAttribute('target', '_blank');
  });

  it('keeps the logo and the theme toggle outside the link capsule', () => {
    renderNavbar();
    expect(desktopNav()).not.toContainElement(screen.getAllByRole('link', { name: 'Md Moinuddin, home' })[0]);
    expect(desktopNav()).not.toContainElement(screen.getAllByRole('button', { name: /mode$/ })[0]);
  });

  describe('active link', () => {
    const currentLinks = () =>
      within(desktopNav())
        .getAllByRole('link')
        .filter((link) => link.getAttribute('aria-current') === 'location');

    it('highlights nothing before any nav section is reached', () => {
      renderNavbar();
      expect(currentLinks()).toHaveLength(0);
    });

    it('highlights the link for the homepage section being read', () => {
      nav.section = 'skills';
      renderNavbar();
      expect(currentLinks().map((link) => link.textContent)).toEqual(['Skills']);
    });

    it('highlights nothing while reading a section that has no nav link', () => {
      nav.section = 'recommendations';
      renderNavbar();
      expect(currentLinks()).toHaveLength(0);
    });

    it('marks the active link visually as well as for assistive tech', () => {
      nav.section = 'contact';
      renderNavbar();
      const links = within(desktopNav());
      expect(links.getByRole('link', { name: 'Contact' }).className).toContain('bg-accent-text/10');
      expect(links.getByRole('link', { name: 'Skills' }).className).not.toContain('bg-accent-text/10');
    });

    it.each([
      ['/projects', 'Projects'],
      ['/projects/emporia', 'Projects'],
      ['/thesis', 'Thesis'],
    ])('highlights the matching link on %s', (pathname, label) => {
      nav.pathname = pathname;
      renderNavbar();
      expect(currentLinks().map((link) => link.textContent)).toEqual([label]);
    });

    it('ignores the scroll position on pages that are not the homepage', () => {
      nav.pathname = '/projects';
      nav.section = 'skills';
      renderNavbar();
      expect(currentLinks().map((link) => link.textContent)).toEqual(['Projects']);
    });
  });
});

describe('Navbar: mobile dock', () => {
  it('shows Home, Work, Projects, Thesis, and a More button', () => {
    renderNavbar();
    const items = within(dock());
    expect(items.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(items.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#experience');
    expect(items.getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '/#projects');
    expect(items.getByRole('link', { name: 'Thesis' })).toHaveAttribute('href', '/#thesis');
    expect(items.getByRole('button', { name: 'More' })).toHaveAttribute('aria-haspopup', 'dialog');
  });

  it('marks Home as current at the top of the homepage, and Projects once it is reached', () => {
    const { unmount } = renderNavbar();
    expect(within(dock()).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'location');
    unmount();

    nav.section = 'projects';
    renderNavbar();
    expect(within(dock()).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'location');
    expect(within(dock()).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it('highlights More while reading a section that lives in the More sheet', () => {
    nav.section = 'skills';
    renderNavbar();
    expect(within(dock()).getByRole('button', { name: 'More' }).className).toContain('bg-accent-text/10');
  });

  it('opens a sheet with Education, Skills, Contact, and the resume', () => {
    renderNavbar();
    const more = within(dock()).getByRole('button', { name: 'More' });
    expect(more).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(more);
    expect(more).toHaveAttribute('aria-expanded', 'true');
    expect(moreDialog()).toHaveAttribute('open');
    expect(document.body.style.overflow).toBe('hidden');

    const sheet = within(moreDialog());
    expect(sheet.getByRole('link', { name: 'Education' })).toHaveAttribute('href', '/#education');
    expect(sheet.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '/#skills');
    expect(sheet.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact');
    expect(sheet.getByRole('link', { name: /^Resume/ })).toHaveAttribute('href', '/cv.pdf');
  });

  it('closes the sheet when a link is chosen and restores page scrolling', () => {
    renderNavbar();
    fireEvent.click(within(dock()).getByRole('button', { name: 'More' }));
    fireEvent.click(within(moreDialog()).getByRole('link', { name: 'Skills' }));
    expect(moreDialog()).not.toHaveAttribute('open');
    expect(document.body.style.overflow).toBe('');
    expect(within(dock()).getByRole('button', { name: 'More' })).toHaveAttribute('aria-expanded', 'false');
  });

  it('closes the sheet when the dimmed backdrop is tapped', () => {
    renderNavbar();
    fireEvent.click(within(dock()).getByRole('button', { name: 'More' }));
    fireEvent.click(moreDialog());
    expect(moreDialog()).not.toHaveAttribute('open');
  });
});
