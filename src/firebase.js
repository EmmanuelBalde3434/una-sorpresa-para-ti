// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// 1. IMPORTANTE: Importar la base de datos
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyCJwE3XbqiQWABM8qw4ElFuaMmtC-owyGk",
  authDomain: "love-project-2e2dd.firebaseapp.com",
  projectId: "love-project-2e2dd",
  storageBucket: "love-project-2e2dd.firebasestorage.app",
  messagingSenderId: "887035461503",
  appId: "1:887035461503:web:2a23775d7689e21da8244a",
  measurementId: "G-B4TH6XRRKW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// 2. IMPORTANTE: Exportar la base de datos (db)
export const db = getFirestore(app);