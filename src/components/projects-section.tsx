import { portfolioData } from '@/lib/portfolio-data';
import { ProjectCard } from './project-card';

export function ProjectsSection() {
  return (
    <section id="projects" className="mb-16">
      <h2 className="font-headline text-3xl sm:text-4xl font-bold mb-8 text-primary">
        Projects
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {portfolioData.projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
}
