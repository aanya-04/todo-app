// src/services/firebase.ts

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

/**
 * Firebase configuration
 * TODO: Replace with your Firebase project credentials
 * 
 * To get these values:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project or select existing
 * 3. Go to Project Settings > General
 * 4. Scroll down to "Your apps" and click Web app
 * 5. Copy the configuration object
 */
const firebaseConfig = {
  apiKey: "AIzaSyAD-we6AdEKpcpRfCXmogsmXQXt4wQuDFA",
  authDomain: "todo-app-3c59f.firebaseapp.com",
  projectId: "todo-app-3c59f",
  storageBucket: "todo-app-3c59f.firebasestorage.app",
  messagingSenderId: "182391110854",
  appId: "1:182391110854:web:d752f15fab9cbaced6abc7"
};

/**
 * Initialize Firebase
 */
const app = initializeApp(firebaseConfig);

/**
 * Firebase Authentication
 */
export const auth = getAuth(app);

/**
 * Firestore Database
 */
export const db = getFirestore(app);

export default app;