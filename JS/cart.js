function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

function removeFromCart(index) {
  let cart = getCart();
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  displayCart();
  showToast("Item removed from cart.", "warning");
}

function clearCart() {
  localStorage.removeItem("cart");
  updateCartBadge();
  displayCart();
  showToast("Cart cleared.", "info");
}

function displayCart() {
  const cart = getCart();
  const emptyCart = document.getElementById("emptyCart");
  const cartItems = document.getElementById("cartItems");
  const cartSummary = document.getElementById("cartSummary");

  if (cart.length === 0) {
    emptyCart.classList.remove("d-none");
    cartItems.classList.add("d-none");
    cartSummary.classList.add("d-none");
    return;
  }

  emptyCart.classList.add("d-none");
  cartItems.classList.remove("d-none");
  cartSummary.classList.remove("d-none");

  cartItems.innerHTML = cart
    .map(
      (item, index) => `
        <div class="col-md-6 col-lg-4 mb-4">
          <div class="card">
            <img src="${item.image}" alt="${item.name}" class="card-img-top" style="height: 200px; object-fit: cover;">
            <div class="card-body">
              <h5 class="card-title">${item.name}</h5>
              <p class="price-display">${formatPrice(item.price)} × ${(item.quantity || 1)}</p>
              <button class="btn btn-danger btn-sm w-100" onclick="removeFromCart(${index})">Remove</button>
            </div>
          </div>
        </div>
      `
    )
    .join("");

  updateCartSummary();
}

function updateCartSummary() {
  const cart = getCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  document.getElementById("subtotal").textContent = formatPrice(subtotal);
  document.getElementById("tax").textContent = formatPrice(tax);
  document.getElementById("total").textContent = formatPrice(total);
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  clearCart();
  showToast("Order placed successfully! Thank you for your purchase.", "success");
  setTimeout(() => {
    window.location.href = "index.html";
  }, 2000);
});

document.addEventListener("DOMContentLoaded", displayCart);
