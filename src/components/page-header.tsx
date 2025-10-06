import { portfolioData } from '@/lib/portfolio-data';
import { MapPin } from 'lucide-react';

export function PageHeader() {
  return (
    <header className="mb-8">
      <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight text-primary">
        {portfolioData.name}
      </h1>
      <p className="mt-2 text-lg sm:text-xl text-muted-foreground">
        {portfolioData.headline}
      </p>
      <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin size={16} />
        <span>{portfolioData.location}</span>
      </div>
    </header>
  );
}
