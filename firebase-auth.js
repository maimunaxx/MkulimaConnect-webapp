
//start the Firebase app
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
//track user engagement
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
//use the firebase authentication
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
//use the cloud Firestore
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";


//the Firebase project's unique identity
//connect the frontend to the backend Firebase services
const firebaseConfig = {
    apiKey: "AIzaSyCc4H3JqW4GEKjWWnLh21hYeFo1KeSxglM",
    authDomain: "mkulimaconnect-db3eb.firebaseapp.com",
    projectId: "mkulimaconnect-db3eb",
    storageBucket: "mkulimaconnect-db3eb.firebasestorage.app",
    messagingSenderId: "625914138911",
    appId: "1:625914138911:web:9a2b586b72fdf783b9a02a",
    measurementId: "G-N9BHDH4QNX"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);
//initialize analytics using the app instance
const analytics = getAnalytics(app);
//export the firebase authentication instance
export const auth = getAuth(app);
//export the firebase database instance
export const db = getFirestore(app);



