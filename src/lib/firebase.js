// Firebase configuration
// Replace the config below with your actual Firebase project credentials
// from https://console.firebase.google.com

import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyAhgvK-a8e24MPMfCFOHi7Bhv_FIVu20xg",
  authDomain: "sanusi-tribute-1cf55.firebaseapp.com",
  projectId: "sanusi-tribute-1cf55",
  storageBucket: "sanusi-tribute-1cf55.firebasestorage.app",
  messagingSenderId: "578415483966",
  appId: "1:578415483966:web:95771b62f96c965654056f"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
