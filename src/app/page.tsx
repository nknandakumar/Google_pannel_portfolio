import { PageHeader } from '@/components/page-header';
import { ProjectsSection } from '@/components/projects-section';
import { AboutSection } from '@/components/about-section';
import { FAQ } from '@/components/faq';
import { WikiLink } from '@/components/wiki-link';

export default function Home() {
  return (
    <div className="bg-background min-h-screen overflow-x-hidden">
      <main className="max-w-screen-xl mx-auto px-1 sm:px-6 lg:px-8 py-0">
        <PageHeader />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 mt-8">
          <div className="lg:col-span-8 order-2 lg:order-1">
            <ProjectsSection />
            <WikiLink />
            <FAQ />
          </div>
          <div className="lg:col-span-4 order-1 lg:order-2">
            <AboutSection />
          </div>
        </div>
      </main>
    </div>
  );
}
