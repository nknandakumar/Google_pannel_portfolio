import { portfolioData } from '@/lib/portfolio-data';
import { Button } from './ui/button';
import { ImageGallery } from './image-gallery';

export function PageHeader() {
  return (
    <header className="mb-8">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-grow">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
            {portfolioData.name}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {portfolioData.headline}
          </p>
        </div>
        <ImageGallery />
      </div>
      <div className="mt-6 flex gap-2 border-b border-border/50 pb-2">
        <Button variant="ghost" className="rounded-full bg-secondary text-foreground hover:bg-secondary/80">Overview</Button>
        <Button variant="ghost" className="rounded-full hover:bg-secondary/80">Projects</Button>
        <Button variant="ghost" className="rounded-full hover:bg-secondary/80">Awards</Button>
        <Button variant="ghost" className="rounded-full hover:bg-secondary/80">Contact</Button>
      </div>
    </header>
  );
}
