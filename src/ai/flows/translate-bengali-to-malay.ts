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

const TranslateBengaliToMalayInputSchema = z.object({
  bengaliWord: z.string().describe('The Bengali word to translate.'),
  category: z
    .string()
    .describe(
      'The category of the Bengali word. Possible values: ফল, ফুল, গাছ, পশু, পাখি, মাছ, খাবার, পানীয়, আসবাবপত্র, বৈদ্যুতিক সামগ্রী, যানবাহন, দেহের অঙ্গ, বস্ত্র / পোশাক, গৃহস্থালি সামগ্রী, রঙ, সংখ্যা, সম্পর্কবাচক শব্দ, অনুভূতি, স্থান / জায়গা, কাজ / পেশা, ক্রীড়া ও খেলাধুলা, শিক্ষার উপকরণ, প্রকৃতির উপাদান, ধর্মীয় শব্দ, সময় / ক্যালেন্ডার, শরীরবৃত্তীয় প্রক্রিয়া, সামাজিক শব্দ, গঠন বা আকৃতি, বাংলা ব্যাকরণ / ভাষাগত শব্দ, পেশাগত যন্ত্রপাতি ও সরঞ্জাম, মানব দেহ , অঙ্গ-প্রত্যঙ্গ'
    ),
});
export type TranslateBengaliToMalayInput = z.infer<typeof TranslateBengaliToMalayInputSchema>;

const TranslateBengaliToMalayOutputSchema = z.object({
  malayTranslation: z.string().describe('The Malay translation of the Bengali word.'),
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
  prompt: `You are an expert translator specializing in translating Bengali words to Malay.

  Please translate the given Bengali word into Malay, considering its category. Return only the Malay translation.

  Bengali word: {{{bengaliWord}}}
  Category: {{{category}}}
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
