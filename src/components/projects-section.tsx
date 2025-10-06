'use client';
import { portfolioData, Project } from '@/lib/portfolio-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';

const projectImageMap: Record<string, string> = {
  'Wheels Web, Lead & Disbursement Management System': 'project-wheels-web',
  'LabSet - Programming Lab Assistant': 'project-labset',
  'Creative Abacus Academy (Client Project)': 'project-creative-abacus',
  'Happy Bright Kids School (Client Project)': 'project-happy-bright-kids',
  '30 Days, 30 JavaScript Projects': 'project-js-projects',
};

const ProjectCard = ({ project }: { project: Project }) => {
  const imageId = projectImageMap[project.name];
  const image = PlaceHolderImages.find(p => p.id === imageId);

  return (
    <div className="flex-shrink-0 w-40">
      <a href={project.live || project.github} target="_blank" rel="noopener noreferrer" className="block group">
        {image && (
          <Image
            src={image.imageUrl}
            alt={project.name}
            width={150}
            height={220}
            className="rounded-lg object-cover group-hover:opacity-80 transition-opacity"
            data-ai-hint={image.imageHint}
          />
        )}
        <p className="mt-2 text-sm text-foreground">{project.name}</p>
        <p className="text-xs text-muted-foreground">
          {project.description.substring(0, 20)}...
        </p>
      </a>
    </div>
  );
};

export function ProjectsSection() {
  return (
    <section id="projects" className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-foreground">Projects</h2>
        <a href="#" className="text-sm text-primary hover:underline flex items-center">
          See more <ChevronRight className="w-4 h-4 ml-1" />
        </a>
      </div>
      <div className="flex gap-4 overflow-x-auto pb-4">
        {portfolioData.projects.map(project => (
          <ProjectCard key={project.name} project={project} />
        ))}
        <div className="flex-shrink-0 w-12 flex items-center justify-center">
          <button className="bg-secondary rounded-full w-10 h-10 flex items-center justify-center hover:bg-secondary/80">
            <ChevronRight className="text-foreground" />
          </button>
        </div>
      </div>
    </section>
  );
}
