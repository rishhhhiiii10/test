import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCn-rnekt_zQiSZpDUVjCSJas1RufBhE",
  authDomain: "career-advisor-f80fb.firebaseapp.com",
  projectId: "career-advisor-f80fb",
  storageBucket: "career-advisor-f80fb.appspot.com",
  messagingSenderId: "251955370146",
  appId: "1:251955370146:web:38c6982d608dac368dadfb",
  measurementId: "G-2DD1WM35S", // optional, can be removed if not using analytics
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Export Firebase services
export const auth = getAuth(app); // For authentication
export const db = getFirestore(app); // For Firestore database
export const storage = getStorage(app); // For file uploads
export default app;
