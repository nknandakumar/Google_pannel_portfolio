'use server';

/**
 * @fileOverview Generates informative tooltips for skills using AI.
 *
 * - generateSkillTooltip - A function that generates a tooltip for a given skill.
 * - GenerateSkillTooltipInput - The input type for the generateSkillTooltip function.
 * - GenerateSkillTooltipOutput - The return type for the generateSkillTooltip function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSkillTooltipInputSchema = z.object({
  skill: z.string().describe('The name of the skill to generate a tooltip for.'),
});
export type GenerateSkillTooltipInput = z.infer<typeof GenerateSkillTooltipInputSchema>;

const GenerateSkillTooltipOutputSchema = z.object({
  tooltip: z.string().describe('The generated tooltip for the skill.'),
});
export type GenerateSkillTooltipOutput = z.infer<typeof GenerateSkillTooltipOutputSchema>;

export async function generateSkillTooltip(input: GenerateSkillTooltipInput): Promise<GenerateSkillTooltipOutput> {
  return generateSkillTooltipFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSkillTooltipPrompt',
  input: {schema: GenerateSkillTooltipInputSchema},
  output: {schema: GenerateSkillTooltipOutputSchema},
  prompt: `You are an AI assistant that generates informative tooltips for web development skills. Provide a concise and helpful description of the given skill, explaining its relevance in web development.  The skill name is: {{{skill}}}`,
});

const generateSkillTooltipFlow = ai.defineFlow(
  {
    name: 'generateSkillTooltipFlow',
    inputSchema: GenerateSkillTooltipInputSchema,
    outputSchema: GenerateSkillTooltipOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
