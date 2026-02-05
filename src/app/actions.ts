'use server';

import { suggestFairTaskPrice, type SuggestFairTaskPriceOutput } from '@/ai/flows/suggest-fair-task-price';
import { z } from 'zod';

const PriceSuggestionSchema = z.object({
  taskDescription: z.string().min(10, "Please provide a more detailed description."),
  taskTitle: z.string().min(5, "Title is too short."),
  taskCategory: z.string(),
});

type PriceSuggestionState = (SuggestFairTaskPriceOutput & { error?: undefined }) | { error: string, suggestedPriceRange?: undefined, reasoning?: undefined, isTaskSafe?: undefined, safetyConcerns?: undefined };

export async function getPriceSuggestion(
  prevState: PriceSuggestionState,
  formData: FormData
): Promise<PriceSuggestionState> {
  const validatedFields = PriceSuggestionSchema.safeParse({
    taskDescription: formData.get('description'),
    taskTitle: formData.get('title'),
    taskCategory: formData.get('category'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.taskDescription?.[0] || 'Invalid input.',
    };
  }
  
  const { taskDescription, taskTitle, taskCategory } = validatedFields.data;

  try {
    const result = await suggestFairTaskPrice({
      taskTitle,
      taskDescription,
      taskCategory,
      location: 'Mumbai, India', // Default location for now
    });
    return result;
  } catch (error) {
    console.error("AI suggestion failed:", error);
    return { error: 'Failed to get an AI suggestion. Please try again.' };
  }
}
