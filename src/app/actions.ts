'use server';

import { predictFutureEnergyLevels } from '@/ai/flows/predict-future-energy-levels';
import { predictHealthRisksAndAlertUser } from '@/ai/flows/predict-health-risks-and-alert-user';
import { mapMentalStressPatterns } from '@/ai/flows/map-mental-stress-patterns';
import { refineHealthPrediction, type RefineHealthPredictionInput } from '@/ai/flows/refine-health-prediction';
import { predictRecoveryNeeds } from '@/ai/flows/predict-recovery-needs';
import type { AssessmentData, PredictionOutput, PredictRecoveryNeedsOutput } from '@/lib/types';

export async function getHealthPrediction(
  data: AssessmentData
): Promise<(PredictionOutput & { recoveryNeeds: PredictRecoveryNeedsOutput }) | { error: string }> {
  try {
    const historicalData = 'User has a desk job and reports occasional stress.';
    const dailySelfAssessment = `Mood: ${data.mood}, Energy: ${data.energy}, Sleep: ${data.sleep}, Focus: ${data.focus}, Workload: ${data.workloadType}, Diet: ${data.diet}, Stress: ${data.stress}, Activity: ${data.activity}`;

    // Run core predictions in parallel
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
    
    // Run recovery prediction, which may depend on the results of the above
    const recoveryNeeds = await predictRecoveryNeeds({
        stressLevel: stressPatternPrediction.stressLevel,
        sleepQuality: data.sleep,
        activityLevel: data.activity,
        recentHealthRisks: healthRiskPrediction.riskIndicators,
    });

    return {
      energyPrediction,
      healthRiskPrediction,
      stressPatternPrediction,
      recoveryNeeds,
    };
  } catch (error) {
    console.error('Error getting health prediction:', error);
    return { error: 'Failed to generate health prediction. Please try again.' };
  }
}

export async function getRefinedHealthPrediction(
  data: RefineHealthPredictionInput
): Promise<(PredictionOutput & { recoveryNeeds: PredictRecoveryNeedsOutput }) | { error: string }> {
  try {
    const refinedPrediction = await refineHealthPrediction(data) as PredictionOutput;

    // Also refine recovery needs
     const recoveryNeeds = await predictRecoveryNeeds({
        stressLevel: refinedPrediction.stressPatternPrediction.stressLevel,
        sleepQuality: 'Okay', // This would ideally come from the original assessment data
        activityLevel: 'Moderate', // This would also ideally come from original data
        recentHealthRisks: refinedPrediction.healthRiskPrediction.riskIndicators,
    });

    return { ...refinedPrediction, recoveryNeeds };
  } catch (error) {
    console.error('Error refining health prediction:', error);
    return { error: 'Failed to refine prediction. Please try again.' };
  }
}
