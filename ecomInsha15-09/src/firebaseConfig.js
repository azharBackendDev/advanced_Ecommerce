// firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD9R33fMy4KKY3EgJMAyfWUye_flENxc1E",
    authDomain: "authdemo-35f0c.firebaseapp.com",
    projectId: "authdemo-35f0c",
    storageBucket: "authdemo-35f0c.firebasestorage.app",
    messagingSenderId: "828027906765",
    appId: "1:828027906765:web:8b7673906518a63a949784",
    measurementId: "G-FH2TDD37CL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const storage = getStorage(app);
const db = getFirestore(app);

// Export initialized services
export { app, storage, db };