import { portfolioData } from '@/lib/portfolio-data';
import { SkillBadge } from './skill-badge';

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4 font-headline text-foreground">Skills</h3>
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground mb-3">Frontend</h4>
          <div className="flex flex-wrap gap-2">
            {skills.frontend.map(skill => <SkillBadge key={skill} skill={skill} />)}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground mb-3">Backend</h4>
          <div className="flex flex-wrap gap-2">
            {skills.backend.map(skill => <SkillBadge key={skill} skill={skill} />)}
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground mb-3">Database</h4>
          <div className="flex flex-wrap gap-2">
            {skills.database.map(skill => <SkillBadge key={skill} skill={skill} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
