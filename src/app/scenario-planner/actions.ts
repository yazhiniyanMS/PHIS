'use server';

import { runWhatIfSimulation } from '@/ai/flows/run-what-if-simulation';
import type { RunWhatIfSimulationInput, RunWhatIfSimulationOutput } from '@/lib/types';

export async function getWhatIfSimulation(
  data: RunWhatIfSimulationInput
): Promise<RunWhatIfSimulationOutput | { error: string }> {
  try {
    const result = await runWhatIfSimulation(data);
    return result;
  } catch (error) {
    console.error('Error getting what-if simulation:', error);
    return { error: 'Failed to run simulation. Please try again.' };
  }
}
