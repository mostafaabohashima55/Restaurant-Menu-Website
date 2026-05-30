// const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";
console.log("API_BASE_URL:", API_BASE_URL);
async function loadItemForEdit() {
  const params = new URLSearchParams(window.location.search);
  const itemId = params.get("id");
  if (!itemId) return alert("Item not found!");

  try {
    // جلب بيانات المنتج الحالي
    const response = await axios.get(`${API_BASE_URL}/${itemId}`);
    const item = response.data;

    // عرض القيم القديمة في الفورم
    document.getElementById("itemName").value = item.name;
    document.getElementById("itemDescription").value = item.description;
    document.getElementById("itemPrice").value = item.price;
    document.getElementById("itemCategory").value = item.category;
    document.getElementById("itemIngredients").value = item.ingredients;

    // عرض الصورة الحالية
    const imagePreview = document.getElementById("imagePreview");
    imagePreview.src = item.image;
    imagePreview.style.display = "block";

    // حدث عند التعديل
    document.getElementById("itemForm").addEventListener("submit", async (e) => {
      e.preventDefault();

      const fileInput = document.getElementById("itemImage");
      const file = fileInput.files[0];

      // لو المستخدم ما اختارش صورة جديدة
      let imagePath = item.image;

      // لو اختار صورة جديدة
      if (file) {
        const fileName = file.name;
        imagePath = `./Photos/${fileName}`;
        console.log(`📸 Remember to place the new image in /Photos/${fileName}`);
      }

      const updatedItem = {
        name: document.getElementById("itemName").value,
        image: imagePath, // نرسل المسار فقط
        description: document.getElementById("itemDescription").value,
        price: Number(document.getElementById("itemPrice").value),
        category: document.getElementById("itemCategory").value,
        ingredients: document.getElementById("itemIngredients").value,
      };

      try {
        await axios.put(`${API_BASE_URL}/${itemId}`, updatedItem);
        alert("✅ Item updated successfully!");
        window.location.href = "admin.html";
      } catch (error) {
        console.error("❌ Error updating item:", error);
        alert("❌ Error updating item!");
      }
    });
  } catch (err) {
    console.error(err);
    alert("❌ Error loading item!");
  }
}

document.addEventListener("DOMContentLoaded", loadItemForEdit);
