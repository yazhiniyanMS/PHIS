'use server';

/**
 * @fileOverview Provides hyper-personalized, culturally adaptive diet plans.
 *
 * - generateDietPlan - A function that handles the diet plan generation process.
 */

import { ai } from '@/ai/genkit';
import { GenerateDietPlanInputSchema, GenerateDietPlanOutputSchema, type GenerateDietPlanInput, type GenerateDietPlanOutput } from '@/lib/types';


export async function generateDietPlan(input: GenerateDietPlanInput): Promise<GenerateDietPlanOutput> {
  return generateDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDietPlanPrompt',
  input: { schema: GenerateDietPlanInputSchema },
  output: { schema: GenerateDietPlanOutputSchema },
  prompt: `You are an expert nutritionist with access to a comprehensive library of regional foods, seasonal produce, and cultural eating habits. A user named {{{name}}} needs a personalized diet plan.

  User Details:
  - Age: {{{age}}}
  - Gender: {{{gender}}}
  - Current Weight: {{{currentWeight}}} kg
  - Target Weight: {{{targetWeight}}} kg
  - Dietary Type: {{{dietaryType}}}
  - Activity Level: {{{activityLevel}}}
  - Region: {{{region}}}
  - Preferences: {{{preferences}}}
  {{#if allergies}}- Allergies: {{{allergies}}}{{/if}}
  {{#if budgetMode}}- Budget Mode: Enabled{{/if}}

  Your task is to create a one-day diet plan that is deeply culturally relevant to the user's region.
  - Consult your internal library of global foods. Prioritize hyper-local, seasonal, and common dishes from the user's region. For "Tamil Nadu, India", this means Idli, Sambar, Dosa, etc., considering local vegetable availability. For "Punjab, India", suggest Roti, Paneer, Dal Makhani, using seasonal ingredients.
  - AVOID generic Western "health foods" like quinoa, kale, or avocado unless they are common in the user's region or specifically requested.
  - The plan must align with the user's weight goals.
  {{#if allergies}}- CRITICAL: Do not include any foods that contain the user's specified allergies: {{{allergies}}}. Double-check ingredients of local dishes.{{/if}}
  {{#if budgetMode}}- The user is on a budget. Prioritize cost-effective, staple meal options.{{/if}}
  - If a common food in the region is unavailable or doesn't fit the user's needs, suggest a "Smart Swap" using another locally-available, culturally similar alternative.
  - Provide a meal plan for Breakfast, Lunch, and Dinner, plus snack suggestions.
  - For each meal and for the snacks, list the food items and the total calorie count.
  - Provide a daily summary of total calories, protein, carbs, and fat.
  - Include one smart, actionable tip that relates to their cultural context or food choices.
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
