import { PageHeader } from '@/components/page-header';
import { InfoPanel } from '@/components/info-panel';
import { ProjectsSection } from '@/components/projects-section';
import { AchievementsSection } from '@/components/achievements-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8 order-2 lg:order-1">
            <ProjectsSection />
            <AchievementsSection />
            <ContactSection />
          </div>
          <div className="lg:col-span-4 order-1 lg:order-2 mb-12 lg:mb-0">
            <PageHeader />
            <InfoPanel />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
