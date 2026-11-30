// Root-relative hrefs so the section anchors also work from /projects and /projects/[slug].
export const NAV_LINKS = [
  { href: '/#experience', label: 'Experience' },
  { href: '/#education', label: 'Education' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#thesis', label: 'Thesis' },
  { href: '/#contact', label: 'Contact' },
] as const;

// Every homepage section in page order, including ones without a nav link (About, Recommendations).
// While one of those is on screen, no desktop link is highlighted.
export const SECTION_IDS = [
  'about',
  'about-me',
  'now',
  'experience',
  'education',
  'skills',
  'projects',
  'thesis',
  'recommendations',
  'contact',
] as const;

const NAV_SECTION_IDS: ReadonlySet<string> = new Set(NAV_LINKS.map((link) => link.href.replace('/#', '')));

// Which nav link to highlight: the section being read on the homepage, or the matching link when
// on a page that belongs to one (/projects, /projects/[slug], /thesis).
export function getActiveHref(pathname: string, sectionId: string | null): string | null {
  if (pathname === '/') return sectionId && NAV_SECTION_IDS.has(sectionId) ? `/#${sectionId}` : null;
  if (pathname.startsWith('/projects')) return '/#projects';
  if (pathname === '/thesis') return '/#thesis';
  return null;
}

// Mobile bottom dock: four main destinations, plus "More" for the rest.
export const DOCK_LINKS = [
  { href: '/#experience', label: 'Work', icon: 'work' },
  { href: '/#projects', label: 'Projects', icon: 'projects' },
  { href: '/#thesis', label: 'Thesis', icon: 'thesis' },
] as const;

export const MORE_LINKS = [
  { href: '/#education', label: 'Education', icon: 'education' },
  { href: '/#skills', label: 'Skills', icon: 'skills' },
  { href: '/#contact', label: 'Contact', icon: 'contact' },
] as const;

export type NavIconName = 'home' | 'work' | 'projects' | 'thesis' | 'more' | 'education' | 'skills' | 'contact' | 'resume' | 'moon' | 'sun';
