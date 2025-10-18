'use server';

/**
 * @fileOverview Analyzes cumulative mental stress patterns using self-reported data.
 *
 * - mapMentalStressPatterns - A function that handles the analysis of mental stress patterns.
 * - MapMentalStressPatternsInput - The input type for the mapMentalStressPatterns function.
 * - MapMentalStressPatternsOutput - The return type for the mapMentalStressPatterns function.
 */

import {ai} from '@/ai/genkit';
import { MapMentalStressPatternsInputSchema, MapMentalStressPatternsOutputSchema, type MapMentalStressPatternsInput, type MapMentalStressPatternsOutput } from '@/lib/types';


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
