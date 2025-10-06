import { portfolioData } from '@/lib/portfolio-data';
import { Button } from './ui/button';
import { ImageGallery } from './image-gallery';

export function PageHeader() {
  return (
    <header className="mb-2">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-grow">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            {portfolioData.name}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {portfolioData.headline}
          </p>
        </div>
        {/* The ImageGallery will be hidden on large screens due to classes in its component file */}
        <div className="hidden lg:flex">
             <ImageGallery />
        </div>
      </div>
       <div className="mt-6 flex flex-col md:flex-row gap-4 items-start">
        <div className="flex items-center gap-2 border-b border-border/50 pb-2 overflow-x-auto no-scrollbar">
            <Button variant="ghost" className="rounded-full bg-secondary text-foreground hover:bg-secondary/80 flex-shrink-0">Overview</Button>
            <Button variant="ghost" className="rounded-full hover:bg-secondary/80 flex-shrink-0">Projects</Button>
            <Button variant="ghost" className="rounded-full hover:bg-secondary/80 flex-shrink-0">Awards</Button>
            <Button variant="ghost" className="rounded-full hover:bg-secondary/80 flex-shrink-0">Contact</Button>
        </div>
      </div>
      {/* The ImageGallery is shown here on small/medium screens */}
      <div className="lg:hidden mt-6">
        <ImageGallery />
      </div>
    </header>
  );
}
