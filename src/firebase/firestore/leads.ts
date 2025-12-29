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
      status: lead.status === 'Qualified' ? 'New' : 'Disqualified',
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
