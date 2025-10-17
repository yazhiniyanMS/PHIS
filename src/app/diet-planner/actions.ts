'use server';

import { generateDietPlan } from '@/ai/flows/generate-diet-plan';
import { refineDietPlan } from '@/ai/flows/refine-diet-plan';
import type { GenerateDietPlanInput, GenerateDietPlanOutput, RefineDietPlanInput } from '@/lib/types';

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

export async function getRefinedDietPlan(
  data: RefineDietPlanInput
): Promise<GenerateDietPlanOutput | { error: string }> {
  try {
    const refinedDietPlan = await refineDietPlan(data);
    return refinedDietPlan;
  } catch (error) {
    console.error('Error refining diet plan:', error);
    return { error: 'Failed to refine diet plan. Please try again.' };
  }
}
