// --- Firebase Setup ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { 
  getDatabase, ref, push, set, update, onValue, remove 
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyABavLr4jG7MuI53m3vc89dHjV9kzjmKG8",
  authDomain: "umer-s-project-bff88.firebaseapp.com",
  databaseURL: "https://umer-s-project-bff88-default-rtdb.firebaseio.com",
  projectId: "umer-s-project-bff88",
  storageBucket: "umer-s-project-bff88.firebasestorage.app",
  messagingSenderId: "1066502148835",
  appId: "1:1066502148835:web:cb7ca0ef2fe3b3e04b2bd6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const cartRef = ref(db, "cart");


document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-to-cart-btn");
  if (!btn) return;

  const product = {
    title: btn.dataset.title,
    price: parseFloat(btn.dataset.price),
    image: btn.dataset.image,
    quantity: 1,
  };

  // ✅ Push to Firebase
  const newItemRef = push(cartRef);
  set(newItemRef, product)
    .then(() => console.log("✅ Added to Firebase:", product))
    .catch((err) => console.error("❌ Firebase Error:", err));
});


const cartContainer = document.getElementById("cart-items");
const cartCountEl = document.getElementById("cart-count");
const drawerCountEl = document.getElementById("drawer-count");
const cartTotalEl = document.getElementById("cart-total");

onValue(cartRef, (snapshot) => {
  const data = snapshot.val() || {};
  const cartItems = Object.entries(data).map(([key, val]) => ({ id: key, ...val }));

  // Render items
  renderCart(cartItems);
});


function renderCart(cart) {
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = '<p class="text-gray-500">Your cart is empty.</p>';
    cartCountEl.textContent = "0";
    drawerCountEl.textContent = "0";
    cartTotalEl.textContent = "$0.00";
    return;
  }

  let total = 0;
  let count = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    count += item.quantity;

    const div = document.createElement("div");
    div.className = "flex items-center gap-3 mb-4";
    div.innerHTML = `
      <img src="${item.image}" class="w-16 h-16 object-cover rounded">
      <div class="flex-1">
        <div class="font-semibold">${item.title}</div>
        <div class="text-sm text-gray-500">$${item.price.toFixed(2)} × ${item.quantity}</div>
        <div class="mt-2 flex items-center gap-2">
          <button class="text-sm px-2 py-1 border rounded decrease" data-id="${item.id}">-</button>
          <button class="text-sm px-2 py-1 border rounded increase" data-id="${item.id}">+</button>
          <button class="text-sm text-red-500 ml-3 remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
    `;
    cartContainer.appendChild(div);
  });

  cartCountEl.textContent = count;
  drawerCountEl.textContent = count;
  cartTotalEl.textContent = `$${total.toFixed(2)}`;
}


cartContainer.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  const itemRef = ref(db, "cart/" + id);

  if (e.target.classList.contains("increase")) {
    update(itemRef, { quantity: (parseInt(e.target.dataset.quantity || 1) + 1) });
  }

  if (e.target.classList.contains("decrease")) {
    // Decrease quantity but not below 1
    onValue(itemRef, (snap) => {
      const q = snap.val().quantity;
      if (q > 1) update(itemRef, { quantity: q - 1 });
    }, { onlyOnce: true });
  }

  if (e.target.classList.contains("remove")) {
    remove(itemRef);
  }
});


document.getElementById("clear-cart").addEventListener("click", () => {
  remove(cartRef)
    .then(() => console.log("🗑️ Cart cleared"))
    .catch(console.error);
});

// --- CHECKOUT BUTTON FUNCTIONALITY ---
// --- CHECKOUT BUTTON FUNCTIONALITY ---
const checkoutBtn = document.getElementById("checkout-btn");

checkoutBtn.addEventListener("click", () => {
  // Remove all cart data globally
  remove(cartRef)
    .then(() => {
      alert("✅ Checkout done — cart cleared.");
      console.log("🧾 Global cart cleared after checkout.");
    })
    .catch((err) => {
      console.error("❌ Error during checkout:", err);
      alert("Something went wrong. Please try again!");
    });
});


