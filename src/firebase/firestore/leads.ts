'use server';

import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { initializeFirebase } from '..';

type Lead = {
  fullName: string;
  emailAddress: string;
  phoneNumber: string;
  cityAndCountry: string;
  currentRole: string;
  worksWithClients: string;
  partnershipPreference: string;
  qualified: boolean;
  qualificationReason: string;
  createdAt: Date;
};

export async function saveLead(lead: Lead) {
  const { firestore } = initializeFirebase();
  try {
    const leadsCollection = collection(firestore, 'leads');
    await addDoc(leadsCollection, {
      ...lead,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error saving lead to Firestore:', error);
    // Depending on requirements, you might want to re-throw the error
    // or handle it in a way that the user is notified.
    throw new Error('Could not save lead to the database.');
  }
}
