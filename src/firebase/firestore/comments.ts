'use server';

import { initializeFirebase } from '..';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export async function addComment(leadId: string, text: string) {
  if (!leadId || !text) {
    throw new Error('Lead ID and comment text are required.');
  }

  const { firestore } = initializeFirebase();
  try {
    const commentsCollection = collection(firestore, 'leads', leadId, 'comments');
    
    await addDoc(commentsCollection, {
      text: text,
      createdAt: serverTimestamp(),
    });

  } catch (error) {
    console.error('Error adding comment to Firestore:', error);
    throw new Error('Could not add comment.');
  }
}
