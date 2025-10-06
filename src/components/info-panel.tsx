import Image from 'next/image';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { portfolioData } from '@/lib/portfolio-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SkillsSection } from './skills-section';
import { ContactLinks } from './contact-links';

export function InfoPanel() {
  const profileImage = PlaceHolderImages.find(p => p.id === 'profile-picture');

  return (
    <div className="relative">
      <div className="lg:sticky top-8">
        <Card className="overflow-hidden shadow-sm">
          {profileImage && (
            <CardHeader className="p-0 border-b">
              <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={400}
                height={400}
                className="w-full h-auto object-cover aspect-square"
                data-ai-hint={profileImage.imageHint}
                priority
              />
            </CardHeader>
          )}
          <CardContent className="p-6">
            <h2 className="font-headline text-2xl font-semibold mb-4 text-primary">About</h2>
            <p className="text-muted-foreground text-sm mb-6">{portfolioData.summary}</p>
            <Separator className="my-6" />
            <SkillsSection />
            <Separator className="my-6" />
            <ContactLinks />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
