'use server';

import { predictFutureEnergyLevels } from '@/ai/flows/predict-future-energy-levels';
import { predictHealthRisksAndAlertUser } from '@/ai/flows/predict-health-risks-and-alert-user';
import { mapMentalStressPatterns } from '@/ai/flows/map-mental-stress-patterns';
import { refineHealthPrediction, type RefineHealthPredictionInput } from '@/ai/flows/refine-health-prediction';
import type { AssessmentData, PredictionOutput } from '@/lib/types';

export async function getHealthPrediction(
  data: AssessmentData
): Promise<PredictionOutput | { error: string }> {
  try {
    const historicalData = 'User has a desk job and reports occasional stress.';
    const dailySelfAssessment = `Mood: ${data.mood}, Energy: ${data.energy}, Sleep: ${data.sleep}, Focus: ${data.focus}, Workload: ${data.workloadType}, Diet: ${data.diet}, Stress: ${data.stress}, Activity: ${data.activity}`;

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
        diet: data.diet,
        stress: data.stress,
        activity: data.activity,
        historicalData: historicalData,
      }),
      mapMentalStressPatterns({
        mood: data.mood,
        energy: data.energy,
        sleep: data.sleep,
        focus: String(data.focus),
        workloadType: data.workloadType,
        diet: data.diet,
        stress: data.stress,
        activity: data.activity,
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

export async function getRefinedHealthPrediction(
  data: RefineHealthPredictionInput
): Promise<PredictionOutput | { error: string }> {
  try {
    const refinedPrediction = await refineHealthPrediction(data);
    return refinedPrediction;
  } catch (error) {
    console.error('Error refining health prediction:', error);
    return { error: 'Failed to refine prediction. Please try again.' };
  }
}
