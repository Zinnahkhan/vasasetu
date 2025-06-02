
'use server';

/**
 * @fileOverview A Bengali to Malay translation AI agent.
 *
 * - translateBengaliToMalay - A function that handles the translation process.
 * - TranslateBengaliToMalayInput - The input type for the translateBengaliToMalay function.
 * - TranslateBengaliToMalayOutput - The return type for the translateBengaliToMalay function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Removed 'category' from the input schema as it's for general translation now.
const TranslateBengaliToMalayInputSchema = z.object({
  bengaliWord: z.string().describe('The Bengali text to translate.'),
});
export type TranslateBengaliToMalayInput = z.infer<typeof TranslateBengaliToMalayInputSchema>;

const TranslateBengaliToMalayOutputSchema = z.object({
  malayTranslation: z.string().describe('The Malay translation of the Bengali text.'),
});
export type TranslateBengaliToMalayOutput = z.infer<typeof TranslateBengaliToMalayOutputSchema>;

export async function translateBengaliToMalay(
  input: TranslateBengaliToMalayInput
): Promise<TranslateBengaliToMalayOutput> {
  return translateBengaliToMalayFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateBengaliToMalayPrompt',
  input: {schema: TranslateBengaliToMalayInputSchema},
  output: {schema: TranslateBengaliToMalayOutputSchema},
  // Updated prompt for general text/sentence translation
  prompt: `You are an expert translator specializing in translating Bengali text to Malay.
  Translate the given Bengali text into Malay. Return only the Malay translation.

  Bengali text: {{{bengaliWord}}}
  `,
});

const translateBengaliToMalayFlow = ai.defineFlow(
  {
    name: 'translateBengaliToMalayFlow',
    inputSchema: TranslateBengaliToMalayInputSchema,
    outputSchema: TranslateBengaliToMalayOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
