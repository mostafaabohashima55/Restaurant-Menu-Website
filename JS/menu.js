// ✅ Menu page functionality

// const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";

let allItems = [];

// 🔹 تحميل المنتجات
async function loadMenuItems() {
  try {
    document.getElementById("loadingSpinner").classList.remove("d-none");

    const response = await axios.get(API_BASE_URL);
    allItems = response.data;

    displayItems(allItems);
    document.getElementById("loadingSpinner").classList.add("d-none");
  } catch (error) {
    console.error("❌ Error loading menu items:", error);
    showToast("Error loading menu items", "error");
    document.getElementById("loadingSpinner").classList.add("d-none");
  }
}

// 🔹 عرض المنتجات
function displayItems(items) {
  const container = document.getElementById("menuItems");

  if (!items || items.length === 0) {
    container.innerHTML = `
      <div class="col-12 text-center text-muted">
        No items found in the menu.
      </div>`;
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
        <div class="col-md-4 mb-4">
          <div class="card menu-card h-100 shadow-sm">
            <img src="${item.image || "Photos/default.jpg"}"
                 alt="${item.name || "Unnamed"}"
                 class="card-img-top"
                 style="height: 220px; object-fit: cover;">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${item.name || "Unnamed Dish"}</h5>
              <p class="category-badge mb-2">${item.category || "Uncategorized"}</p>
              <p class="card-text flex-grow-1">
                ${item.description ? item.description.substring(0, 80) : "No description available."}
              </p>
              <p class="price-display fw-bold">${formatPrice(item.price || 0)}</p>

              <div class="d-flex gap-2 mt-auto">
                <a href="details.html?id=${item.id}" class="btn btn-outline-primary flex-grow-1">
                  Details
                </a>
                <button class="btn btn-primary flex-grow-1 add-to-cart-btn"
                        data-id="${item.id}">
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>`
    )
    .join("");

  // ✅ بعد ما العناصر تتعرض، نربط الأزرار بدالة addToCart
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const id = e.target.getAttribute("data-id");
      const item = allItems.find((i) => i.id === id);
      if (item) {
        window.addToCart(item); // <-- دي الدالة الجلوبال من utils.js
      } else {
        showToast("Item not found!", "error");
      }
    });
  });
}

// 🔹 فلترة وترتيب
function filterAndSort() {
  let filtered = [...allItems];

  const searchTerm = document.getElementById("searchInput").value.toLowerCase();
  if (searchTerm) {
    filtered = filtered.filter(
      (item) =>
        item.name?.toLowerCase().includes(searchTerm) ||
        item.description?.toLowerCase().includes(searchTerm)
    );
  }

  const category = document.getElementById("categoryFilter").value;
  if (category) filtered = filtered.filter((item) => item.category === category);

  const sortBy = document.getElementById("sortFilter").value;
  if (sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);
  if (sortBy === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

  displayItems(filtered);
}

// 🔹 Events
document.getElementById("searchInput").addEventListener("input", filterAndSort);
document.getElementById("categoryFilter").addEventListener("change", filterAndSort);
document.getElementById("sortFilter").addEventListener("change", filterAndSort);

document.addEventListener("DOMContentLoaded", loadMenuItems);
