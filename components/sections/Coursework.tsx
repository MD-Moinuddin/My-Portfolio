import type { Coursework as CourseworkData } from '@/lib/data/education';

// The courses for one degree, grouped by theme. Courses marked `featured` get the accent colour.
export function CourseGroups({ coursework }: { coursework: CourseworkData }) {
  return (
    <div className="space-y-3">
      {coursework.groups.map((group) => (
        <div key={group.label}>
          <h4 className="text-[0.68rem] font-semibold uppercase tracking-wider opacity-60">{group.label}</h4>
          <ul className="mt-1.5 flex flex-wrap gap-1.5">
            {group.courses.map((course) => (
              <li
                key={course.name}
                className={`rounded-full border px-2.5 py-0.5 text-xs ${
                  course.featured
                    ? 'border-accent-text/30 bg-accent-text/10 font-medium text-accent-text dark:border-accent/30 dark:bg-accent/15 dark:text-accent'
                    : 'border-ink/10 dark:border-snow/15'
                }`}
              >
                {course.name}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {coursework.note && <p className="text-xs opacity-60">{coursework.note}</p>}
    </div>
  );
}

// A collapsible version for phones: a native <details>, so it needs no script and works from the keyboard.
export function CourseworkToggle({ coursework }: { coursework: CourseworkData }) {
  return (
    <details className="group mt-4 border-t border-ink/10 pt-1 dark:border-snow/10">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        <span>
          Coursework <span className="ml-1 font-normal opacity-60">{coursework.summary}</span>
        </span>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 opacity-60 transition-transform group-open:rotate-180"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="pb-1 pt-2">
        <CourseGroups coursework={coursework} />
      </div>
    </details>
  );
}
