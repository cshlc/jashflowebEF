import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAi9Il22dLve31nFOBLIFHSxr0wvaY-jLk",
  authDomain: "jashflower-a2a71.firebaseapp.com",
  projectId: "jashflower-a2a71",
  storageBucket: "jashflower-a2a71.firebasestorage.app",
  messagingSenderId: "578854078128",
  appId: "1:578854078128:web:bc43935e2304eac0939d75",
  measurementId: "G-9Z0ZE6PSJ7",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };

