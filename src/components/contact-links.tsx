import { portfolioData } from '@/lib/portfolio-data';
import { Button } from '@/components/ui/button';
import { Github, Instagram, Linkedin, Mail, Twitter } from 'lucide-react';

export function ContactLinks() {
  const { contact } = portfolioData;

  const socialLinks = [
    { href: `mailto:${contact.email}`, icon: Mail, label: 'Email' },
    { href: contact.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: contact.github, icon: Github, label: 'GitHub' },
    { href: contact.twitter, icon: Twitter, label: 'Twitter' },
    { href: contact.instagram, icon: Instagram, label: 'Instagram' },
  ];

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4 font-headline text-foreground">Connect</h3>
      <div className="flex flex-wrap gap-2">
        {socialLinks.map(link => (
          <Button key={link.label} variant="outline" size="icon" asChild>
            <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
              <link.icon className="h-4 w-4" />
            </a>
          </Button>
        ))}
      </div>
    </div>
  );
}
