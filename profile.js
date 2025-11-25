//import the initialized authentication and database
import { auth } from './firebase-auth.js';
import { db } from './firebase-full.js';
//imports functions from Firebase
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

//select the DOM elements
const profileInfo = document.getElementById("profile-info")
const logOutBtn = document.getElementById("logOutBtn")
//checks authentication state
onAuthStateChanged(auth, async (user) => {
  //checks if the user is logged in
  if (user) {
    try {
      const uid = user.uid;
      const docRef = doc(db, "farmers", uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        profileInfo.innerHTML = `
          <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>County:</strong> ${data.county}</p>
          <p><strong>Phone:</strong> ${data.phone}</p>
          <p><strong>Address:</strong> ${data.address}</p>
        `;
      } else {
        profileInfo.innerHTML = `<p>No profile data found in Firestore.</p>`;
      }
    } catch (error) {
      profileInfo.innerHTML = `<p>Error loading profile: ${error.message}</p>`;
    }
  } else {
    // Not logged in
    window.location.href = "login.html";
  }
});
logOutBtn.addEventListener("click", () => {
  signOut(auth)
    .then(() => {
      window.location.href = "login.html";
    })
    .catch((error) => {
      alert("Error logging out: " + error.message);
    });
});
