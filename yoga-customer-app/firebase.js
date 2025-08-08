// Import required functions from Firebase SDK
import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where
} from 'firebase/firestore';

// Firebase configuration object, contain  project credentials
const firebaseConfig = {
  apiKey: "AIzaSyAmgAmj9FcF5Z-5mLL2AbSmnixQcW5Wt_I",
  authDomain: "universalyoga-f0323.firebaseapp.com",
  databaseURL: "https://universalyoga-f0323-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "universalyoga-f0323",
  storageBucket: "universalyoga-f0323.appspot.com",
  messagingSenderId: "882658171158",
  appId: "1:882658171158:web:726facd4ab055a76e19837",
  measurementId: "G-ZYHQRPRMZB"
};

// Initialize the Firebase app using the config
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore instance
const db = getFirestore(app);

// Export Firestore database instance and useful Firestore functions
// These can be used in other parts of the app for CRUD operations
export {
  db,
  collection,   // To get reference to a Firestore collection
  addDoc,       // To add a new document to a collection
  getDocs,      // To read documents from a collection
  query,        // To construct Firestore queries
  where         // To apply conditional filters in queries
};


