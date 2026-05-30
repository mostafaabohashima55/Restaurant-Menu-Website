// admin.js
// const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";

// Utility: Format price
function formatPrice(price) {
  if (!price) return "$0.00";
  return `$${Number(price).toFixed(2)}`;
}

// Utility: Toast notification
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-bg-${type === "error" ? "danger" : "success"} border-0 show`;
  toast.role = "alert";
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// Load all items to admin table
async function loadAdminItems() {
  try {
    const spinner = document.getElementById("loadingSpinner");
    spinner.classList.remove("d-none");

    const response = await axios.get(API_BASE_URL);
    const items = response.data;

    const container = document.getElementById("adminItems");
    container.innerHTML = items.length
      ? items
          .map(
            (item) => `
            <tr>
                <td><img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 4px;"></td>
                <td>${item.name}</td>
                <td>${formatPrice(item.price)}</td>
                <td>${item.category}</td>
                <td>
                    <a href="edit-item.html?id=${item.id}" class="btn btn-sm btn-warning me-1">Edit</a>
                    <button class="btn btn-sm btn-danger" onclick="deleteItem('${item.id}')">Delete</button>
                </td>
            </tr>
        `
          )
          .join("")
      : `<tr><td colspan="5" class="text-center text-muted py-3">No items found</td></tr>`;

    spinner.classList.add("d-none");
    document.getElementById("itemsTable").classList.remove("d-none");
  } catch (error) {
    console.error("Error loading admin items:", error);
    showToast("Error loading items", "error");
  }
}

// Delete item
async function deleteItem(itemId) {
  if (!confirm("Are you sure you want to delete this item?")) return;

  try {
    await axios.delete(`${API_BASE_URL}/${itemId}`);
    showToast("Item deleted successfully", "success");
    loadAdminItems(); // Reload after delete
  } catch (error) {
    console.error("Error deleting item:", error);
    showToast("Error deleting item", "error");
  }
}

// Ensure functions available globally (for inline onclick)
window.deleteItem = deleteItem;
window.loadAdminItems = loadAdminItems;

// Load when page ready
document.addEventListener("DOMContentLoaded", loadAdminItems);
