
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-storage.js";

const firebaseConfig = {
    apiKey: "AIzaSyCc4H3JqW4GEKjWWnLh21hYeFo1KeSxglM",
    authDomain: "mkulimaconnect-db3eb.firebaseapp.com",
    projectId: "mkulimaconnect-db3eb",
    storageBucket: "mkulimaconnect-db3eb.firebasestorage.app",
    messagingSenderId: "625914138911",
    appId: "1:625914138911:web:9a2b586b72fdf783b9a02a",
    measurementId: "G-N9BHDH4QNX"
};
//start the app
const app = initializeApp(firebaseConfig);
//export the authentication instance
export const auth = getAuth(app);
//export the database instance
export const db = getFirestore(app);
//export the storage instance
export const storage = getStorage(app);