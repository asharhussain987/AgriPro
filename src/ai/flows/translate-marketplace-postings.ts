'use server';
/**
 * @fileOverview A Genkit flow for translating marketplace postings from English to Urdu.
 *
 * - translateMarketplacePostings - A function that translates marketplace postings.
 * - TranslateMarketplacePostingsInput - The input type for the translateMarketplacePostings function.
 * - TranslateMarketplacePostingsOutput - The return type for the translateMarketplacePostings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateMarketplacePostingsInputSchema = z.object({
  text: z.string().describe('The English text to translate to Urdu.'),
});

export type TranslateMarketplacePostingsInput = z.infer<typeof TranslateMarketplacePostingsInputSchema>;

const TranslateMarketplacePostingsOutputSchema = z.object({
  translatedText: z.string().describe('The translated Urdu text.'),
});

export type TranslateMarketplacePostingsOutput = z.infer<typeof TranslateMarketplacePostingsOutputSchema>;

export async function translateMarketplacePostings(
  input: TranslateMarketplacePostingsInput
): Promise<TranslateMarketplacePostingsOutput> {
  return translateMarketplacePostingsFlow(input);
}

const translateMarketplacePostingsPrompt = ai.definePrompt({
  name: 'translateMarketplacePostingsPrompt',
  input: {schema: TranslateMarketplacePostingsInputSchema},
  output: {schema: TranslateMarketplacePostingsOutputSchema},
  prompt: `Translate the following English text to Urdu:

{{{text}}}`,
});

const translateMarketplacePostingsFlow = ai.defineFlow(
  {
    name: 'translateMarketplacePostingsFlow',
    inputSchema: TranslateMarketplacePostingsInputSchema,
    outputSchema: TranslateMarketplacePostingsOutputSchema,
  },
  async input => {
    const {output} = await translateMarketplacePostingsPrompt(input);
    return output!;
  }
);
