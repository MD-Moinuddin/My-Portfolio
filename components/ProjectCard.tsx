import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/data/projects';

const outlineButton =
  'rounded-full border border-ink/30 px-5 py-3 md:py-2 transition-colors hover:bg-ink/5 dark:border-snow/30 dark:hover:bg-snow/5';
const filledButton =
  'rounded-full border border-ink bg-ink px-5 py-3 md:py-2 font-semibold text-paper dark:border-snow dark:bg-snow dark:text-canvas';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative grid h-full grid-cols-[7rem_1fr] items-center gap-x-4 gap-y-3 overflow-hidden rounded-2xl p-4 sm:flex sm:flex-row sm:items-stretch sm:gap-5 sm:p-5 border border-ink/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-text hover:shadow-lg hover:shadow-ink/5 dark:border-snow/10 dark:bg-white/[0.03] dark:hover:border-accent dark:hover:shadow-snow/5">
      <div className="relative aspect-video w-full shrink-0 self-start overflow-hidden rounded-xl bg-ink/5 sm:w-48 dark:bg-snow/5 max-sm:self-center">
        <Image
          src={project.coverImage}
          alt=""
          fill
          sizes="(max-width: 640px) 112px, 192px"
          className="object-contain"
        />
      </div>
      {/* On phones this wrapper disappears, so the title sits beside the thumbnail and the rest spans the card. */}
      <div className="contents sm:flex sm:min-w-0 sm:flex-1 sm:flex-col">
        <h3 className="text-lg font-semibold leading-snug">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 group-hover:underline">
            {project.name}
          </Link>
        </h3>
        <p className="col-span-2 text-sm leading-relaxed opacity-75 sm:col-span-1 sm:mt-2">{project.summary}</p>
        <ul className="col-span-2 flex flex-wrap gap-1.5 sm:col-span-1 sm:mt-3" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-accent-text/10 px-2.5 py-0.5 text-xs text-accent-text dark:bg-accent/15 dark:text-accent"
            >
              {tech}
            </li>
          ))}
        </ul>
        {(project.githubUrl || project.liveUrl) && (
          <div className="relative col-span-2 flex flex-wrap gap-3 text-sm sm:col-span-1 sm:mt-auto sm:pt-4">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={outlineButton}>
                View code
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={filledButton}>
                Live link
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
