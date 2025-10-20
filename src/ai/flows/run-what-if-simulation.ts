'use server';

/**
 * @fileOverview Runs a "what-if" simulation on the user's digital twin.
 *
 * - runWhatIfSimulation - A function that simulates the impact of a future scenario.
 */

import {ai} from '@/ai/genkit';
import { RunWhatIfSimulationInputSchema, RunWhatIfSimulationOutputSchema, type RunWhatIfSimulationInput, type RunWhatIfSimulationOutput } from '@/lib/types';


export async function runWhatIfSimulation(
  input: RunWhatIfSimulationInput
): Promise<RunWhatIfSimulationOutput> {
  return runWhatIfSimulationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'runWhatIfSimulationPrompt',
  input: {schema: RunWhatIfSimulationInputSchema},
  output: {schema: RunWhatIfSimulationOutputSchema},
  prompt: `You are the core intelligence of a predictive digital twin. Your task is to run a "what-if" simulation.

  Current Twin State (based on last assessment):
  - Energy Prediction: {{json currentState.energyPrediction}}
  - Health Risks: {{json currentState.healthRiskPrediction}}
  - Stress Patterns: {{json currentState.stressPatternPrediction}}

  Scenario to Simulate:
  "{{{scenario}}}"

  Timeframe:
  Predict the state for the next {{{timeframe}}} hours.

  Your task is to analyze the likely impact of the scenario on the user's future state.
  - A negative scenario (e.g., "skip sleep", "eat junk food") will likely decrease energy, increase stress, and potentially elevate health risks.
  - A positive scenario (e.g., "go for a 30-minute run", "meditate for 10 minutes") will likely have the opposite effect.

  Generate a new, predicted state for the twin after {{{timeframe}}} hours. The output should be a complete prediction object, including:
  1.  A summary of the most likely outcomes.
  2.  A new energy level forecast (an array of numbers for the timeframe).
  3.  A new health risk assessment.
  4.  A new stress pattern analysis.

  The output must be a valid JSON object adhering to the schema. Do not add any extra text or markdown.
  `,
});

const runWhatIfSimulationFlow = ai.defineFlow(
  {
    name: 'runWhatIfSimulationFlow',
    inputSchema: RunWhatIfSimulationInputSchema,
    outputSchema: RunWhatIfSimulationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
