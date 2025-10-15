'use server';

import { predictFutureEnergyLevels } from '@/ai/flows/predict-future-energy-levels';
import { predictHealthRisksAndAlertUser } from '@/ai/flows/predict-health-risks-and-alert-user';
import { mapMentalStressPatterns } from '@/ai/flows/map-mental-stress-patterns';
import type { AssessmentData, PredictionOutput } from '@/lib/types';

export async function getHealthPrediction(
  data: AssessmentData
): Promise<PredictionOutput | { error: string }> {
  try {
    const historicalData = 'User has a desk job and reports occasional stress.';
    const dailySelfAssessment = `Mood: ${data.mood}, Energy: ${data.energy}, Sleep: ${data.sleep}, Focus: ${data.focus}, Workload: ${data.workloadType}`;

    const [energyPrediction, healthRiskPrediction, stressPatternPrediction] = await Promise.all([
      predictFutureEnergyLevels({
        historicalData: historicalData,
        dailySelfAssessment: dailySelfAssessment,
      }),
      predictHealthRisksAndAlertUser({
        mood: data.mood,
        energyLevel: data.energy,
        sleepQuality: data.sleep,
        focusLevel: data.focus,
        workloadType: data.workloadType,
        historicalData: historicalData,
      }),
      mapMentalStressPatterns({
        mood: data.mood,
        energy: data.energy,
        sleep: data.sleep,
        focus: String(data.focus),
        workloadType: data.workloadType,
      }),
    ]);
    
    return {
      energyPrediction,
      healthRiskPrediction,
      stressPatternPrediction,
    };
  } catch (error) {
    console.error('Error getting health prediction:', error);
    return { error: 'Failed to generate health prediction. Please try again.' };
  }
}
