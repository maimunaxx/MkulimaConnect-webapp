import { db } from './firebase-full.js';
import { doc, getDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Get ID from URL
const urlParams = new URLSearchParams(window.location.search);
const equipmentId = urlParams.get("id");

if (!equipmentId) {
  alert("No equipment ID provided.");
  window.location.href = "equipment.html";
}

// Fetch the equipment details
async function loadEquipmentDetails() {
  try {
    const docRef = doc(db, "equipment", equipmentId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      document.getElementById("name").value = data.name;
      document.getElementById("description").value = data.description;
      document.getElementById("price").value = data.price;
      document.getElementById("location").value = data.county; // match select ID
      document.getElementById("contact").value = data.contact;
    } else {
      alert("Equipment not found.");
      window.location.href = "equipment.html";
    }
  } catch (error) {
    console.error("Error fetching equipment:", error);
  }
}

//  Update the equipment details
document
  .getElementById("edit-equipment-form") // match HTML ID
  .addEventListener("submit", async (e) => {
    e.preventDefault();

    try {
      const docRef = doc(db, "equipment", equipmentId);
      await updateDoc(docRef, {
        name: document.getElementById("name").value,
        description: document.getElementById("description").value,
        price: parseFloat(document.getElementById("price").value),
        county: document.getElementById("location").value, // match select ID
        contact: document.getElementById("contact").value,
      });

      alert("Equipment updated successfully!");
      window.location.href = "equipment.html";
    } catch (error) {
      console.error("Error updating equipment:", error);
    }
  });

loadEquipmentDetails();
