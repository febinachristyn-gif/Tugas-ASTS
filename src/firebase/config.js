// Import functions dari Firebase SDK
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: GANTI DENGAN CONFIG DARI FIREBASE CONSOLE ANDA!
const firebaseConfig = {
  apiKey: "AIzaSyBwS2QkNQzR-Yc4140u8vbfmXEyspjiGC4",
  authDomain: "gudang-novel-app.firebaseapp.com",
  projectId: "gudang-novel-app",
  storageBucket: "gudang-novel-app.firebasestorage.app",
  messagingSenderId: "400120619985",
  appId: "1:400120619985:web:61162282e0f8fdde6476f0",
  measurementId: "G-4D7X5J4GDG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore Database
export const db = getFirestore(app);

// Initialize Authentication
export const auth = getAuth(app);

export default app;