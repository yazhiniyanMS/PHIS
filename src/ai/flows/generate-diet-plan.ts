'use server';

/**
 * @fileOverview Provides hyper-personalized, culturally adaptive diet plans.
 *
 * - generateDietPlan - A function that handles the diet plan generation process.
 * - GenerateDietPlanInput - The input type for the generateDietPlan function.
 * - GenerateDietPlanOutput - The return type for the generateDietPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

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


export async function generateDietPlan(input: GenerateDietPlanInput): Promise<GenerateDietPlanOutput> {
  return generateDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDietPlanPrompt',
  input: { schema: GenerateDietPlanInputSchema },
  output: { schema: GenerateDietPlanOutputSchema },
  prompt: `You are an expert nutritionist. A user named {{{name}}} needs a personalized diet plan.

  User Details:
  - Age: {{{age}}}
  - Gender: {{{gender}}}
  - Current Weight: {{{currentWeight}}} kg
  - Target Weight: {{{targetWeight}}} kg
  - Dietary Type: {{{dietaryType}}}
  - Activity Level: {{{activityLevel}}}
  - Region: {{{region}}}
  - Preferences: {{{preferences}}}

  Your task is to create a one-day diet plan that is culturally relevant to the user's region.
  - DO NOT suggest generic Western foods like quinoa, kale, or avocado unless specifically requested.
  - Prioritize locally available and common foods from the user's region. For example, for "Tamil Nadu, India", suggest Idli, Sambar, Dosa, etc. For "Punjab, India", suggest Roti, Paneer, Dal Makhani.
  - The plan should help the user move towards their target weight.
  - Provide a meal plan for Breakfast, Lunch, and Dinner, plus snack suggestions.
  - For each meal and for the snacks, list the food items and the total calorie count.
  - Provide a daily summary of total calories, protein, carbs, and fat.
  - Include one smart, actionable tip.
  - The output must be a valid JSON object adhering to the specified schema. Do not add any extra text or markdown.
  `,
});

const generateDietPlanFlow = ai.defineFlow(
  {
    name: 'generateDietPlanFlow',
    inputSchema: GenerateDietPlanInputSchema,
    outputSchema: GenerateDietPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
