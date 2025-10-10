import { PageHeader } from '@/components/page-header';
import { ProjectsSection } from '@/components/projects-section';
import { AboutSection } from '@/components/about-section';
import { FAQ } from '@/components/faq';
import { WikiLink } from '@/components/wiki-link';
import  X  from '@/components/X';
export default function Home() {
  return (
    <div className="bg-background min-h-screen overflow-x-hidden">
      <main className="max-w-screen-xl mx-auto px-1 sm:px-6 lg:px-8 py-0">
        <PageHeader />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 mt-8">
          <div className="lg:col-span-8 order-2 lg:order-1">
            <ProjectsSection />
            <WikiLink linkName="Git Hub" link="https://github.com/nknandakumar" name="Nanda kumar M" description=" Sir Nanda Kumar M is an Indian Full-stack developer. Known for his Hollywood blockbusters with structurally complex..." logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhcVrL5XiyI9tM5z8mYG9oSL76qEIV-JRH_A&s" image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhcVrL5XiyI9tM5z8mYG9oSL76qEIV-JRH_A&s" />
            <WikiLink linkName="Linked In" link="https://www.linkedin.com/in/nandakumarm-" name="Nanda kumar M" description=" Sir Nanda Kumar M is an Indian Full-stack developer. Known for his Hollywood blockbusters with structurally complex..." logo="https://img.freepik.com/premium-vector/linkedin-round-logo-vector_667864-108.jpg?semt=ais_hybrid&w=740&q=80" image="https://media.licdn.com/dms/image/v2/D5603AQGJ9M7MkWTxlw/profile-displayphoto-scale_400_400/B56Zl381wsHAAg-/0/1758654063622?e=1762992000&v=beta&t=lybpmTmtbkVjKcOmlfreSzQ6MZ5frf_-WvQBC74XDF4" />
            <FAQ />
             <X/>
          </div>
          <div className="lg:col-span-4 order-1 lg:order-2">
            <AboutSection />
          </div>
        </div>
      </main>
    </div>
  );
}
