'use server';

/**
 * @fileOverview Predicts potential health risks and alerts the user when intervention is recommended.
 *
 * - predictHealthRisksAndAlertUser - Predicts health risks and suggests interventions.
 * - PredictHealthRisksAndAlertUserInput - The input type for the predictHealthRisksAndAlertUser function.
 * - PredictHealthRisksAndAlertUserOutput - The return type for the predictHealthRisksAndAlertUser function.
 */

import {ai} from '@/ai/genkit';
import { PredictHealthRisksAndAlertUserInputSchema, PredictHealthRisksAndAlertUserOutputSchema, type PredictHealthRisksAndAlertUserInput, type PredictHealthRisksAndAlertUserOutput } from '@/lib/types';


export async function predictHealthRisksAndAlertUser(input: PredictHealthRisksAndAlertUserInput): Promise<PredictHealthRisksAndAlertUserOutput> {
  return predictHealthRisksAndAlertUserFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictHealthRisksAndAlertUserPrompt',
  input: {schema: PredictHealthRisksAndAlertUserInputSchema},
  output: {schema: PredictHealthRisksAndAlertUserOutputSchema},
  prompt: `You are an AI health assistant that can identify potential health risks for users and provide recommendations.

  Analyze the following user data to predict potential health risks such as Diabetes, Hypertension, Burnout, and Cardiovascular risk.
  Provide specific and actionable recommendations for each identified risk. Also give an overall assessment of the user health.

  User Data:
  - Mood: {{{mood}}}
  - Energy Level: {{{energyLevel}}}
  - Sleep Quality: {{{sleepQuality}}}
  - Focus Level: {{{focusLevel}}}
  - Workload Type: {{{workloadType}}}
  - Diet: {{{diet}}}
  - Stress: {{{stress}}}
  - Activity: {{{activity}}}
  - Historical Data: {{{historicalData}}}

  Respond with a JSON object containing:
  - riskIndicators: An array of risk objects, each with riskType, riskLevel, and recommendation. The riskType must be one of: Diabetes, Hypertension, Burnout, Cardiovascular. The riskLevel must be one of: Low, Moderate, High.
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
        "riskType": "Hypertension",
        "riskLevel": "Moderate",
        "recommendation": "Monitor blood pressure and reduce sodium intake."
      }
    ],
    "overallRiskAssessment": "The user is at a high risk of burnout and should take immediate action to reduce stress. There is a moderate risk for hypertension.",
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
