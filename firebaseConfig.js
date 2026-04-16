// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from 'firebase/firestore';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDplUP6Z9gWxBmvE6s2-xxYsAOZ9stOtD4",
  authDomain: "contactos-app-isw009-94743.firebaseapp.com",
  projectId: "contactos-app-isw009-94743",
  storageBucket: "contactos-app-isw009-94743.firebasestorage.app",
  messagingSenderId: "300565459447",
  appId: "1:300565459447:web:0d71eda0a7f85b4ee0fef2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
const db = getFirestore(app);

export { db };