import { portfolioData } from '@/lib/portfolio-data';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Instagram, Linkedin, Github } from 'lucide-react';
import Image from 'next/image';

const InfoCard = ({ title, value }: { title: string; value: string }) => (
  <div className="bg-card p-4 rounded-lg">
    <p className="text-sm text-muted-foreground">{title}</p>
    <p className="font-semibold text-foreground">{value}</p>
  </div>
);

export function AboutSection() {
  const { summary, location, contact } = portfolioData;

  const socialIcons = [
    { href: contact.instagram, icon: Instagram },
    { href: contact.linkedin, icon: Linkedin },
    { href: contact.github, icon: Github },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <InfoCard title="Location" value={location} />
        <div className="bg-card p-4 rounded-lg flex flex-col justify-between">
           <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground">Socials</p>
              <div className="flex space-x-3 mt-1">
                {socialIcons.map(social => (
                  <a key={social.href} href={social.href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground">
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">About</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground space-y-4">
          <p>{summary}</p>
          <div>
            <span className="font-semibold text-foreground">Location:</span> {location}
          </div>
          <div>
            <span className="font-semibold text-foreground">Email:</span> <a href={`mailto:${contact.email}`} className="text-primary hover:underline">{contact.email}</a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
