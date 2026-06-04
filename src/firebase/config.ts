import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Check if credentials are set and not placeholder values
export const isFirebaseConfigured = 
  Boolean(firebaseConfig.apiKey) && 
  firebaseConfig.apiKey !== 'your-api-key-here' &&
  Boolean(firebaseConfig.projectId);

let app;
let auth: ReturnType<typeof getAuth> | null = null;
let db: ReturnType<typeof getFirestore> | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    console.log('[Firebase] Successfully initialized Services.');
  } catch (error) {
    console.error('[Firebase] Initialization failed:', error);
  }
} else {
  console.warn('[Firebase] Warning: Credentials not detected. Running in Local Storage Fallback Mode.');
}

export { auth, db };
export default app;
