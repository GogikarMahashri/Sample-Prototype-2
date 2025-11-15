'use server';

/**
 * @fileOverview This file contains the Genkit flow for analyzing patient symptoms and providing a potential condition interpretation.
 *
 * - symptomCheckerAnalysis - A function that takes a description of symptoms and returns an analysis of the potential condition.
 * - SymptomCheckerInput - The input type for the symptomCheckerAnalysis function.
 * - SymptomCheckerOutput - The return type for the symptomCheckerAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SymptomCheckerInputSchema = z.object({
  symptomsDescription: z.string().describe('A detailed description of the patient\'s symptoms.'),
  patientLanguage: z.string().describe('The preferred language of the patient.'),
});
export type SymptomCheckerInput = z.infer<typeof SymptomCheckerInputSchema>;

const SymptomCheckerOutputSchema = z.object({
  conditionAnalysis: z.string().describe('An analysis and interpretation of the potential health condition based on the described symptoms.'),
  disclaimer: z.string().describe('A disclaimer that this analysis is not a substitute for professional medical advice.'),
});
export type SymptomCheckerOutput = z.infer<typeof SymptomCheckerOutputSchema>;

export async function symptomCheckerAnalysis(input: SymptomCheckerInput): Promise<SymptomCheckerOutput> {
  return symptomCheckerFlow(input);
}

const symptomCheckerPrompt = ai.definePrompt({
  name: 'symptomCheckerPrompt',
  input: {schema: SymptomCheckerInputSchema},
  output: {schema: SymptomCheckerOutputSchema},
  prompt: `You are a medical assistant that helps the patient to understand their condition.

  Analyze the following symptoms description and provide a potential condition interpretation in the patient's preferred language. Always provide a disclaimer that this analysis is not a substitute for professional medical advice.

Symptoms Description: {{{symptomsDescription}}}
Patient Language: {{{patientLanguage}}}

Condition Analysis:`, // Intentionally left open for condition analysis.
});

const symptomCheckerFlow = ai.defineFlow(
  {
    name: 'symptomCheckerFlow',
    inputSchema: SymptomCheckerInputSchema,
    outputSchema: SymptomCheckerOutputSchema,
  },
  async input => {
    const {output} = await symptomCheckerPrompt(input);
    return {
      ...output!,
      disclaimer: 'This analysis is not a substitute for professional medical advice. Please consult a healthcare professional for accurate diagnosis and treatment.',
    };
  }
);
