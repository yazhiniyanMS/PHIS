'use server';

/**
 * @fileOverview Refines a diet plan based on user feedback.
 *
 * - refineDietPlan - A function that handles the diet plan refinement process.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { GenerateDietPlanOutputSchema } from '@/lib/types';

export const RefineDietPlanInputSchema = z.object({
  originalPlan: GenerateDietPlanOutputSchema.describe('The original diet plan that was generated.'),
  feedback: z.string().describe('User feedback on the plan (e.g., "too much food", "disliked dinner", "thumbs_up", "thumbs_down").'),
});
export type RefineDietPlanInput = z.infer<typeof RefineDietPlanInputSchema>;


export async function refineDietPlan(input: RefineDietPlanInput): Promise<GenerateDietPlanOutput> {
  return refineDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineDietPlanPrompt',
  input: { schema: RefineDietPlanInputSchema },
  output: { schema: GenerateDietPlanOutputSchema },
  prompt: `You are an expert nutritionist. A user has provided feedback on a diet plan you created.

  Original Plan:
  {{{json originalPlan}}}

  User Feedback:
  "{{{feedback}}}"

  Your task is to regenerate the one-day diet plan, taking the user's feedback into account.
  - If the feedback is positive (e.g., "thumbs_up"), you can make minor positive adjustments or keep it similar.
  - If the feedback is negative (e.g., "thumbs_down", "too much food", "disliked dinner"), adjust the plan accordingly. For example, reduce portion sizes if they said "too much food", or change the dinner meal if they "disliked dinner".
  - Maintain the cultural relevance and other original parameters (weight goals, activity level, etc.) from the original plan's context, which is implied by its content.
  - Provide a meal plan for Breakfast, Lunch, and Dinner, plus snack suggestions.
  - For each meal and for the snacks, list the food items and the total calorie count.
  - Provide a daily summary of total calories, protein, carbs, and fat.
  - Include one new smart, actionable tip.
  - The output must be a valid JSON object adhering to the specified schema. Do not add any extra text or markdown.
  `,
});

const refineDietPlanFlow = ai.defineFlow(
  {
    name: 'refineDietPlanFlow',
    inputSchema: RefineDietPlanInputSchema,
    outputSchema: GenerateDietPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
