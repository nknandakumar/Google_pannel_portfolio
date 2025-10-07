import { portfolioData } from '@/lib/portfolio-data';
import { Button } from './ui/button';
import { ImageGallery } from './image-gallery';
import  Button1  from './Reusable/Button';
export function PageHeader() {
  return (
    <header className="mb-2 relative border-b border-[#444746] p-8">

      <div className="flex flex-col  gap-8 items-start">

        <div className="flex items-center gap-16 ">
          <div className="flex-grow">
            <h1 className="text-[28px]  font-semibold leading-[38px] tracking-tight text-[#E8E8E8]">
              {portfolioData.name}
            </h1>
            <p className="  text-[14px] leading-[18px]  text-muted-foreground">
              {portfolioData.headline}
            </p>
          </div>
          {/* Top-right nav (desktop only) */}
          <div className="hidden md:flex gap-2 ">
            {/* Active */}
            <Button1 selected={true} value="Overview"/>
            {/* Inactive pills */}
            <Button1 selected={false} value="Projects"/>
            <Button1 selected={false} value="Skills"/>
            <Button1 selected={false} value="Contact"/>
            
          </div>
        </div>
        {/* The ImageGallery will be hidden on large screens due to classes in its component file */}
        <div className="hidden lg:flex">
          <ImageGallery />
        </div>
      </div>
      <div className=" md:hidden mt-6 flex flex-col md:flex-row gap-4 items-start">
        <div className="flex items-center gap-2 border-b border-border/50 pb-2 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth">
          <Button1 selected={true} value="Overview"/>
          <Button1 selected={false} value="Projects"/>
          <Button1 selected={false} value="Skills"/>
          <Button1 selected={false} value="Contact"/>
        </div>
      </div>
      {/* The ImageGallery is shown here on small/medium screens */}
      <div className="lg:hidden mt-6">
        <ImageGallery />
      </div>
    </header>
  );
}
