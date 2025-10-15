'use server';

/**
 * @fileOverview Predicts the user's energy levels for the next 6 hours.
 *
 * - predictFutureEnergyLevels - A function that predicts the user's energy levels.
 * - PredictFutureEnergyLevelsInput - The input type for the predictFutureEnergyLevels function.
 * - PredictFutureEnergyLevelsOutput - The return type for the predictFutureEnergyLevels function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictFutureEnergyLevelsInputSchema = z.object({
  historicalData: z.string().describe('Historical data of the user, including mood, sleep, focus and workload.'),
  dailySelfAssessment: z
    .string()
    .describe(
      'Daily self-assessment of the user, including mood, energy, sleep, focus, and workload type.'
    ),
});
export type PredictFutureEnergyLevelsInput = z.infer<typeof PredictFutureEnergyLevelsInputSchema>;

const PredictFutureEnergyLevelsOutputSchema = z.object({
  energyLevels: z
    .array(z.number())
    .length(6)
    .describe('Predicted energy levels for the next 6 hours, as a percentage (0-100).'),
  confidenceScore: z
    .number()
    .min(0)
    .max(1)
    .describe('Confidence score of the prediction, between 0 and 1.'),
});
export type PredictFutureEnergyLevelsOutput = z.infer<typeof PredictFutureEnergyLevelsOutputSchema>;

export async function predictFutureEnergyLevels(
  input: PredictFutureEnergyLevelsInput
): Promise<PredictFutureEnergyLevelsOutput> {
  return predictFutureEnergyLevelsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictFutureEnergyLevelsPrompt',
  input: {schema: PredictFutureEnergyLevelsInputSchema},
  output: {schema: PredictFutureEnergyLevelsOutputSchema},
  prompt: `You are an AI assistant that predicts the user's energy levels for the next 6 hours.

  Analyze the historical data and daily self-assessment to predict the energy levels.

  Historical Data: {{{historicalData}}}
  Daily Self-Assessment: {{{dailySelfAssessment}}}

  Provide the energy levels as a percentage for each hour and a confidence score for the prediction.

  Ensure that the energyLevels is a JSON array of 6 numbers, each representing the energy level between 0 and 100. Ensure the confidenceScore is a number between 0 and 1.
  The output should be in JSON format. Do not include any additional text outside of the JSON. Adhere to the schema. Zod descriptions are hints for how to fill out each field.
  `,
});

const predictFutureEnergyLevelsFlow = ai.defineFlow(
  {
    name: 'predictFutureEnergyLevelsFlow',
    inputSchema: PredictFutureEnergyLevelsInputSchema,
    outputSchema: PredictFutureEnergyLevelsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
