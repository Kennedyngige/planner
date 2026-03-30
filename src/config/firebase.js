import { initializeApp } from 'firebase/app';
// import { getAuth, GoogleAuthProvider } from 'firebase/auth'; // Auth via web SDK
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSy_REPLACE_ME",
  authDomain: "planney-app.firebaseapp.com",
  projectId: "planney-app",
  storageBucket: "planney-app.appspot.com",
  messagingSenderId: "1234567890",
  appId: "1:1234567890:web:abcdef123456"
};

const app = initializeApp(firebaseConfig);

// We won't use Auth directly here to keep it simple, we focus on Firestore
export const db = getFirestore(app);

export default app;
