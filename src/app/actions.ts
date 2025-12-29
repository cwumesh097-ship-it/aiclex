'use server';

import { z } from 'zod';
import { automatePartnerQualification, AutomatePartnerQualificationOutput, AutomatePartnerQualificationInput } from '@/ai/flows/automate-partner-qualification';

const formSchema = z.object({
  fullName: z.string(),
  emailAddress: z.string().email(),
  phoneNumber: z.string(),
  cityAndCountry: z.string(),
  currentRole: z.enum(['Agency', 'Freelancer', 'Consultant', 'Sales Professional']),
  worksWithClients: z.enum(['Yes', 'No']),
  partnershipPreference: z.enum(['Referral', 'Sales', 'Both']),
});

export async function submitApplication(
  values: z.infer<typeof formSchema>
): Promise<{ data: AutomatePartnerQualificationOutput | null; error: string | null }> {
  try {
    const validatedData: AutomatePartnerQualificationInput = formSchema.parse(values);
    const result = await automatePartnerQualification(validatedData);
    return { data: result, error: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { data: null, error: "Validation failed: " + error.errors.map(e => e.message).join(', ') };
    }
    console.error("Error in submitApplication:", error);
    return { data: null, error: "An unexpected error occurred during qualification." };
  }
}
