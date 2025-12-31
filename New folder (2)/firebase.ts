// firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// 🔥 REPLACE THIS with your Firebase config from the Console
const firebaseConfig = {
  apiKey: "AIzaSyAlRuNPPuGpuwKGmNA9FrzizHqEZIrm3jo",
  authDomain: "choremaster-2e3b5.firebaseapp.com",
  projectId: "choremaster-2e3b5",
  storageBucket: "choremaster-2e3b5.firebasestorage.app",
  messagingSenderId: "327164998814",
  appId: "1:327164998814:web:31d263680953fcddb0778f",
  measurementId: "G-F0PKNNTQGE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;