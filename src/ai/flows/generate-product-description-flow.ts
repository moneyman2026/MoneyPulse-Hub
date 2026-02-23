'use server';
/**
 * @fileOverview A Genkit flow for generating compelling and unique product descriptions.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  specifications: z
    .string()
    .describe(
      'Key technical specifications and features of the product, separated by commas or newlines.'
    ),
  keywords: z
    .string()
    .optional()
    .describe(
      'A comma-separated list of keywords to incorporate into the description for SEO and emphasis.'
    ),
  existingDescription: z
    .string()
    .optional()
    .describe('An optional existing product description to be enriched or complemented.'),
});
export type GenerateProductDescriptionInput = z.infer<
  typeof GenerateProductDescriptionInputSchema
>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated, compelling product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<
  typeof GenerateProductDescriptionOutputSchema
>;

export async function generateProductDescription(
  input: GenerateProductDescriptionInput
): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: {schema: GenerateProductDescriptionInputSchema},
  output: {schema: GenerateProductDescriptionOutputSchema},
  prompt: `You are an expert marketing copywriter for a premium e-commerce store, specializing in electronics, gadgets, and accessories. Your task is to craft compelling, unique, and professional product descriptions that focus on customer benefits and drive conversion.

Maintain an impersonal and professional tone, similar to high-end product listings like NextMerce or Feastables. Avoid any personal pronouns or references to yourself.

Product Name: {{{productName}}}
Specifications: {{{specifications}}}

{{#if keywords}}Keywords to incorporate: {{{keywords}}}{{/if}}

{{#if existingDescription}}Existing Description (complement or improve upon this): {{{existingDescription}}}{{/if}}

Generate a detailed product description that:
1. Highlights the main features and translates them into clear customer benefits.
2. Uses an engaging, persuasive language.
3. Incorporates the provided keywords naturally.
4. Is suitable for a premium product listing.
5. If an existing description is provided, ensure your new description complements it or significantly improves upon it.

Your output should be solely the product description.`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
