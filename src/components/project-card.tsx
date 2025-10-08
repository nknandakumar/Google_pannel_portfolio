import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Project } from '@/lib/portfolio-data';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';

type ProjectCardProps = {
  project: Project;
  imageUrl?: string;
};

export function ProjectCard({ project, imageUrl }: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {imageUrl && (
        <div className="relative w-full aspect-video overflow-hidden bg-muted">
            <Image
              src={imageUrl}
              alt={project.name}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
              priority={false}
            />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{project.name}</CardTitle>
        <CardDescription className="pt-2">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <h4 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground mb-3">Tech Stack</h4>
        <div className="flex flex-wrap gap-2">
          {project.tech_stack.map((tech) => (
            <Badge key={tech} variant="secondary">{tech}</Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 bg-muted/50 p-4">
        {project.github && (
          <Button variant="ghost" size="sm" asChild>
            <a href={project.github} target="_blank" rel="noopener noreferrer">
              <Github />
              GitHub
            </a>
          </Button>
        )}
        {project.live && (
          <Button variant="default" size="sm" asChild>
            <a href={project.live} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              Live Demo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
