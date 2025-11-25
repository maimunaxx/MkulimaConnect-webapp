import { db } from './firebase-full.js';
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { auth } from './firebase-auth.js';
//for debugging purposes
console.log("db is:", db);
console.log("typeof db:", typeof db);

// Track coordinates if user uses the "Use My Exact Location" button
let latitude = null;
let longitude = null;

// Handle equipment form submission
document.getElementById("equipment-form").addEventListener("submit", async (e) => {
  e.preventDefault();
//collecting form data
  const name = document.getElementById("name").value.trim();
  const description = document.getElementById("description").value.trim();
  const location = document.getElementById("location").value; 
  const price = parseFloat(document.getElementById("price").value);
  const contact = document.getElementById("contact").value.trim();
  //checks for authentication status
  const user = auth.currentUser;
  if (!user) {
    alert("You must be logged in to post equipment.");
    return;
  }

  try {
    const docRef = await addDoc(collection(db, "equipment"), {
      name,
      description,
      county: location,
      price,
      contact,
      userId: user.uid,
      timestamp: serverTimestamp(),
      exactLocation: latitude && longitude ? { latitude, longitude } : null
    });

    console.log("Equipment posted with ID:", docRef.id);

    alert("Equipment posted successfully!");
    e.target.reset();

    // Reset stored location values
    latitude = null;
    longitude = null;
    document.getElementById("location-status").textContent = "";
  } catch (error) {
    console.error("Error posting equipment:", error);
    alert("Failed to post equipment. Please try again.");
  }
});

// Handle exact location button
document.getElementById("get-location").addEventListener("click", () => {
  const status = document.getElementById("location-status");
  status.style.color = "black";
  status.textContent = "Getting your location...";
//built in web GPS API
  if (!navigator.geolocation) {
    status.style.color = "red";
    status.textContent = "Geolocation is not supported by your browser.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      latitude = position.coords.latitude;
      longitude = position.coords.longitude;
      status.style.color = "green";
      status.textContent = "📍 Location captured successfully!";
    },
    () => {
      status.style.color = "red";
      status.textContent = "⚠️ Unable to retrieve your location. Please enable location services.";
    }
  );
});
