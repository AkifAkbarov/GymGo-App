import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// TODO: Replace with your actual Firebase config keys
const firebaseConfig = {
  apiKey: "AIzaSyDa9xJX2eAlOdJ_Vjr9gwZDFEf9N4ygRPw",
  authDomain: "gymgo-azerbaijan.firebaseapp.com",
  projectId: "gymgo-azerbaijan",
  storageBucket: "gymgo-azerbaijan.firebasestorage.app",
  messagingSenderId: "1002963754840",
  appId: "1:1002963754840:web:17fc00ec7cd712bc83cf2d"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
