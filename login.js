//import authentication function
import { auth } from './firebase-auth.js';
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

document.querySelector('.login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  //read user inputs from login form fields
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    alert("Login successful!");
    window.location.href = "profile.html"; 
  } catch (error) {
    console.error(error.message);
    alert("Login failed: " + error.message);
  }
});
 
