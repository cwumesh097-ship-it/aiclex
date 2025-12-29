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
    
    const newLeadData = {
      ...lead,
      status: lead.status, // Use the status from AI qualification directly
      createdAt: serverTimestamp(),
    };

    // If a lead is qualified by AI, it should start as 'Qualified' in the system.
    // If not, it's 'Disqualified'. The 'New' status can be used manually by admins later if needed.
    if (newLeadData.status === 'Qualified') {
        newLeadData.status = 'New';
    }

    const docRef = await addDoc(leadsCollection, newLeadData);
    return docRef.id;

  } catch (error) {
    console.error('Error saving lead to Firestore:', error);
    // Depending on requirements, you might want to re-throw the error
    // or handle it in a way that the user is notified.
    throw new Error('Could not save lead to the database.');
  }
}
