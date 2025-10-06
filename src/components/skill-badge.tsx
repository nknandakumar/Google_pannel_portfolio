"use client";

import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useToast } from '@/hooks/use-toast';
import { generateSkillTooltip } from '@/ai/flows/generate-skill-tooltips';

type SkillBadgeProps = {
  skill: string;
};

export function SkillBadge({ skill }: SkillBadgeProps) {
  const [tooltipText, setTooltipText] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleFetchTooltip = async () => {
    if (tooltipText || isLoading) return;

    setIsLoading(true);
    try {
      const result = await generateSkillTooltip({ skill });
      setTooltipText(result.tooltip);
    } catch (error) {
      console.error('Failed to generate skill tooltip:', error);
      toast({
        title: 'Error',
        description: `Could not generate tooltip for ${skill}.`,
        variant: 'destructive',
      });
      setTooltipText('Could not load information at this time.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TooltipProvider>
      <Tooltip delayDuration={200}>
        <TooltipTrigger onPointerEnter={handleFetchTooltip}>
          <Badge variant="secondary" className="cursor-help transition-colors text-sm py-1 px-3 hover:bg-accent hover:text-accent-foreground">
            {skill}
          </Badge>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs text-sm bg-popover text-popover-foreground">
          {isLoading ? 'Generating info...' : tooltipText || 'Hover to learn more'}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
