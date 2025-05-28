// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBINkroYKd0qQ3omi3hb_nb5Emvqp8JNww",
  authDomain: "eventure-f9ba9.firebaseapp.com",
  projectId: "eventure-f9ba9",
  storageBucket: "eventure-f9ba9.firebasestorage.app",
  messagingSenderId: "137588246817",
  appId: "1:137588246817:web:0a3659574ce0837e36d660",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);