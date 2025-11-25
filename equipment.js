//imports database and authentication instances and Firebase functions
import { db } from './firebase-full.js';
import { collection, getDocs, deleteDoc, doc } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { auth } from './firebase-auth.js';
//grab the DOM elements
const equipmentGrid = document.querySelector(".equipment-grid");
const searchNameInput = document.getElementById("search-name");
const searchLocationSelect = document.getElementById("search-location");
const searchButton = document.getElementById("search-button");
const resetButton = document.getElementById("reset-button");

async function loadEquipment(searchName = "", searchLocation = "") {
  equipmentGrid.innerHTML = "";

  try {
    const snapshot = await getDocs(collection(db, "equipment"));
    const currentUser = auth.currentUser;

    snapshot.forEach((docSnap) => {
      const data = docSnap.data();

      // Apply filters
      const matchesName = data.name.toLowerCase().includes(searchName.toLowerCase());
      const matchesLocation = searchLocation ? data.county === searchLocation : true;

      if (!matchesName || !matchesLocation) return; // Skip if doesn't match search

      // Create card
      const card = document.createElement("div");
      card.classList.add("card");

      const name = document.createElement("h3");
      name.textContent = data.name;

      const desc = document.createElement("p");
      desc.textContent = data.description;

      const price = document.createElement("p");
      price.textContent = `Price: KES ${data.price}`;

      const county = document.createElement("p");
      county.textContent = `County: ${data.county}`;

      const contact = document.createElement("p");
      contact.textContent = `Contact: ${data.contact}`;

      card.append(name, desc, price, county, contact);

      // Maps link
      if (data.exactLocation) {
        const mapsLink = document.createElement("a");
        mapsLink.href = `https://www.google.com/maps?q=${data.exactLocation.latitude},${data.exactLocation.longitude}`;
        mapsLink.target = "_blank";
        mapsLink.textContent = "📍 View Exact Location";
        mapsLink.classList.add("maps-link");
        card.appendChild(mapsLink);
      }

      // Edit/Delete for owner
      if (currentUser && currentUser.uid === data.userId) {
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");
        editBtn.addEventListener("click", () => {
          window.location.href = `edit-equipment.html?id=${docSnap.id}`;
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", async () => {
          if (confirm("Are you sure you want to delete this equipment?")) {
            await deleteDoc(doc(db, "equipment", docSnap.id));
            alert("Equipment deleted successfully!");
            loadEquipment(searchName, searchLocation);
          }
        });

        card.append(editBtn, deleteBtn);
      }

      equipmentGrid.appendChild(card);
    });
  } catch (error) {
    console.error("Error loading equipment:", error);
  }
}

// Event listeners for search
searchButton.addEventListener("click", () => {
  const searchName = searchNameInput.value.trim();
  const searchLocation = searchLocationSelect.value;
  loadEquipment(searchName, searchLocation);
});

resetButton.addEventListener("click", () => {
  searchNameInput.value = "";
  searchLocationSelect.value = "";
  loadEquipment();
});

// Load when user logs in
auth.onAuthStateChanged(() => {
  loadEquipment();
});
