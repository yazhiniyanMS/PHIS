// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview Predicts potential health risks and alerts the user when intervention is recommended.
 *
 * - predictHealthRisksAndAlertUser - Predicts health risks and suggests interventions.
 * - PredictHealthRisksAndAlertUserInput - The input type for the predictHealthRisksAndAlertUser function.
 * - PredictHealthRisksAndAlertUserOutput - The return type for the predictHealthRisksAndAlertUser function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictHealthRisksAndAlertUserInputSchema = z.object({
  mood: z.string().describe('User mood (color-coded emojis).'),
  energyLevel: z.string().describe('Energy levels (battery icon levels).'),
  sleepQuality: z.string().describe('Sleep quality (Good/Okay/Poor).'),
  focusLevel: z.number().describe('Focus level (radar bar, 0-100).'),
  workloadType: z.string().describe('Type of workload (e.g., Study, Work, Rest).'),
  historicalData: z.string().describe('Historical self-assessment data.'),
});
export type PredictHealthRisksAndAlertUserInput = z.infer<typeof PredictHealthRisksAndAlertUserInputSchema>;

const PredictHealthRisksAndAlertUserOutputSchema = z.object({
  riskIndicators: z.array(
    z.object({
      riskType: z.string().describe('Type of risk (burnout, fatigue, lack of focus).'),
      riskLevel: z.string().describe('Level of risk (low, medium, high).'),
      recommendation: z.string().describe('Recommended intervention.'),
    })
  ).describe('List of predicted risk indicators and recommendations.'),
  overallRiskAssessment: z.string().describe('An overall summary of the user health risks.'),
  confidenceScore: z.number().describe('AI confidence score (0-1).'),
});
export type PredictHealthRisksAndAlertUserOutput = z.infer<typeof PredictHealthRisksAndAlertUserOutputSchema>;

export async function predictHealthRisksAndAlertUser(input: PredictHealthRisksAndAlertUserInput): Promise<PredictHealthRisksAndAlertUserOutput> {
  return predictHealthRisksAndAlertUserFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictHealthRisksAndAlertUserPrompt',
  input: {schema: PredictHealthRisksAndAlertUserInputSchema},
  output: {schema: PredictHealthRisksAndAlertUserOutputSchema},
  prompt: `You are an AI health assistant that can identify potential health risks for users and provide recommendations.

  Analyze the following user data to predict potential health risks such as burnout, fatigue, and lack of focus.
  Provide specific and actionable recommendations for each identified risk. Also give an overall assessment of the user health.

  User Data:
  - Mood: {{{mood}}}
  - Energy Level: {{{energyLevel}}}
  - Sleep Quality: {{{sleepQuality}}}
  - Focus Level: {{{focusLevel}}}
  - Workload Type: {{{workloadType}}}
  - Historical Data: {{{historicalData}}}

  Respond with a JSON object containing:
  - riskIndicators: An array of risk objects, each with riskType, riskLevel, and recommendation.
  - overallRiskAssessment: An overall summary of the user health risks.
  - confidenceScore: A number between 0 and 1 indicating the AI's confidence in the prediction.

  Ensure that the riskIndicators follow the riskLevel guidance.

  Example:
  {
    "riskIndicators": [
      {
        "riskType": "Burnout",
        "riskLevel": "High",
        "recommendation": "Take a break and engage in relaxing activities."
      },
      {
        "riskType": "Lack of Focus",
        "riskLevel": "Medium",
        "recommendation": "Practice mindfulness and reduce distractions."
      }
    ],
    "overallRiskAssessment": "The user is at a high risk of burnout and should take immediate action to reduce stress.",
    "confidenceScore": 0.85
  }`,
});

const predictHealthRisksAndAlertUserFlow = ai.defineFlow(
  {
    name: 'predictHealthRisksAndAlertUserFlow',
    inputSchema: PredictHealthRisksAndAlertUserInputSchema,
    outputSchema: PredictHealthRisksAndAlertUserOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
