import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBiM2U6LvGkzmcQ0EFmnfKgU1TMuAf0Upk",
  authDomain: "assign2-2531d.firebaseapp.com",
  projectId: "assign2-2531d",
  storageBucket: "assign2-2531d.firebasestorage.app",
  messagingSenderId: "610762242065",
  appId: "1:610762242065:web:517e97c19d57a1d78459b0",
  measurementId: "G-CTJLY6LBTM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth + DB
export const auth = getAuth(app);
export const db = getFirestore(app);