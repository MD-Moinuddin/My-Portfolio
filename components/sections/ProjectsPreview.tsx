import Link from 'next/link';
import { ProjectCard } from '@/components/ProjectCard';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import type { Project } from '@/lib/data/projects';

interface ProjectsPreviewProps {
  projects: Project[];
  limit?: number;
}

export function ProjectsPreview({ projects, limit = 4 }: ProjectsPreviewProps) {
  const visible = projects.slice(0, limit);
  return (
    <section id="projects" className="mx-auto max-w-4xl px-4 py-6 md:px-6 md:py-16">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-[0.2em] opacity-60">Selected projects</h2>
        <Link href="/projects" className="-my-3 inline-block py-3 text-sm underline">
          See all
        </Link>
      </div>
      <div className="mt-6 grid gap-4">
        {visible.map((project) => (
          <RevealOnScroll key={project.slug}>
            <ProjectCard project={project} />
          </RevealOnScroll>
        ))}
      </div>
      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-full border border-ink/30 px-6 py-3 text-sm font-semibold md:py-2.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-text hover:text-accent-text dark:border-snow/30 dark:hover:border-accent dark:hover:text-accent"
        >
          {projects.length > visible.length ? `See all ${projects.length} projects` : 'See all projects'}
          <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
