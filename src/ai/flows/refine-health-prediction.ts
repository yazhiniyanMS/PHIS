'use server';

/**
 * @fileOverview Refines a health prediction based on user feedback.
 *
 * - refineHealthPrediction - A function that handles the health prediction refinement process.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { 
  type PredictionOutput,
  PredictFutureEnergyLevelsOutputSchema,
  PredictHealthRisksAndAlertUserOutputSchema,
  MapMentalStressPatternsOutputSchema
} from '@/lib/types';


const RefineHealthPredictionInputSchema = z.object({
  originalPrediction: z.object({
      energyPrediction: PredictFutureEnergyLevelsOutputSchema,
      healthRiskPrediction: PredictHealthRisksAndAlertUserOutputSchema,
      stressPatternPrediction: MapMentalStressPatternsOutputSchema,
  }).describe('The original prediction that was generated.'),
  feedback: z.string().describe('User feedback on the prediction (e.g., "The energy forecast was too high", "The stress factors were accurate").'),
});
export type RefineHealthPredictionInput = z.infer<typeof RefineHealthPredictionInputSchema>;

const RefinedPredictionOutputSchema = z.object({
  energyPrediction: PredictFutureEnergyLevelsOutputSchema,
  healthRiskPrediction: PredictHealthRisksAndAlertUserOutputSchema,
  stressPatternPrediction: MapMentalStressPatternsOutputSchema,
});


export async function refineHealthPrediction(input: RefineHealthPredictionInput): Promise<PredictionOutput> {
  return refineHealthPredictionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineHealthPredictionPrompt',
  input: { schema: RefineHealthPredictionInputSchema },
  output: { schema: RefinedPredictionOutputSchema },
  prompt: `You are an AI assistant that refines health predictions based on user feedback. You are the "memory" of a digital twin.

  Original Prediction:
  {{{json originalPrediction}}}

  User Feedback:
  "{{{feedback}}}"

  Your task is to re-evaluate the original data in light of the user's feedback and generate a new, more accurate set of predictions for energy levels, health risks, and stress patterns.

  - Analyze the user's feedback to understand which parts of the original prediction were inaccurate.
  - Adjust your internal reasoning to correct for these errors. For example, if the user said their energy was lower than predicted, you should adjust the new energy forecast downwards and reconsider the factors that might be causing fatigue.
  - Generate a completely new prediction object that reflects these adjustments.
  - The output must be a valid JSON object adhering to the specified schema. Do not add any extra text or markdown.
  `,
});

const refineHealthPredictionFlow = ai.defineFlow(
  {
    name: 'refineHealthPredictionFlow',
    inputSchema: RefineHealthPredictionInputSchema,
    outputSchema: RefinedPredictionOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
