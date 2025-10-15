'use server';

/**
 * @fileOverview Analyzes cumulative mental stress patterns using self-reported data.
 *
 * - mapMentalStressPatterns - A function that handles the analysis of mental stress patterns.
 * - MapMentalStressPatternsInput - The input type for the mapMentalStressPatterns function.
 * - MapMentalStressPatternsOutput - The return type for the mapMentalStressPatterns function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MapMentalStressPatternsInputSchema = z.object({
  mood: z.string().describe('User reported mood (color-coded emojis).'),
  energy: z.string().describe('User reported energy levels (battery icon levels).'),
  sleep: z.string().describe('User reported sleep quality (Good/Okay/Poor).'),
  focus: z.string().describe('User reported focus levels (radar bar).'),
  workloadType: z.string().describe('User reported workload type (Dropdown).'),
  diet: z.string().describe('User reported diet type.'),
  stress: z.string().describe('User reported stress level.'),
  activity: z.string().describe('User reported physical activity level.'),
});
export type MapMentalStressPatternsInput = z.infer<typeof MapMentalStressPatternsInputSchema>;

const MapMentalStressPatternsOutputSchema = z.object({
  stressLevel: z.string().describe('Overall stress level (Low, Medium, High).'),
  stressFactors: z
    .array(z.string())
    .describe('Key factors contributing to stress (e.g., Sleep, Workload).'),
  recommendations:
    z.array(z.string()).describe('Recommendations to reduce stress (e.g. Take a break).'),
});
export type MapMentalStressPatternsOutput = z.infer<typeof MapMentalStressPatternsOutputSchema>;

export async function mapMentalStressPatterns(
  input: MapMentalStressPatternsInput
): Promise<MapMentalStressPatternsOutput> {
  return mapMentalStressPatternsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'mapMentalStressPatternsPrompt',
  input: {schema: MapMentalStressPatternsInputSchema},
  output: {schema: MapMentalStressPatternsOutputSchema},
  prompt: `Analyze the user's mental stress patterns based on the following self-reported data:

Mood: {{{mood}}}
Energy: {{{energy}}}
Sleep: {{{sleep}}}
Focus: {{{focus}}}
Workload Type: {{{workloadType}}}
Diet: {{{diet}}}
Stress: {{{stress}}}
Activity: {{{activity}}}

Determine the overall stress level (Low, Medium, High) and identify the key factors contributing to stress. Provide personalized recommendations to help the user reduce their stress.

Output the stress level, contributing stress factors, and recommendations in a structured format.`,
});

const mapMentalStressPatternsFlow = ai.defineFlow(
  {
    name: 'mapMentalStressPatternsFlow',
    inputSchema: MapMentalStressPatternsInputSchema,
    outputSchema: MapMentalStressPatternsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
