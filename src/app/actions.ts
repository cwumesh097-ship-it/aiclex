'use server';

import { z } from 'zod';
import { automatePartnerQualification, AutomatePartnerQualificationOutput } from '@/ai/flows/automate-partner-qualification';
import { saveLead } from '@/firebase/firestore/leads';
import type { AutomatePartnerQualificationInput } from '@/ai/flows/automate-partner-qualification';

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
    const validatedData = formSchema.parse(values) as AutomatePartnerQualificationInput;
    
    // Run AI qualification
    const qualificationResult = await automatePartnerQualification(validatedData);

    // Save the lead to Firestore, including the AI assessment
    await saveLead({
      ...validatedData,
      status: qualificationResult.status === 'Qualified' ? 'Qualified' : 'Disqualified',
      statusReason: qualificationResult.reason,
      createdAt: new Date(),
    });

    return { data: { ...qualificationResult, qualified: qualificationResult.status === 'Qualified' }, error: null };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { data: null, error: "Validation failed: " + error.errors.map(e => e.message).join(', ') };
    }
    console.error("Error in submitApplication:", error);
    if (error instanceof Error) {
        return { data: null, error: error.message };
    }
    return { data: null, error: "An unexpected error occurred during qualification." };
  }
}
