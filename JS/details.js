// // Details page functionality

// const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";

// // تحميل تفاصيل المنتج
// async function loadItemDetails() {
//   try {
//     const params = new URLSearchParams(window.location.search);
//     const itemId = params.get("id");

//     if (!itemId) {
//       showToast("Item not found", "error");
//       return;
//     }

//     // جلب بيانات المنتج
//     const response = await axios.get(`${API_BASE_URL}/${itemId}`);
//     const item = response.data;

//     // عرض البيانات في الصفحة
//     document.getElementById("itemImage").src = item.image || "Photos/default.jpg";
//     document.getElementById("itemImage").alt = item.name;
//     document.getElementById("itemName").textContent = item.name;
//     document.getElementById("itemCategory").textContent = `Category: ${item.category || "Uncategorized"}`;
//     document.getElementById("itemPrice").textContent = formatPrice(item.price || 0);
//     document.getElementById("itemDescription").textContent = item.description || "No description available.";

//     // عرض المكونات (لو موجودة)
//     const ingredientsList = document.getElementById("itemIngredients");
//     if (item.ingredients) {
//       const ingredients = item.ingredients.split(",").map((ing) => ing.trim());
//       ingredientsList.innerHTML = ingredients.map((ing) => `<li>${ing}</li>`).join("");
//     } else {
//       ingredientsList.innerHTML = "<li>No ingredients listed.</li>";
//     }

//     // زر إضافة للسلة
//     document.getElementById("addToCartBtn").onclick = () => {
//       addToCart({
//         id: item.id,
//         name: item.name,
//         price: item.price,
//         image: item.image,
//       });
//     };

//     // إظهار المحتوى بعد التحميل
//     document.getElementById("loadingSpinner").classList.add("d-none");
//     document.getElementById("itemDetails").classList.remove("d-none");
//   } catch (error) {
//     console.error("❌ Error loading item details:", error);
//     showToast("Error loading item details", "error");
//   }
// }

// document.addEventListener("DOMContentLoaded", loadItemDetails);


// ✅ Details Page Logic

async function loadItemDetails() {
  try {
    const params = new URLSearchParams(window.location.search);
    const itemId = params.get("id");

    if (!itemId) {
      showToast("Item not found", "error");
      return;
    }

    const response = await axios.get(`${API_BASE_URL}/${itemId}`);
    const item = response.data;

    // Fill data in the page
    document.getElementById("itemImage").src = item.image || "Photos/no-image.png";
    document.getElementById("itemName").textContent = item.name || "Unnamed";
    document.getElementById("itemCategory").textContent = `Category: ${item.category || "Uncategorized"}`;
    document.getElementById("itemPrice").textContent = formatPrice(item.price);
    document.getElementById("itemDescription").textContent = item.description || "No description provided.";

    const ingredientsList = document.getElementById("itemIngredients");
    if (item.ingredients) {
      ingredientsList.innerHTML = item.ingredients
        .split(",")
        .map((ing) => `<li>${ing.trim()}</li>`)
        .join("");
    } else {
      ingredientsList.innerHTML = "<li>No ingredients listed.</li>";
    }

    // Add to cart button
    document.getElementById("addToCartBtn").onclick = () => {
      addToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
      });
    };

    // Show content
    document.getElementById("loadingSpinner").classList.add("d-none");
    document.getElementById("itemDetails").classList.remove("d-none");
  } catch (error) {
    console.error("❌ Error loading item details:", error);
    showToast("Error loading item details", "error");
  }
}

document.addEventListener("DOMContentLoaded", loadItemDetails);
