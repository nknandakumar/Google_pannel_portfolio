import { portfolioData } from '@/lib/portfolio-data';
import { Card, CardContent } from './ui/card';
import { Instagram, Linkedin, Github, Twitter, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const InfoCard = ({ 
    title, 
    value, 
    subValue,
    link,
    children 
}: { 
    title: string; 
    value?: string;
    subValue?: string;
    link?: string;
    children?: React.ReactNode;
}) => (
  <Card className="bg-card p-4">
    <a href={link} target="_blank" rel="noopener noreferrer" className={link ? 'cursor-pointer' : ''}>
        <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">{title}</p>
            {link && <ChevronRight className="w-4 h-4 text-muted-foreground" />}
        </div>
        {value && <p className="text-lg font-semibold text-foreground mt-1">{value}</p>}
        {subValue && <p className="text-sm text-muted-foreground">{subValue}</p>}
        {children}
    </a>
  </Card>
);

const SocialCard = () => {
    const { contact } = portfolioData;
    const socialImage = PlaceHolderImages.find(p => p.id === 'gallery-1');

    return (
        <Card className="bg-card p-4">
            <div className="flex gap-4 items-center">
                {socialImage && (
                    <div className="w-16 h-16 relative flex-shrink-0">
                        <Image 
                            src={socialImage.imageUrl} 
                            alt="Social"
                            layout="fill"
                            objectFit="cover"
                            className="rounded-lg"
                            data-ai-hint={socialImage.imageHint}
                        />
                    </div>
                )}
                <div>
                     <div className="flex items-center gap-2">
                         <Instagram className="w-4 h-4 text-muted-foreground"/>
                        <p className="text-sm text-muted-foreground">Instagram</p>
                    </div>
                    <p className="font-semibold text-foreground mt-1">Nanda Kumar M</p>
                    <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="text-xs text-muted-foreground hover:underline">
                        @nandakumar__05
                    </a>
                </div>
            </div>
        </Card>
    );
};


export function AboutSection() {
  const { summary, location, contact } = portfolioData;
  const birthDate = new Date(1999, 10, 5); // Assuming birthdate for age calculation
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  const socialIcons = [
    { href: contact.instagram, icon: Instagram },
    { href: contact.linkedin, icon: Linkedin },
    { href: contact.github, icon: Github },
    { href: contact.twitter, icon: Twitter },
  ];

  return (
    <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
            <InfoCard 
                title="Age" 
                value={`${age} years`} 
                subValue={birthDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
            />
            <InfoCard 
                title="Contact"
                link={`mailto:${contact.email}`}
            >
                <div className="mt-2">
                     <p className="text-lg font-semibold text-foreground">Email</p>
                     <p className="text-sm text-muted-foreground truncate">{contact.email}</p>
                </div>
            </InfoCard>
        </div>
        <SocialCard />
        <Card>
            <CardContent className="pt-6 text-sm text-muted-foreground space-y-4">
                <p>{summary}</p>
            </CardContent>
        </Card>
    </div>
  );
}
