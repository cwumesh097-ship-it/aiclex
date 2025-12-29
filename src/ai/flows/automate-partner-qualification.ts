'use server';

/**
 * @fileOverview Automatically qualifies partner applications based on experience and role.
 *
 * - automatePartnerQualification - A function that handles the partner application qualification process.
 * - AutomatePartnerQualificationInput - The input type for the automatePartnerQualification function.
 * - AutomatePartnerQualificationOutput - The return type for the automatePartnerQualification function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomatePartnerQualificationInputSchema = z.object({
  fullName: z.string().describe('Full name of the applicant.'),
  emailAddress: z.string().email().describe('Email address of the applicant.'),
  phoneNumber: z.string().describe('Phone or WhatsApp number of the applicant.'),
  cityAndCountry: z.string().describe('City and country of the applicant.'),
  currentRole: z.enum([
    'Agency',
    'Freelancer',
    'Consultant',
    'Sales Professional',
  ]).describe('Current role of the applicant.'),
  worksWithClients: z.enum(['Yes', 'No']).describe('Whether the applicant already works with business clients.'),
  partnershipPreference: z.enum(['Referral', 'Sales', 'Both']).describe('The applicant’s preferred partnership type.'),
});
export type AutomatePartnerQualificationInput = z.infer<typeof AutomatePartnerQualificationInputSchema>;

const AutomatePartnerQualificationOutputSchema = z.object({
  qualified: z.boolean().describe('Whether the applicant is qualified for the partnership program.'),
  reason: z.string().describe('The reason for the qualification decision.'),
});
export type AutomatePartnerQualificationOutput = z.infer<typeof AutomatePartnerQualificationOutputSchema>;

export async function automatePartnerQualification(input: AutomatePartnerQualificationInput): Promise<AutomatePartnerQualificationOutput> {
  return automatePartnerQualificationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automatePartnerQualificationPrompt',
  input: {schema: AutomatePartnerQualificationInputSchema},
  output: {schema: AutomatePartnerQualificationOutputSchema},
  prompt: `You are an expert partnership qualification specialist at Aiclex Technologies.

  Based on the following applicant information, determine if they are a good fit for the channel partnership program.

  Consider factors like their current role, whether they already work with business clients, and their preferred partnership type.

  Applicant Information:
  Full Name: {{{fullName}}}
  Email Address: {{{emailAddress}}}
  Phone Number: {{{phoneNumber}}}
  City & Country: {{{cityAndCountry}}}
  Current Role: {{{currentRole}}}
  Works With Business Clients: {{{worksWithClients}}}
  Partnership Preference: {{{partnershipPreference}}}

  Instructions:
  1. If the applicant does not work with business clients, they are generally not a good fit.  Set qualified to false.
  2. If the applicant has a relevant current role (Agency, Freelancer, Consultant, Sales Professional) this is a positive sign.
  3. If the applicant selects "Both" for partnership preference, this is a slight positive signal.
  4. Provide a brief reason for your qualification decision.

  Output:
  Based on the above analysis, output a JSON object conforming to the following schema:
  ${JSON.stringify(AutomatePartnerQualificationOutputSchema.description)}
  `,
});

const automatePartnerQualificationFlow = ai.defineFlow(
  {
    name: 'automatePartnerQualificationFlow',
    inputSchema: AutomatePartnerQualificationInputSchema,
    outputSchema: AutomatePartnerQualificationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
