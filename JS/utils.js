// // ✅ Utilities shared across pages

// const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";
// const bootstrapLib = window.bootstrap;

// // === Toast ===
// function showToast(message, type = "success") {
//   const toastEl = document.getElementById("toast");
//   if (!toastEl) {
//     alert(message);
//     return;
//   }

//   const toastBody = toastEl.querySelector(".toast-body");
//   toastBody.textContent = message;

//   toastEl.className = `toast text-bg-${type === "error" ? "danger" : "primary"} border-0`;
//   const toast = new bootstrapLib.Toast(toastEl);
//   toast.show();
// }

// // === Format price ===
// function formatPrice(price) {
//   if (isNaN(price)) return "$0.00";
//   return `$${parseFloat(price).toFixed(2)}`;
// }

// // === Cart handling ===
// function updateCartBadge() {
//   const cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
//   const badge = document.getElementById("cartBadge");
//   if (badge) badge.textContent = total;
// }

// function addToCart(item) {
//   let cart = JSON.parse(localStorage.getItem("cart")) || [];
//   const existing = cart.find((i) => i.id === item.id);
//   if (existing) {
//     existing.quantity += 1;
//   } else {
//     cart.push({ ...item, quantity: 1 });
//   }
//   localStorage.setItem("cart", JSON.stringify(cart));
//   updateCartBadge();
//   showToast(`${item.name} added to cart!`, "success");
// }

// function getCart() {
//   return JSON.parse(localStorage.getItem("cart")) || [];
// }

// function removeFromCart(index) {
//   const cart = JSON.parse(localStorage.getItem("cart")) || [];
//   cart.splice(index, 1);
//   localStorage.setItem("cart", JSON.stringify(cart));
//   updateCartBadge();
// }

// function clearCart() {
//   localStorage.removeItem("cart");
//   updateCartBadge();
// }

// // === Expose globally ===
// window.showToast = showToast;
// window.formatPrice = formatPrice;
// window.addToCart = addToCart;
// window.getCart = getCart;
// window.removeFromCart = removeFromCart;
// window.clearCart = clearCart;
// window.updateCartBadge = updateCartBadge;

// // === Initialize cart badge ===
// document.addEventListener("DOMContentLoaded", updateCartBadge);

// ✅ Global utilities for all pages

const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";

// Toast notification
function showToast(message, type = "info") {
  const toastEl = document.getElementById("toast");
  if (!toastEl) return;

  const toastBody = toastEl.querySelector(".toast-body");
  toastBody.textContent = message;

  toastEl.classList.remove("text-bg-success", "text-bg-danger", "text-bg-primary");
  toastEl.classList.add(
    type === "success"
      ? "text-bg-success"
      : type === "error"
      ? "text-bg-danger"
      : "text-bg-primary"
  );

  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}

// Add to cart
function addToCart(item) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find((i) => i.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    item.quantity = 1;
    cart.push(item);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  showToast(`${item.name} added to cart!`, "success");
}

// Update cart badge
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const badge = document.getElementById("cartBadge");
  if (badge) badge.textContent = total;
}

// Format price
function formatPrice(price) {
  return `$${parseFloat(price || 0).toFixed(2)}`;
}

document.addEventListener("DOMContentLoaded", updateCartBadge);

// ✅ Make everything global
window.showToast = showToast;
window.addToCart = addToCart;
window.updateCartBadge = updateCartBadge;
window.formatPrice = formatPrice;
window.API_BASE_URL = API_BASE_URL;
