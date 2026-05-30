const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";

// ✅ Format price
function formatPrice(price) {
  const value = parseFloat(price);
  return isNaN(value) ? "$0.00" : `$${value.toFixed(2)}`;
}

// ✅ Show toast messages properly using Bootstrap's built-in Toast system
function showToast(message, type = "info") {
  const toastEl = document.getElementById("toast");
  const toastBody = toastEl.querySelector(".toast-body");

  toastBody.textContent = message;

  // Change color based on type
  toastEl.classList.remove("bg-success", "bg-danger", "bg-info");
  if (type === "success") toastEl.classList.add("bg-success", "text-white");
  else if (type === "error") toastEl.classList.add("bg-danger", "text-white");
  else toastEl.classList.add("bg-info", "text-white");

  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}

// ✅ Update cart badge in navbar
function updateCartBadge() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
  const badge = document.getElementById("cartBadge");
  if (badge) badge.textContent = totalItems;
}

// ✅ Add item to cart and store in localStorage
function addToCart(item) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find((cartItem) => cartItem.id === item.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
  showToast(`${item.name} added to cart!`, "success");
}

// ✅ Fetch and display featured dishes
async function loadFeaturedDishes() {
  try {
    console.log("Fetching items...");
    const response = await axios.get(API_BASE_URL);
    const items = response.data;

    const container = document.getElementById("featuredDishes");

    if (!items || items.length === 0) {
      container.innerHTML = `
        <div class="col-12 text-center text-muted">No featured dishes found.</div>
      `;
      return;
    }

    // Pick 3 random dishes to feature
    const featured = items.sort(() => Math.random() - 0.5).slice(0, 3);

    container.innerHTML = featured
      .map(
        (item) => `
        <div class="col-md-4 mb-4">
          <div class="card menu-card h-100 shadow-sm">
            <img src="${item.image}" alt="${item.name}" 
                 class="card-img-top" style="height: 220px; object-fit: cover;">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title fw-bold">${item.name}</h5>
              <p class="card-text flex-grow-1">${item.description?.substring(0, 100) || ""}...</p>
              <p class="price-display fw-bold text-primary">${formatPrice(item.price)}</p>
              <div class="btn-group w-100" role="group">
                <a href="details.html?id=${item.id}" class="btn btn-outline-primary btn-sm">Details</a>
                <button class="btn btn-primary btn-sm" 
                        onclick="addToCart({id:'${item.id}', name:'${item.name}', price:${item.price}, image:'${item.image}'})">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  } catch (error) {
    console.error("Error loading featured dishes:", error);
    showToast("Error loading featured dishes", "error");
  }
}

// ✅ Run everything after DOM loads
document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  loadFeaturedDishes();
});
