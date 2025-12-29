
import { getApps, initializeApp, cert, App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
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

// --- TEMPORARY ADMIN SETUP ---
// For initial setup, we define the first admin email here.
// On first sign-in, this user will be granted admin privileges.
// IMPORTANT: This should be your primary admin email address.
const TEMP_ADMIN_EMAIL = 'info@aiclex.in';
// In a production app, you would remove this and manage admins
// through a secure backend interface or Cloud Functions.
// -----------------------------


export function initializeAdminApp(): App {
  const apps = getApps();
  const adminApp = apps.find(app => app?.name === 'admin');

  if (adminApp) {
    return adminApp;
  }

  if (!serviceAccount.clientEmail || !serviceAccount.privateKey) {
      console.warn("Firebase Admin credentials are not set in environment variables. Server-side features like partner registration will not work.");
      // This will cause an error on initialization if creds are missing, which is intended
      // for features that absolutely require the Admin SDK.
  }

  try {
    const newAdminApp = initializeApp({
      credential: cert(serviceAccount),
    }, 'admin');

    // After initializing, ensure the temp admin has the right claims.
    ensureTempAdmin(newAdminApp);
    
    return newAdminApp;
  } catch (error) {
     console.error("Failed to initialize Firebase Admin SDK. Make sure your service account credentials are set correctly in environment variables.", error);
     throw error;
  }
}


async function ensureTempAdmin(app: App) {
  if (!TEMP_ADMIN_EMAIL) {
    console.log('No temporary admin email is set. Skipping admin claim check.');
    return;
  }

  try {
    const auth = getAuth(app);
    const user = await auth.getUserByEmail(TEMP_ADMIN_EMAIL);
    const { customClaims } = user;

    if (!customClaims?.admin) {
      console.log(`Setting admin claim for ${TEMP_ADMIN_EMAIL}`);
      await auth.setCustomUserClaims(user.uid, { admin: true });
      console.log('Admin claim set. Please sign out and sign back in for it to take effect.');
    }
  } catch (error: any) {
    if (error.code === 'auth/user-not-found') {
      console.log(`Temporary admin user ${TEMP_ADMIN_EMAIL} not found. Please create this user in Firebase Authentication and ensure it matches exactly.`);
    } else {
      // Don't log the entire error in production, but it's useful for debugging setup.
      console.error('Error ensuring temp admin:', error.message);
    }
  }
}
