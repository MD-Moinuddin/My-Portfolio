import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Education } from './Education';
import type { EducationEntry } from '@/lib/data/education';

const entries: EducationEntry[] = [
  {
    institution: 'Beta University',
    degree: 'M.Sc. Software Engineering',
    tabLabel: "Master's",
    location: 'Exampletown, Exampleland',
    startDate: '2022-04',
    endDate: '2026-08',
    logo: '/images/education/bamberg.png',
    highlights: ['Wrote a thesis on distributed systems.'],
    stats: [
      { value: '2.7', label: 'Overall grade (1.0 is highest)' },
      { value: '2.1', label: 'Thesis grade (1.0 is highest)' },
    ],
    coursework: {
      summary: '121 ECTS',
      groups: [{ label: 'Systems', courses: [{ name: 'Distributed Systems', featured: true }, { name: 'Algorithms' }] }],
      note: 'German A1 to B1 also completed.',
    },
    link: { label: 'Read about my thesis', href: '/thesis' },
  },
  {
    institution: 'Acme University',
    degree: 'B.Sc. Computer Science',
    location: 'Testville, Testland',
    startDate: '2014-01',
    endDate: '2017-12',
    initials: 'AU',
  },
];

describe('Education', () => {
  it('shows the first entry by default, with institution, degree and date range', () => {
    render(<Education entries={entries} />);
    expect(screen.getByRole('heading', { level: 3, name: 'Beta University' })).toBeInTheDocument();
    expect(screen.getByText('M.Sc. Software Engineering')).toBeInTheDocument();
    expect(screen.getByText('Apr 2022 - Aug 2026 · Exampletown, Exampleland')).toBeInTheDocument();
    expect(screen.queryByText('Acme University')).toBeNull();
  });

  it('has a tab for each degree, using the tab label or a label derived from the degree', () => {
    render(<Education entries={entries} />);
    const tabs = screen.getAllByRole('tab');
    expect(tabs.map((tab) => tab.textContent)).toEqual(["Master's", 'B.Sc. Computer Science']);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
  });

  it('switches degree when a tab is clicked', () => {
    render(<Education entries={entries} />);
    fireEvent.click(screen.getAllByRole('tab')[1]);
    expect(screen.getByRole('heading', { level: 3, name: 'Acme University' })).toBeInTheDocument();
    expect(screen.getByText('Jan 2014 - Dec 2017 · Testville, Testland')).toBeInTheDocument();
    expect(screen.queryByText('Beta University')).toBeNull();
    expect(screen.getAllByRole('tab')[1]).toHaveAttribute('aria-selected', 'true');
  });

  it('moves between tabs with the arrow keys', () => {
    render(<Education entries={entries} />);
    const [first, second] = screen.getAllByRole('tab');
    fireEvent.keyDown(first, { key: 'ArrowRight' });
    expect(second).toHaveAttribute('aria-selected', 'true');
    expect(second).toHaveFocus();
    fireEvent.keyDown(second, { key: 'ArrowRight' });
    expect(first).toHaveAttribute('aria-selected', 'true');
    fireEvent.keyDown(first, { key: 'End' });
    expect(second).toHaveAttribute('aria-selected', 'true');
  });

  it('hides the tabs when there is only one entry', () => {
    render(<Education entries={[entries[0]]} />);
    expect(screen.queryByRole('tablist')).toBeNull();
  });

  it('renders highlights when present', () => {
    render(<Education entries={entries} />);
    expect(screen.getByText('Wrote a thesis on distributed systems.')).toBeInTheDocument();
  });

  it('renders each stat with its value and a label that spells out the scale', () => {
    render(<Education entries={entries} />);
    expect(screen.getByText('2.7')).toBeInTheDocument();
    expect(screen.getByText('Overall grade (1.0 is highest)')).toBeInTheDocument();
    expect(screen.getByText('Thesis grade (1.0 is highest)')).toBeInTheDocument();
  });

  it('omits the stats when there are none', () => {
    render(<Education entries={[entries[1]]} />);
    expect(screen.queryByText(/is highest/)).toBeNull();
  });

  it('shows the school logo with alt text, or the initials without one', () => {
    render(<Education entries={entries} />);
    expect(screen.getByRole('img', { name: 'Beta University logo' })).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('tab')[1]);
    expect(screen.queryByRole('img')).toBeNull();
    expect(screen.getByText('AU')).toBeInTheDocument();
  });

  it('shows grouped coursework (a toggle on phones, always visible from md) and omits it otherwise', () => {
    const { container } = render(<Education entries={entries} />);
    expect(screen.getAllByRole('heading', { level: 4, name: 'Systems' })).toHaveLength(2);
    expect(screen.getAllByText('Distributed Systems')).toHaveLength(2);
    expect(screen.getByText('121 ECTS')).toBeInTheDocument();
    expect(container.querySelector('details')).not.toHaveAttribute('open');
    fireEvent.click(screen.getAllByRole('tab')[1]);
    expect(screen.queryByText('Coursework')).toBeNull();
    expect(container.querySelector('details')).toBeNull();
  });

  it('shows an optional link under the school details', () => {
    render(<Education entries={entries} />);
    expect(screen.getByRole('link', { name: /Read about my thesis/ })).toHaveAttribute('href', '/thesis');
  });
});
