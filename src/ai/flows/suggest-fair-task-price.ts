'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting a fair price range for a task.
 *
 * The flow takes task details as input and uses an AI model to suggest a price range.
 * It exports the suggestFairTaskPrice function, the SuggestFairTaskPriceInput type, and the SuggestFairTaskPriceOutput type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFairTaskPriceInputSchema = z.object({
  taskTitle: z.string().describe('The title of the task.'),
  taskDescription: z.string().describe('A detailed description of the task.'),
  taskCategory: z.string().describe('The category of the task (e.g., delivery, handyman).'),
  location: z.string().describe('The location where the task needs to be performed.'),
  historicalTaskData: z.string().optional().describe('JSON string containing historical task data including prices for similar tasks, if available.'),
});
export type SuggestFairTaskPriceInput = z.infer<typeof SuggestFairTaskPriceInputSchema>;

const SuggestFairTaskPriceOutputSchema = z.object({
  suggestedPriceRange: z.string().describe('A suggested price range for the task (e.g., "₹100-₹200").'),
  reasoning: z.string().describe('The AI model reasoning for the suggested price range.'),
  isTaskSafe: z.boolean().describe('A flag indicating whether the task is considered safe.'),
  safetyConcerns: z.string().optional().describe('If the task is not safe, a description of the safety concerns.'),
});
export type SuggestFairTaskPriceOutput = z.infer<typeof SuggestFairTaskPriceOutputSchema>;

export async function suggestFairTaskPrice(input: SuggestFairTaskPriceInput): Promise<SuggestFairTaskPriceOutput> {
  return suggestFairTaskPriceFlow(input);
}

const suggestFairTaskPricePrompt = ai.definePrompt({
  name: 'suggestFairTaskPricePrompt',
  input: {schema: SuggestFairTaskPriceInputSchema},
  output: {schema: SuggestFairTaskPriceOutputSchema},
  prompt: `You are an AI assistant that suggests a fair price range for micro-tasks in India. Consider the task details, category, location, and any historical task data to provide a reasonable price range in Indian Rupees (₹).

Task Title: {{{taskTitle}}}
Task Description: {{{taskDescription}}}
Task Category: {{{taskCategory}}}
Location: {{{location}}}
Historical Task Data (if available): {{{historicalTaskData}}}

Based on this information, suggest a fair price range for the task, provide your reasoning, and indicate if there might be any safety concerns with the task. Respond using JSON format.

Also, analyze the task description to determine if the task seems unsafe or unclear. Set the isTaskSafe field to true if the task appears safe and clear, otherwise set it to false and explain the safety concerns in the safetyConcerns field.

Make sure the suggested price range is appropriate for the Indian market and the type of micro-task being described.`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const suggestFairTaskPriceFlow = ai.defineFlow(
  {
    name: 'suggestFairTaskPriceFlow',
    inputSchema: SuggestFairTaskPriceInputSchema,
    outputSchema: SuggestFairTaskPriceOutputSchema,
  },
  async input => {
    const {output} = await suggestFairTaskPricePrompt(input);
    return output!;
  }
);
