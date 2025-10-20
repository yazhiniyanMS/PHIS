import { z } from 'zod';
import type { assessmentSchema } from '@/components/dashboard/assessment-form';

export type AssessmentData = z.infer<typeof assessmentSchema>;

export const PredictFutureEnergyLevelsInputSchema = z.object({
  historicalData: z.string().describe('Historical data of the user, including mood, sleep, focus and workload.'),
  dailySelfAssessment: z
    .string()
    .describe(
      'Daily self-assessment of the user, including mood, energy, sleep, focus, and workload type.'
    ),
});
export type PredictFutureEnergyLevelsInput = z.infer<typeof PredictFutureEnergyLevelsInputSchema>;

export const PredictFutureEnergyLevelsOutputSchema = z.object({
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

export const PredictHealthRisksAndAlertUserInputSchema = z.object({
  mood: z.string().describe('User mood (color-coded emojis).'),
  energyLevel: z.string().describe('Energy levels (battery icon levels).'),
  sleepQuality: z.string().describe('Sleep quality (Good/Okay/Poor).'),
  focusLevel: z.number().describe('Focus level (radar bar, 0-100).'),
  workloadType: z.string().describe('Type of workload (e.g., Study, Work, Rest).'),
  diet: z.string().describe('User reported diet type.'),
  stress: z.string().describe('User reported stress level.'),
  activity: z.string().describe('User reported physical activity level.'),
  historicalData: z.string().describe('Historical self-assessment data.'),
});
export type PredictHealthRisksAndAlertUserInput = z.infer<typeof PredictHealthRisksAndAlertUserInputSchema>;

const RiskIndicatorSchema = z.object({
    riskType: z.string().describe('Type of risk (Diabetes, Hypertension, Burnout, Cardiovascular, Fatigue).'),
    riskLevel: z.string().describe('Level of risk (Low, Moderate, High).'),
    recommendation: z.string().describe('Recommended intervention.'),
});

export const PredictHealthRisksAndAlertUserOutputSchema = z.object({
  riskIndicators: z.array(RiskIndicatorSchema).describe('List of predicted risk indicators and recommendations.'),
  overallRiskAssessment: z.string().describe('An overall summary of the user health risks.'),
  confidenceScore: z.number().describe('AI confidence score (0-1).'),
});
export type PredictHealthRisksAndAlertUserOutput = z.infer<typeof PredictHealthRisksAndAlertUserOutputSchema>;


export const MapMentalStressPatternsInputSchema = z.object({
  mood: z.string().describe('User reported mood (color-coded emojis).'),
  energy: z.string().describe('User reported energy levels (battery icon levels).'),
  sleep: z.string().describe('User reported sleep quality (Good/Okay/Poor).'),
  focus: z.string().describe('User reported focus levels (radar bar).'),
  workloadType: z.string().describe('User reported workload type (Dropdown).'),
  diet: z.string().describe('User reported diet type.'),
  stress: z.string().describe('User reported stress level.'),
  activity: z.string().describe('User reported physical activity level.'),
});
export type MapMentalStressPatternsInput = z.infer<typeof MapMentalStressPatternsInputSchema>;

export const MapMentalStressPatternsOutputSchema = z.object({
  stressLevel: z.string().describe('Overall stress level (Low, Medium, High).'),
  stressFactors: z
    .array(z.string())
    .describe('Key factors contributing to stress (e.g., Sleep, Workload).'),
  recommendations:
    z.array(z.string()).describe('Recommendations to reduce stress (e.g. Take a break).'),
});
export type MapMentalStressPatternsOutput = z.infer<typeof MapMentalStressPatternsOutputSchema>;


export type PredictionOutput = {
  energyPrediction: PredictFutureEnergyLevelsOutput;
  healthRiskPrediction: PredictHealthRisksAndAlertUserOutput;
  stressPatternPrediction: MapMentalStressPatternsOutput;
};

export const GenerateDietPlanInputSchema = z.object({
  name: z.string().describe('User name.'),
  age: z.number().describe('User age.'),
  gender: z.enum(['Male', 'Female', 'Other']).describe('User gender.'),
  currentWeight: z.number().describe('User current weight in kg.'),
  targetWeight: z.number().describe('User target weight in kg.'),
  dietaryType: z.enum(['Vegan', 'Vegetarian', 'Non-Vegetarian']).describe('User dietary preference.'),
  activityLevel: z.enum(['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active']).describe('User activity level.'),
  region: z.string().describe('User region (e.g., city, state) for culturally adaptive food suggestions.'),
  preferences: z.string().optional().describe('Optional user food preferences or dislikes.'),
  allergies: z.string().optional().describe('Optional user food allergies.'),
  budgetMode: z.boolean().optional().describe('Optional: Whether to suggest budget-friendly meals.'),
});
export type GenerateDietPlanInput = z.infer<typeof GenerateDietPlanInputSchema>;

export const GenerateDietPlanOutputSchema = z.object({
  dailySummary: z.object({
    calories: z.number().describe('Total daily calorie intake.'),
    protein: z.number().describe('Total daily protein in grams.'),
    carbs: z.number().describe('Total daily carbohydrates in grams.'),
    fat: z.number().describe('Total daily fat in grams.'),
  }),
  meals: z.array(
    z.object({
      mealType: z.enum(['Breakfast', 'Lunch', 'Dinner']),
      foodItems: z.array(z.string()).describe('List of food items for the meal.'),
      calories: z.number().describe('Calorie count for the meal.'),
    })
  ),
  snacks: z.object({
      items: z.array(z.string()).describe('List of snack suggestions.'),
      calories: z.number().describe('Total calorie count for snacks.'),
  }),
  tip: z.string().describe('An actionable tip for the user.'),
});
export type GenerateDietPlanOutput = z.infer<typeof GenerateDietPlanOutputSchema>;

export const RefineDietPlanInputSchema = z.object({
  originalPlan: GenerateDietPlanOutputSchema.describe('The original diet plan that was generated.'),
  feedback: z.string().describe('User feedback on the plan (e.g., "too much food", "disliked dinner", "thumbs_up", "thumbs_down").'),
});
export type RefineDietPlanInput = z.infer<typeof RefineDietPlanInputSchema>;

export const PredictRecoveryNeedsInputSchema = z.object({
    stressLevel: z.string().describe('The user\'s current stress level (e.g., Low, Moderate, High).'),
    sleepQuality: z.string().describe('The user\'s reported sleep quality for the previous night (e.g., Good, Okay, Poor).'),
    activityLevel: z.string().describe('The user\'s physical activity level for the day (e.g., Sedentary, Light, Moderate, Vigorous).'),
    recentHealthRisks: z.array(RiskIndicatorSchema).describe('A list of recently identified health risks.'),
});
export type PredictRecoveryNeedsInput = z.infer<typeof PredictRecoveryNeedsInputSchema>;

export const PredictRecoveryNeedsOutputSchema = z.object({
    recoveryScore: z.number().min(0).max(100).describe('A score from 0-100 indicating the user\'s current recovery status. 100 is fully recovered.'),
    recoveryNeedHours: z.number().min(0).describe('The estimated hours of rest or low-intensity activity needed in the next 48 hours.'),
    insight: z.string().describe('A primary, actionable insight for the user regarding their recovery.'),
});
export type PredictRecoveryNeedsOutput = z.infer<typeof PredictRecoveryNeedsOutputSchema>;

export const RunWhatIfSimulationInputSchema = z.object({
  scenario: z.string().describe('A natural language description of the scenario to simulate (e.g., "get only 4 hours of sleep tonight").'),
  timeframe: z.number().describe('The number of hours into the future to predict (e.g., 24, 48).'),
  currentState: z.custom<PredictionOutput>().describe('The most recent prediction object for the user, to be used as a baseline.'),
});
export type RunWhatIfSimulationInput = z.infer<typeof RunWhatIfSimulationInputSchema>;

export const RunWhatIfSimulationOutputSchema = z.object({
  outcomeSummary: z.string().describe('A natural language summary of the most likely outcomes of the simulation.'),
  predictedState: z.object({
    energyPrediction: PredictFutureEnergyLevelsOutputSchema,
    healthRiskPrediction: PredictHealthRisksAndAlertUserOutputSchema,
    stressPatternPrediction: MapMentalStressPatternsOutputSchema,
  }).describe('The full predicted state of the twin after the simulation timeframe.'),
});
export type RunWhatIfSimulationOutput = z.infer<typeof RunWhatIfSimulationOutputSchema>;

export type FullPredictionOutput = PredictionOutput & {
  recoveryNeeds: PredictRecoveryNeedsOutput;
};
