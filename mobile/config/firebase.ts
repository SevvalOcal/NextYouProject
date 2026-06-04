import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence, getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Check if credentials are set and not placeholder values
export const isFirebaseConfigured = 
  Boolean(firebaseConfig.apiKey) && 
  firebaseConfig.apiKey !== 'your-api-key-here' &&
  Boolean(firebaseConfig.projectId);

let app;
let auth: any = null;
let db: ReturnType<typeof getFirestore> | null = null;

if (isFirebaseConfigured) {
  try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    
    // Platform-safe Auth initialization (prevents crashing on Web/SSR/Node.js)
    if (Platform.OS !== 'web' && typeof getReactNativePersistence === 'function') {
      auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage)
      });
    } else {
      auth = getAuth(app);
    }
    
    db = getFirestore(app);
    console.log('[Firebase Mobile] Services initialized successfully.');
  } catch (error) {
    console.error('[Firebase Mobile] Initialization failed:', error);
  }
} else {
  console.warn('[Firebase Mobile] Warning: Credentials not detected. Running in Local Storage Fallback Mode.');
}

export { auth, db };
export default app;
