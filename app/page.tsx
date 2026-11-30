import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Now } from '@/components/sections/Now';
import { Experience } from '@/components/sections/Experience';
import { Education } from '@/components/sections/Education';
import { Skills } from '@/components/sections/Skills';
import { ProjectsPreview } from '@/components/sections/ProjectsPreview';
import { Thesis } from '@/components/sections/Thesis';
import { Recommendations } from '@/components/sections/Recommendations';
import { Contact } from '@/components/sections/Contact';
import { experience } from '@/lib/data/experience';
import { education } from '@/lib/data/education';
import { skillGroups } from '@/lib/data/skills';
import { projects } from '@/lib/data/projects';
import { recommendations } from '@/lib/data/recommendations';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero
        name={site.name}
        role="Software Engineer"
        description={site.tagline}
        availability={site.availability}
        availabilityShort={site.availabilityShort}
      />
      <About />
      <Now />
      <Experience entries={experience} />
      <Education entries={education} />
      <Skills groups={skillGroups} />
      <ProjectsPreview projects={projects} limit={4} />
      <Thesis />
      <Recommendations items={recommendations} />
      <Contact />
    </>
  );
}
