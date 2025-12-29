
import { getApps, initializeApp, cert, App } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';

// IMPORTANT: Replace with your service account credentials
// You can download this file from your Firebase project settings
const serviceAccount = {
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
};

// --- TEMPORARY ADMIN SETUP ---
// This is the email address for the first admin user.
// On first sign-in, this user will be granted admin privileges.
const TEMP_ADMIN_EMAIL = 'info@aiclex.in';
// In a production app, you would remove this and manage admins
// through a secure backend interface or Cloud Functions.
// -----------------------------


export function initializeAdminApp(): App {
  const apps = getApps();
  const adminApp = apps.find(app => app?.name === 'admin');

  if (adminApp) {
    // We still want to run the check on subsequent initializations
    ensureTempAdmin(adminApp);
    return adminApp;
  }

  if (!serviceAccount.clientEmail || !serviceAccount.privateKey || !serviceAccount.projectId) {
      console.warn("Firebase Admin credentials are not fully set in environment variables. Server-side features requiring admin privileges will fail.");
      // Rather than erroring here, let's let the consuming function fail,
      // as some parts of the app might not need the admin SDK.
      // This is a dummy initialization that will fail on use.
      return initializeApp({}, 'admin');
  }

  try {
    const newAdminApp = initializeApp({
      // Use "cert" to wrap the service account credentials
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
      console.log(`Setting admin claim for ${TEMP_ADMIN_EMAIL}...`);
      await auth.setCustomUserClaims(user.uid, { admin: true });
      console.log('Admin claim set. The user should sign out and sign back in for it to take effect.');
    }
  } catch (error: any) {
    if (error.code === 'auth/user-not-found') {
      console.warn(`Temporary admin user ${TEMP_ADMIN_EMAIL} not found. Please create this user in Firebase Authentication and ensure the email matches exactly.`);
    } else {
      console.error('Error ensuring temp admin:', error.message);
    }
  }
}
