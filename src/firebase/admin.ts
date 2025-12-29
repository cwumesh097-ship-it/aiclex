import { getApps, initializeApp, cert, App } from 'firebase-admin/app';
import { firebaseConfig } from './config';

// IMPORTANT: Replace with your service account credentials
// You can download this file from your Firebase project settings
const serviceAccount = {
  // Your service account key JSON would go here.
  // For security, we will try to use environment variables.
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || firebaseConfig.projectId,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
};

export function initializeAdminApp(): App {
  const apps = getApps();
  const adminApp = apps.find(app => app?.name === 'admin');

  if (adminApp) {
    return adminApp;
  }

  if (!serviceAccount.clientEmail || !serviceAccount.privateKey) {
      console.warn("Firebase Admin credentials are not set in environment variables. Server-side features like partner registration will not work.");
      // Return a dummy app or handle this case as needed
      // For now, we are letting it fail during initialization if creds are missing.
  }

  return initializeApp({
    credential: cert(serviceAccount),
  }, 'admin');
}
