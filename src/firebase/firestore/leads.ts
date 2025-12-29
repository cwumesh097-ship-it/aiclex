'use server';

import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '..';
import { LeadStatus } from '@/app/admin/page';

type Lead = {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  cityAndCountry: string;
  currentRole: string;
  worksWithClients: string;
  partnershipPreference: string;
  status: LeadStatus;
  statusReason: string;
  createdAt: Date;
};

export async function saveLead(lead: Omit<Lead, 'status' | 'createdAt'> & { status: 'Qualified' | 'Disqualified' }): Promise<string> {
  const { firestore } = initializeFirebase();
  try {
    const leadsCollection = collection(firestore, 'leads');
    
    // If the AI disqualifies a lead, their status is 'Disqualified'.
    // Otherwise, all new leads start as 'New' for manual review, even if AI-qualified.
    // This gives the admin final say.
    const initialStatus = lead.status === 'Disqualified' ? 'Disqualified' : 'New';

    const newLeadData = {
      ...lead,
      status: initialStatus,
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(leadsCollection, newLeadData);
    return docRef.id;

  } catch (error) {
    console.error('Error saving lead to Firestore:', error);
    // Depending on requirements, you might want to re-throw the error
    // or handle it in a way that the user is notified.
    throw new Error('Could not save lead to the database.');
  }
}
