'use server';

/**
 * @fileOverview Suggests missing translations for a given category using AI.
 *
 * - suggestMissingTranslations - A function that suggests missing translations.
 * - SuggestMissingTranslationsInput - The input type for the suggestMissingTranslations function.
 * - SuggestMissingTranslationsOutput - The return type for the suggestMissingTranslations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMissingTranslationsInputSchema = z.object({
  category: z.string().describe('The category to suggest translations for.'),
  existingWordsBengali: z.array(z.string()).describe('The existing Bengali words in the category.'),
  existingWordsMalay: z.array(z.string()).describe('The existing Malay translations in the category.'),
  numberOfSuggestions: z.number().default(10).describe('The number of missing translations to suggest.'),
});
export type SuggestMissingTranslationsInput = z.infer<typeof SuggestMissingTranslationsInputSchema>;

const SuggestMissingTranslationsOutputSchema = z.object({
  suggestedTranslations: z.array(
    z.object({
      bengali: z.string().describe('The suggested Bengali word.'),
      malay: z.string().describe('The suggested Malay translation.'),
    })
  ).describe('The suggested missing translations.'),
});
export type SuggestMissingTranslationsOutput = z.infer<typeof SuggestMissingTranslationsOutputSchema>;

export async function suggestMissingTranslations(input: SuggestMissingTranslationsInput): Promise<SuggestMissingTranslationsOutput> {
  return suggestMissingTranslationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMissingTranslationsPrompt',
  input: {
    schema: SuggestMissingTranslationsInputSchema,
  },
  output: {
    schema: SuggestMissingTranslationsOutputSchema,
  },
  prompt: `You are an expert translator specializing in Bengali to Malay translations.

  The user will provide a category, a list of existing Bengali words and their Malay translations, and the number of missing translations to suggest.
  You should suggest new unique Bengali words with their Malay translations that would fit well within the given category.

  Category: {{{category}}}
  Existing Bengali Words: {{#each existingWordsBengali}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Existing Malay Translations: {{#each existingWordsMalay}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

  Suggest {{numberOfSuggestions}} missing translations in JSON format:
  {
    "suggestedTranslations": [
      {
        "bengali": "<Bengali word>",
        "malay": "<Malay translation>"
      }
      // ... (repeat {{numberOfSuggestions}} times)
    ]
  }`,
});

const suggestMissingTranslationsFlow = ai.defineFlow(
  {
    name: 'suggestMissingTranslationsFlow',
    inputSchema: SuggestMissingTranslationsInputSchema,
    outputSchema: SuggestMissingTranslationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
