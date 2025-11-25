//import instances from firebase file
import { auth, db } from './firebase-auth.js';
//import a Firebase function to create a new account
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

document.querySelector('.registration').addEventListener('submit', async (e) => {
    //to ensure page doesnt reload
    e.preventDefault();

    //reads user input from registration form fields
    const firstName = document.getElementById("firstname").value;
    const lastName = document.getElementById("lastname").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phonenumber").value;
    const county = document.getElementById("county").value;
    const address = document.getElementById("address").value;
    const password = document.getElementById("passone").value;
    const confirmPassword = document.getElementById("passtwo").value;

    if (password.length < 8) {
        alert("Password length must be upto 8 characters long");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        //create a data record inside farmers collection

        await setDoc(doc(db, "farmers", user.uid), {
            uid: user.uid,
            firstName,
            lastName,
            email,
            phone,
            county,
            address
        });
        console.log("Saved farmer profile for:", user.uid);

        alert("Registration successful!");
        window.location.href = "login.html"; // redirect to login
    } catch (error) {
        console.error(error.message);
        alert("Error: " + error.message);
    }
});

