'use server';

import { generateDietPlan, type GenerateDietPlanInput, type GenerateDietPlanOutput } from '@/ai/flows/generate-diet-plan';

export async function getDietPlan(
  data: GenerateDietPlanInput
): Promise<GenerateDietPlanOutput | { error: string }> {
  try {
    const dietPlan = await generateDietPlan(data);
    return dietPlan;
  } catch (error) {
    console.error('Error getting diet plan:', error);
    return { error: 'Failed to generate diet plan. Please try again.' };
  }
}
