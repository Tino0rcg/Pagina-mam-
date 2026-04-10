'use server';
/**
 * @fileOverview A Genkit flow for generating catering menu suggestions.
 *
 * - menuConcierge - A function that handles the menu suggestion process.
 * - MenuConciergeInput - The input type for the menuConcierge function.
 * - MenuConciergeOutput - The return type for the menuConcierge function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MenuConciergeInputSchema = z.object({
  eventType: z.string().describe('The type of event (e.g., wedding, corporate lunch, birthday party).'),
  numberOfGuests: z.number().describe('The estimated number of guests.'),
  culinaryPreferences: z.string().describe('Specific culinary preferences or dietary restrictions (e.g., vegetarian, gluten-free, Mexican cuisine, light meal).'),
});
export type MenuConciergeInput = z.infer<typeof MenuConciergeInputSchema>;

const MenuConciergeOutputSchema = z.object({
  recommendationSummary: z.string().describe('A summary of the menu recommendation, highlighting key aspects and suitability.'),
  appetizers: z.array(z.string()).describe('Suggested appetizer dishes.'),
  mainCourses: z.array(z.string()).describe('Suggested main course dishes.'),
  desserts: z.array(z.string()).describe('Suggested dessert dishes.'),
  drinkPairings: z.array(z.string()).describe('Suggested drink pairings for the menu.'),
});
export type MenuConciergeOutput = z.infer<typeof MenuConciergeOutputSchema>;

export async function menuConcierge(input: MenuConciergeInput): Promise<MenuConciergeOutput> {
  return menuConciergeFlow(input);
}

const menuConciergePrompt = ai.definePrompt({
  name: 'menuConciergePrompt',
  input: { schema: MenuConciergeInputSchema },
  output: { schema: MenuConciergeOutputSchema },
  prompt: `You are an expert catering menu planner for 'Sabores Exquisitos', a high-end catering and cocktail service company.
Your task is to provide creative, elegant, and suitable menu suggestions based on the client's event details and culinary preferences.

Consider the following details:
Event Type: {{{eventType}}}
Number of Guests: {{{numberOfGuests}}}
Culinary Preferences/Restrictions: {{{culinaryPreferences}}}

Generate a comprehensive menu suggestion, including appetizers, main courses, desserts, and drink pairings.
Provide a brief and appealing summary of your recommendation at the beginning.
Ensure the suggestions are high-quality, appealing, and perfectly fit the description, considering a sophisticated palate.

Format your entire response as a JSON object matching the provided output schema. Ensure all fields in the schema are populated.`,
});

const menuConciergeFlow = ai.defineFlow(
  {
    name: 'menuConciergeFlow',
    inputSchema: MenuConciergeInputSchema,
    outputSchema: MenuConciergeOutputSchema,
  },
  async (input) => {
    const { output } = await menuConciergePrompt(input);
    return output!;
  }
);
