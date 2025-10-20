'use server';

/**
 * @fileOverview Predicts the user's recovery needs based on recent activity and stress.
 *
 * - predictRecoveryNeeds - A function that predicts the user's recovery needs.
 */

import {ai} from '@/ai/genkit';
import { PredictRecoveryNeedsInputSchema, PredictRecoveryNeedsOutputSchema, type PredictRecoveryNeedsInput, type PredictRecoveryNeedsOutput } from '@/lib/types';


export async function predictRecoveryNeeds(
  input: PredictRecoveryNeedsInput
): Promise<PredictRecoveryNeedsOutput> {
  return predictRecoveryNeedsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictRecoveryNeedsPrompt',
  input: {schema: PredictRecoveryNeedsInputSchema},
  output: {schema: PredictRecoveryNeedsOutputSchema},
  prompt: `You are an AI sports scientist and recovery specialist.

  Analyze the user's recent data to determine their physiological and mental recovery needs.
  - High stress, poor sleep, and high activity levels create a "recovery debt."
  - Good sleep, low stress, and rest days pay down that debt.

  User Data:
  - Stress Level: {{{stressLevel}}}
  - Sleep Quality: {{{sleepQuality}}}
  - Physical Activity: {{{activityLevel}}}
  - Recent Health Risks: {{{json recentHealthRisks}}}

  Based on this data, calculate a "Recovery Score" from 0% to 100%, where 100% means fully recovered and 0% means critically in need of rest.
  
  Then, provide a "Recovery Need" in hours, representing the approximate hours of low-intensity activity or rest needed over the next 48 hours to reach an optimal state.
  
  Finally, give a primary actionable insight for recovery.

  The output must be a valid JSON object. Adhere to the schema.
  `,
});

const predictRecoveryNeedsFlow = ai.defineFlow(
  {
    name: 'predictRecoveryNeedsFlow',
    inputSchema: PredictRecoveryNeedsInputSchema,
    outputSchema: PredictRecoveryNeedsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
