import { auth, db, isFirebaseConfigured } from '../firebase/config';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  updateProfile
} from 'firebase/auth';
import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  getDocs
} from 'firebase/firestore';
import type { User, HabitAssessment, Task, ProgressHistory, HealthData } from '../types';

export const FirebaseService = {
  /**
   * Firebase Authentication Actions
   * Email login uses a stable internal mock password to match email-only screen templates
   */
  async login(email: string): Promise<string> {
    if (!isFirebaseConfigured || !auth) {
      throw new Error('Firebase is not initialized or configured.');
    }
    
    const internalPassword = 'NextYouSecurePassword123!';
    try {
      const cred = await signInWithEmailAndPassword(auth, email, internalPassword);
      return cred.user.uid;
    } catch (error: any) {
      // If user does not exist in Auth db, register automatically for smooth flow
      if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
        try {
          const cred = await createUserWithEmailAndPassword(auth, email, internalPassword);
          return cred.user.uid;
        } catch (regErr) {
          throw regErr;
        }
      }
      throw error;
    }
  },

  async register(name: string, email: string): Promise<string> {
    if (!isFirebaseConfigured || !auth) {
      throw new Error('Firebase is not initialized or configured.');
    }
    
    const internalPassword = 'NextYouSecurePassword123!';
    const cred = await createUserWithEmailAndPassword(auth, email, internalPassword);
    
    // Set display name metadata
    await updateProfile(cred.user, { displayName: name });
    return cred.user.uid;
  },

  async logout(): Promise<void> {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
  },

  /**
   * Firestore Database User Profile CRUD
   */
  async getUserProfile(uid: string): Promise<User | null> {
    if (!isFirebaseConfigured || !db) return null;
    try {
      const userRef = doc(db, 'users', uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        return snap.data() as User;
      }
    } catch (err) {
      console.error('[Firebase] Failed to fetch user profile document:', err);
    }
    return null;
  },

  async saveUserProfile(uid: string, profile: User): Promise<void> {
    if (!isFirebaseConfigured || !db) return;
    try {
      const userRef = doc(db, 'users', uid);
      await setDoc(userRef, profile, { merge: true });
    } catch (err) {
      console.error('[Firebase] Failed to write user profile document:', err);
    }
  },

  /**
   * Firestore Habit Assessment Docs
   */
  async saveAssessment(uid: string, assessment: HabitAssessment): Promise<void> {
    if (!isFirebaseConfigured || !db) return;
    try {
      const assessRef = doc(db, 'users', uid, 'assessment', 'current');
      await setDoc(assessRef, { ...assessment, updatedAt: new Date().toISOString() });
    } catch (err) {
      console.error('[Firebase] Failed to save assessment document:', err);
    }
  },

  async getAssessment(uid: string): Promise<HabitAssessment | null> {
    if (!isFirebaseConfigured || !db) return null;
    try {
      const assessRef = doc(db, 'users', uid, 'assessment', 'current');
      const snap = await getDoc(assessRef);
      if (snap.exists()) {
        return snap.data() as HabitAssessment;
      }
    } catch (err) {
      console.error('[Firebase] Failed to fetch assessment document:', err);
    }
    return null;
  },

  /**
   * Firestore Daily Tasks Subcollection Sync
   */
  async saveTasks(uid: string, tasks: Task[]): Promise<void> {
    if (!isFirebaseConfigured || !db) return;
    try {
      for (const t of tasks) {
        const taskRef = doc(db, 'users', uid, 'tasks', t.id);
        await setDoc(taskRef, t);
      }
    } catch (err) {
      console.error('[Firebase] Failed to save daily task checklist documents:', err);
    }
  },

  async getTasks(uid: string): Promise<Task[]> {
    if (!isFirebaseConfigured || !db) return [];
    try {
      const collRef = collection(db, 'users', uid, 'tasks');
      const snap = await getDocs(collRef);
      const list: Task[] = [];
      snap.forEach((doc) => {
        list.push(doc.data() as Task);
      });
      return list;
    } catch (err) {
      console.error('[Firebase] Failed to fetch task checklists:', err);
      return [];
    }
  },

  async updateTaskCompletion(uid: string, taskId: string, completed: boolean): Promise<void> {
    if (!isFirebaseConfigured || !db) return;
    try {
      const taskRef = doc(db, 'users', uid, 'tasks', taskId);
      await updateDoc(taskRef, { completed });
    } catch (err) {
      console.error('[Firebase] Failed to update task completion state in Firestore:', err);
    }
  },

  /**
   * Firestore History Progress Sync
   */
  async saveHistory(uid: string, history: ProgressHistory[]): Promise<void> {
    if (!isFirebaseConfigured || !db) return;
    try {
      for (const h of history) {
        const histRef = doc(db, 'users', uid, 'history', h.date);
        await setDoc(histRef, h);
      }
    } catch (err) {
      console.error('[Firebase] Failed to save score history nodes:', err);
    }
  },

  async getHistory(uid: string): Promise<ProgressHistory[]> {
    if (!isFirebaseConfigured || !db) return [];
    try {
      const collRef = collection(db, 'users', uid, 'history');
      const snap = await getDocs(collRef);
      const list: ProgressHistory[] = [];
      snap.forEach((doc) => {
        list.push(doc.data() as ProgressHistory);
      });
      return list;
    } catch (err) {
      console.error('[Firebase] Failed to fetch score history nodes:', err);
      return [];
    }
  },

  /**
   * Firestore Health & Nutrition Docs
   */
  async saveHealthData(uid: string, healthData: HealthData): Promise<void> {
    if (!isFirebaseConfigured || !db) return;
    try {
      const healthRef = doc(db, 'users', uid, 'health', 'current');
      await setDoc(healthRef, { ...healthData, updatedAt: new Date().toISOString() });
    } catch (err) {
      console.error('[Firebase] Failed to save health data document:', err);
    }
  },

  async getHealthData(uid: string): Promise<HealthData | null> {
    if (!isFirebaseConfigured || !db) return null;
    try {
      const healthRef = doc(db, 'users', uid, 'health', 'current');
      const snap = await getDoc(healthRef);
      if (snap.exists()) {
        return snap.data() as HealthData;
      }
    } catch (err) {
      console.error('[Firebase] Failed to fetch health data document:', err);
    }
    return null;
  }
};
