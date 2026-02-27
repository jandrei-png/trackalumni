// Firebase Configuration - Realtime Database (FREE)

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, get, child } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyBUM0_k2g4pEtr44pLyCLnh6FBWUPOFaNI",
    authDomain: "trackalumni-sanmateo.firebaseapp.com",
    databaseURL: "https://trackalumni-sanmateo-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "trackalumni-sanmateo",
    storageBucket: "trackalumni-sanmateo.firebasestorage.app",
    messagingSenderId: "293427609067",
    appId: "1:293427609067:web:e1d2b3e31f09f650bd6dae"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Make available globally
window.db = database;
window.dbRef = ref;
window.dbSet = set;
window.dbGet = get;
window.dbChild = child;

console.log("✅ Firebase Realtime Database initialized!");