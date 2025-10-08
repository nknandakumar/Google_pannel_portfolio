'use client';
import { portfolioData, Project } from '@/lib/portfolio-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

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
    <div className="flex-shrink-0 w-64">
      <a href={project.live || project.github} target="_blank" rel="noopener noreferrer" className="block group">
        {image && (
          <div className="relative w-full aspect-video overflow-hidden rounded-lg">
            <Image
              src={image.imageUrl}
              alt={project.name}
              fill
              sizes="(min-width: 1024px) 20rem, (min-width: 768px) 16rem, 80vw"
              className="object-cover group-hover:opacity-80 transition-opacity"
              data-ai-hint={image.imageHint}
            />
          </div>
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
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const [isAtEnd, setIsAtEnd] = useState(false);
  const [canOverflow, setCanOverflow] = useState(false);

  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    const atEnd = scrollLeft + clientWidth >= scrollWidth - 1;
    const hasOverflow = scrollWidth > clientWidth + 1;
    setIsAtEnd(atEnd);
    setCanOverflow(hasOverflow);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    updateScrollState();
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      ro.disconnect();
    };
  }, []);

  const scrollByAmount = (dir: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = Math.round(el.clientWidth * 0.8);
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <section id="projects" className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-foreground">Projects</h2>
      </div>

      <div className="relative">
        {/* Left Arrow (only when scrolled to the far right) */}
        {isAtEnd && (
          <button
            aria-label="Scroll left"
            onClick={() => scrollByAmount('left')}
            className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-muted/80 hover:bg-muted text-foreground items-center justify-center shadow"
          >
            <ChevronLeft />
          </button>
        )}

        {/* Right Arrow with See more stacked below (always visible when overflow exists) */}
        {canOverflow && (
          <div className="hidden md:flex flex-col items-center gap-1 absolute right-2 top-1/2 -translate-y-1/2 z-10">
            <button
              aria-label="Scroll right"
              onClick={() => scrollByAmount('right')}
              className="w-10 h-10 rounded-full bg-muted/80 hover:bg-muted text-foreground flex items-center justify-center shadow"
            >
              <ChevronRight />
            </button>
            {isAtEnd && (
              <span className="text-xs text-muted-foreground">See more</span>
            )}
          </div>
        )}

        {/* Scroller */}
        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto pb-4 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none]"
        >
          {/* hide scrollbar for WebKit */}
          <style jsx>{`
            div::-webkit-scrollbar { display: none; }
          `}</style>
          {portfolioData.projects.map(project => (
            <ProjectCard key={project.name} project={project} />
          ))}
          {/* Trailing spacer so last card isn't fully covered by right arrow */}
          <div className="flex-shrink-0 w-8 md:w-14" />
        </div>
      </div>
    </section>
  );
}
