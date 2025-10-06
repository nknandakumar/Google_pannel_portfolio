import { portfolioData } from '@/lib/portfolio-data';
import { Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function AchievementsSection() {
  return (
    <section id="achievements" className="mb-16">
      <h2 className="font-headline text-3xl sm:text-4xl font-bold mb-8 text-primary">
        Achievements
      </h2>
      <div className="space-y-6">
        {portfolioData.achievements.map((achievement, index) => (
          <Card key={index} className="transition-all hover:shadow-md">
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4">
              <div className="p-2 bg-accent/10 rounded-full">
                <Trophy className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <CardTitle className="text-lg font-headline">{achievement.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="px-4 pb-4 pl-16">
              <p className="text-muted-foreground text-sm">{achievement.details}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
