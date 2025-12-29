'use server';

import { z } from 'zod';
import { automatePartnerQualification, AutomatePartnerQualificationOutput } from '@/ai/flows/automate-partner-qualification';
import { saveLead } from '@/firebase/firestore/leads';
import type { AutomatePartnerQualificationInput } from '@/ai/flows/automate-partner-qualification';
import { getFirestore, doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import type { LeadStatus } from './admin/page';
import { sendApplicationReceivedEmail, sendApplicationApprovedEmail } from '@/lib/email';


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

    const leadData = {
      ...validatedData,
      status: qualificationResult.status === 'Qualified' ? 'Qualified' : 'Disqualified',
      statusReason: qualificationResult.reason,
      createdAt: new Date(),
    };

    // Save the lead to Firestore, including the AI assessment
    const leadId = await saveLead(leadData);

    // Send application received email
    await sendApplicationReceivedEmail({
      to: validatedData.emailAddress,
      name: validatedData.fullName,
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

export type TrackingSettings = {
  headScript?: string;
  bodyScript?: string;
  eventScript?: string;
};

export async function saveTrackingScripts(settings: TrackingSettings) {
  const { firestore } = initializeFirebase();
  try {
    const settingsRef = doc(firestore, 'settings', 'tracking');
    await setDoc(settingsRef, settings, { merge: true });
    return { success: true };
  } catch (error) {
    console.error('Error saving tracking scripts:', error);
    return { success: false, error: 'Could not save settings.' };
  }
}

export async function getTrackingScripts(): Promise<TrackingSettings | null> {
  const { firestore } = initializeFirebase();
  try {
    const settingsRef = doc(firestore, 'settings', 'tracking');
    const docSnap = await getDoc(settingsRef);
    if (docSnap.exists()) {
      return docSnap.data() as TrackingSettings;
    }
    return null;
  } catch (error) {
    console.error('Error fetching tracking scripts:', error);
    return null;
  }
}

export async function updateLeadStatus(leadId: string, status: LeadStatus, recipient: { email: string, name: string }) {
  const { firestore } = initializeFirebase();
  try {
    const leadRef = doc(firestore, 'leads', leadId);
    await updateDoc(leadRef, { status });

    if (status === 'Qualified') {
       await sendApplicationApprovedEmail({
          to: recipient.email,
          name: recipient.name,
        });
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error updating lead status:', error);
    return { success: false, error: 'Could not update lead status.' };
  }
}
