// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDmZkR5C_EnOGVoznrQ0z2FW6gAY-AMgOw",
  authDomain: "tamilarasan-k.firebaseapp.com",
  projectId: "tamilarasan-k",
  storageBucket: "tamilarasan-k.firebasestorage.app",
  messagingSenderId: "224908643084",
  appId: "1:224908643084:web:8cdf4f178a664c3b59d729",
  measurementId: "G-3F5FYQ4RXP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);