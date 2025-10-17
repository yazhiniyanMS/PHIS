import { z } from 'zod';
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
