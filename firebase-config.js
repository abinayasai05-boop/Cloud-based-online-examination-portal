import { initializeApp } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.17.0/firebase-firestore.js";


const firebaseConfig = {

  apiKey: "AIzaSyD0kWDCczLD196ufwqVMCuly8hVfyi68AY",

  authDomain: "examination-portal-42c72.firebaseapp.com",

  projectId: "examination-portal-42c72",

  storageBucket: "examination-portal-42c72.firebasestorage.app",

  messagingSenderId: "586274099426",

  appId: "1:586274099426:web:7c34b7f8e7bb24c16ccebb"

};


const app = initializeApp(firebaseConfig);


// Firebase Authentication
const auth = getAuth(app);


// Firestore Database
const db = getFirestore(app);



export { app, auth, db };