import { portfolioData } from '@/lib/portfolio-data';

export function Footer() {
  return (
    <footer className="py-8 text-center text-sm text-muted-foreground border-t">
      <div className="max-w-screen-xl mx-auto">
        <p>{portfolioData.copyright}</p>
      </div>
    </footer>
  );
}
