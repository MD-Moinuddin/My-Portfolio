export interface Course {
  name: string;
  /** Highlighted in the accent colour: the courses most relevant to the roles I'm after. */
  featured?: boolean;
}

export interface CourseGroup {
  label: string;
  courses: Course[];
}

export interface Coursework {
  /** Short total shown beside the toggle, e.g. "121 ECTS". */
  summary: string;
  groups: CourseGroup[];
  /** An optional line under the groups. */
  note?: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  /** Letters shown in the avatar; defaults to the institution's initials. */
  initials?: string;
  location: string;
  startDate: string;
  endDate?: string;
  /** Short label for the tab that selects this degree, e.g. "Master's". */
  tabLabel?: string;
  /** A school logo under public/, shown instead of the initials. */
  logo?: string;
  highlights?: string[];
  /** Big-number tiles, e.g. a grade with its scale spelled out in the label. */
  stats?: { value: string; label: string }[];
  /** Courses taken, grouped by theme, shown in a collapsible "Coursework" part of the card. */
  coursework?: Coursework;
  /** An optional link shown at the bottom of the card. */
  link?: { label: string; href: string };
}

export const education: EducationEntry[] = [
  {
    institution: 'Otto-Friedrich-Universität Bamberg',
    initials: 'UB',
    degree: 'Master of Science (MS), International Software Systems Science',
    location: 'Bamberg, Germany',
    startDate: '2022-04',
    endDate: '2026-08',
    tabLabel: "Master's",
    logo: '/images/education/bamberg.png',
    stats: [
      { value: '2.7', label: 'Overall grade (1.0 is highest)' },
      { value: '2.1', label: 'Thesis grade (1.0 is highest)' },
    ],
    coursework: {
      summary: '121 ECTS',
      groups: [
        {
          label: 'Distributed systems and data',
          courses: [
            { name: 'Distributed Systems', featured: true },
            { name: 'Distributed Systems Architecture and Middleware', featured: true },
            { name: 'Data Streams and Complex Event Processing', featured: true },
            { name: 'Advanced Data Management', featured: true },
          ],
        },
        {
          label: 'Services and the web',
          courses: [
            { name: 'Service-Oriented Architecture and Web Services', featured: true },
            { name: 'Fundamentals of Internet Communication' },
          ],
        },
        {
          label: 'Algorithms and machine learning',
          courses: [
            { name: 'Algorithms' },
            { name: 'Mathematics for Machine Learning' },
            { name: 'Seminar: Large Language Models for NLU' },
            { name: 'Energy-Efficient Systems' },
          ],
        },
        {
          label: 'Project and thesis',
          courses: [
            { name: 'Master Thesis: Stream-Based State-Machine Replication on Apache Flink', featured: true },
            { name: 'Master Project' },
            { name: 'Internship in an international context' },
          ],
        },
      ],
      note: '121 ECTS in total. German language courses (A1 to B1) also completed.',
    },
    link: { label: 'Read about my thesis', href: '/thesis' },
  },
  {
    institution: 'American International University-Bangladesh',
    initials: 'AI',
    degree: 'Bachelor of Science (BS), Computer Science and Software Engineering',
    location: 'Dhaka, Bangladesh',
    startDate: '2014-01',
    endDate: '2018-02',
    tabLabel: "Bachelor's",
    logo: '/images/education/aiub.png',
    stats: [
      { value: '3.14', label: 'GPA (4.0 is highest)' },
      { value: '142', label: 'Credits earned' },
    ],
    coursework: {
      summary: '142 credits',
      groups: [
        {
          label: 'Software engineering',
          courses: [
            { name: 'Software Engineering', featured: true },
            { name: 'Object-Oriented Analysis and Design', featured: true },
            { name: 'Software Requirements Engineering' },
            { name: 'Software Quality and Testing' },
            { name: 'Software Project Management' },
            { name: 'Software Project I and II', featured: true },
          ],
        },
        {
          label: 'Core computer science',
          courses: [
            { name: 'Data Structures', featured: true },
            { name: 'Algorithms', featured: true },
            { name: 'Operating Systems' },
            { name: 'Theory of Computation' },
            { name: 'Compiler Design' },
            { name: 'Computer Organization and Architecture' },
          ],
        },
        {
          label: 'Web, data and networks',
          courses: [
            { name: 'Web Technologies', featured: true },
            { name: 'Introduction to Database', featured: true },
            { name: 'Computer Networks' },
            { name: 'Network Security' },
          ],
        },
        {
          label: 'AI and graphics',
          courses: [
            { name: 'Artificial Intelligence and Expert Systems' },
            { name: 'Computer Vision and Pattern Recognition' },
            { name: 'Computer Graphics' },
          ],
        },
        {
          label: 'Programming and practice',
          courses: [
            { name: 'Object-Oriented Programming 1 (Java) and 2' },
            { name: 'Research Methodology' },
            { name: 'Internship', featured: true },
          ],
        },
      ],
    },
  },
];

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatYearOrMonthYear(value: string): string {
  if (value.length === 4) return value;
  const [year, month] = value.split('-');
  return `${MONTH_LABELS[Number(month) - 1]} ${year}`;
}

export function formatRange(entry: EducationEntry): string {
  const start = formatYearOrMonthYear(entry.startDate);
  const end = entry.endDate ? formatYearOrMonthYear(entry.endDate) : 'Present';
  return `${start} - ${end}`;
}
