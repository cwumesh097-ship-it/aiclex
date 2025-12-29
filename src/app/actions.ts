
'use server';

import { z } from 'zod';
import { automatePartnerQualification, AutomatePartnerQualificationOutput } from '@/ai/flows/automate-partner-qualification';
import { saveLead } from '@/firebase/firestore/leads';
import type { AutomatePartnerQualificationInput } from '@/ai/flows/automate-partner-qualification';
import { doc, getDoc, setDoc, updateDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase';
import type { LeadStatus } from './admin/page';
import { sendApplicationReceivedEmail, sendApplicationApprovedEmail } from '@/lib/email';
import { getAuth } from 'firebase-admin/auth';
import { initializeAdminApp } from '@/firebase/admin';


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
): Promise<{ data: (AutomatePartnerQualificationOutput & { qualified: boolean }) | null; error: string | null }> {
  try {
    const validatedData = formSchema.parse(values) as AutomatePartnerQualificationInput;
    
    // Run AI qualification
    const qualificationResult = await automatePartnerQualification(validatedData);

    const leadData = {
      ...validatedData,
      status: qualificationResult.status,
      statusReason: qualificationResult.reason,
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
  const adminApp = initializeAdminApp();
  const { firestore } = initializeFirebase();
  
  try {
    const leadRef = doc(firestore, 'leads', leadId);
    await updateDoc(leadRef, { status });

    if (status === 'Approved') {
       const auth = getAuth(adminApp);
       // Check if a user already exists with this email
       let user;
       try {
         user = await auth.getUserByEmail(recipient.email);
       } catch (error: any) {
          if (error.code !== 'auth/user-not-found') {
            throw error;
          }
       }

       // If user doesn't exist, create one
       if (!user) {
         user = await auth.createUser({
           email: recipient.email,
           displayName: recipient.name,
           emailVerified: false, // will be verified via link
         });
       }

       // Set custom claim to identify as a partner
       await auth.setCustomUserClaims(user.uid, { partner: true, admin: false });

       // Generate a password reset link which we'll use for account setup
       const registrationLink = await auth.generatePasswordResetLink(recipient.email);

       // Save partner info to our /partners collection
        const partnerRef = doc(firestore, 'partners', user.uid);
        await setDoc(partnerRef, {
          leadId: leadId,
          email: recipient.email,
          name: recipient.name,
          createdAt: serverTimestamp(),
        }, { merge: true });


       await sendApplicationApprovedEmail({
          to: recipient.email,
          name: recipient.name,
          registrationLink,
        });
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error updating lead status:', error);
    if (error instanceof Error) {
       return { success: false, error: error.message };
    }
    return { success: false, error: 'Could not update lead status.' };
  }
}

export async function ensureAdmin() {
  try {
    // This function initializes the admin app and, in doing so,
    // runs the logic to check and set the temporary admin claim.
    initializeAdminApp();
    return { success: true };
  } catch (error) {
    console.error('Failed to ensure admin claim:', error);
    if (error instanceof Error) {
      return { success: false, error: error.message };
    }
    return { success: false, error: 'An unknown error occurred.' };
  }
}
