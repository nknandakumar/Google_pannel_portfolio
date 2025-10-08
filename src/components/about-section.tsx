import { portfolioData } from '@/lib/portfolio-data';
export function AboutSection() {
  const { summary, location, contact } = portfolioData;

  // Birthdate used only to compute age for the "Born" row
  const birthDate = new Date(1999, 10, 5);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  const linkClass = 'text-blue-400 hover:underline';

  return (
    <div className="border-l border-[#3A3F50] pl-6">
      <h3 className="text-[18px] leading-[24px] font-semibold mb-3">About</h3>

      <p className="text-[14px] leading-[22px] text-muted-foreground mb-4">
        {summary}
      </p>

      <div className="space-y-3 text-sm">
        <div className="flex gap-2">
          <span className=" text-foreground font-semibold">Born:</span>
          <span className="text-muted-foreground">
            {birthDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}
            {` (age ${age})`}
            {location ? `, ${location}` : ''}
          </span>
        </div>

        <div className="flex gap-2">
          <span className=" text-foreground font-semibold">Contact:</span>
          <span className="text-muted-foreground">
            <a className={linkClass} href={`mailto:${contact.email}`}>{contact.email}</a>
          </span>
        </div>

        <div className="flex gap-2">
          <span className=" text-foreground font-semibold">Links:</span>
          <span className="text-muted-foreground flex flex-wrap gap-x-2">
            <a className={linkClass} href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span>·</span>
            <a className={linkClass} href={contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <span>·</span>
            <a className={linkClass} href={contact.twitter} target="_blank" rel="noopener noreferrer">Twitter</a>
            <span>·</span>
            <a className={linkClass} href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          </span>
        </div>
      </div>
    </div>
  );
}
