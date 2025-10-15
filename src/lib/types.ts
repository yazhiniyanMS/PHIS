import type { z } from 'zod';
import type { assessmentSchema } from '@/components/dashboard/assessment-form';
import type { PredictFutureEnergyLevelsOutput } from '@/ai/flows/predict-future-energy-levels';
import type { PredictHealthRisksAndAlertUserOutput } from '@/ai/flows/predict-health-risks-and-alert-user';
import type { MapMentalStressPatternsOutput } from '@/ai/flows/map-mental-stress-patterns';

export type AssessmentData = z.infer<typeof assessmentSchema>;

export type PredictionOutput = {
  energyPrediction: PredictFutureEnergyLevelsOutput;
  healthRiskPrediction: PredictHealthRisksAndAlertUserOutput;
  stressPatternPrediction: MapMentalStressPatternsOutput;
};
