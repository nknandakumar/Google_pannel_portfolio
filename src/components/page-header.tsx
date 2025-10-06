import { portfolioData } from '@/lib/portfolio-data';
import { Button } from './ui/button';
import { ImageGallery } from './image-gallery';

export function PageHeader() {
  return (
    <header className="mb-2 relative">

      <div className="flex flex-col  gap-8 items-start">

        <div className="flex items-center gap-16 ">
          <div className="flex-grow">
            <h1 className="text-[28px]  font-semibold leading-[36px] tracking-tight text-foreground">
              {portfolioData.name}
            </h1>
            <p className="  text-[14px] leading-[18px]  text-muted-foreground">
              {portfolioData.headline}
            </p>
          </div>
          {/* Top-right nav (desktop only) */}
          <div className="hidden md:flex gap-2 ">
            {/* Active */}
            <Button variant="ghost" className="rounded-full h-8 px-6 py-5 bg-transparent border border-white/30 text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">Overview</Button>
            {/* Inactive pills */}
            <Button variant="ghost" className="rounded-full h-8 px-6 py-5 bg-secondary/80 hover:bg-secondary text-foreground">Movies</Button>
            <Button variant="ghost" className="rounded-full h-8 px-6 py-5 bg-secondary/80 hover:bg-secondary text-foreground">Awards</Button>
            <Button variant="ghost" className="rounded-full h-8 px-6 py-5 bg-secondary/80 hover:bg-secondary text-foreground">Books</Button>
          </div>
        </div>
        {/* The ImageGallery will be hidden on large screens due to classes in its component file */}
        <div className="hidden lg:flex">
          <ImageGallery />
        </div>
      </div>
      <div className=" md:hidden mt-6 flex flex-col md:flex-row gap-4 items-start">
        <div className="flex items-center gap-2 border-b border-border/50 pb-2 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth">
          <Button variant="ghost" className="rounded-full h-8 px-4 bg-transparent border border-white/30 text-foreground shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)] flex-shrink-0 snap-start">Overview</Button>
          <Button variant="ghost" className="rounded-full h-8 px-4 bg-secondary/80 hover:bg-secondary text-foreground flex-shrink-0 snap-start">Movies</Button>
          <Button variant="ghost" className="rounded-full h-8 px-4 bg-secondary/80 hover:bg-secondary text-foreground flex-shrink-0 snap-start">Awards</Button>
          <Button variant="ghost" className="rounded-full h-8 px-4 bg-secondary/80 hover:bg-secondary text-foreground flex-shrink-0 snap-start">Books</Button>
        </div>
      </div>
      {/* The ImageGallery is shown here on small/medium screens */}
      <div className="lg:hidden mt-6">
        <ImageGallery />
      </div>
    </header>
  );
}
