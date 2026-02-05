'use server';

/**
 * @fileOverview This file defines a Genkit flow that warns task posters if their task description seems unsafe or unclear.
 *
 * - warnAboutUnsafeTasks -  A function that checks if a task description is unsafe or unclear.
 * - WarnAboutUnsafeTasksInput - The input type for the warnAboutUnsafeTasks function.
 * - WarnAboutUnsafeTasksOutput - The return type for the warnAboutUnsafeTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WarnAboutUnsafeTasksInputSchema = z.object({
  taskDescription: z
    .string()
    .describe('The description of the task to be performed.'),
});
export type WarnAboutUnsafeTasksInput = z.infer<typeof WarnAboutUnsafeTasksInputSchema>;

const WarnAboutUnsafeTasksOutputSchema = z.object({
  isSafe: z
    .boolean()
    .describe(
      'Whether the task description seems safe and clear (true) or unsafe/unclear (false).'
    ),
  warningMessage: z
    .string()
    .describe(
      'A message warning the user about the potential safety or clarity issues with the task description.'
    )
    .optional(),
});
export type WarnAboutUnsafeTasksOutput = z.infer<typeof WarnAboutUnsafeTasksOutputSchema>;

export async function warnAboutUnsafeTasks(
  input: WarnAboutUnsafeTasksInput
): Promise<WarnAboutUnsafeTasksOutput> {
  return warnAboutUnsafeTasksFlow(input);
}

const prompt = ai.definePrompt({
  name: 'warnAboutUnsafeTasksPrompt',
  input: {schema: WarnAboutUnsafeTasksInputSchema},
  output: {schema: WarnAboutUnsafeTasksOutputSchema},
  prompt: `You are an AI assistant designed to evaluate task descriptions for safety and clarity.  Your goal is to determine if a given task description seems potentially unsafe or unclear.

  Analyze the following task description:
  \"{{{taskDescription}}}\"

  Based on your analysis, determine if the task description is safe and clear. If it is, set isSafe to true and leave warningMessage blank.

  If the task description seems unsafe or unclear, set isSafe to false and provide a warningMessage explaining the potential issues.  Be specific about what aspects of the description raise concerns.

  Consider these factors when evaluating safety and clarity:
  - Potential for physical harm to the task doer or others
  - Vague or ambiguous instructions that could lead to misunderstandings
  - Requests that violate laws or ethical guidelines
  - Tasks that could be scams or exploitative
  - Tasks involving entering private residences to be wary of. 
  - Tasks that involve complex skills that may cause damage.

  Respond in JSON format.`,
});

const warnAboutUnsafeTasksFlow = ai.defineFlow(
  {
    name: 'warnAboutUnsafeTasksFlow',
    inputSchema: WarnAboutUnsafeTasksInputSchema,
    outputSchema: WarnAboutUnsafeTasksOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
