import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY ,
  authDomain: "virtual-courses-71331.firebaseapp.com",
  projectId: "virtual-courses-71331",
  storageBucket: "virtual-courses-71331.firebasestorage.app",
  messagingSenderId: "496540465562",
  appId: "1:496540465562:web:d6e084f4aac8d23ebee223"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()
export {auth,provider}