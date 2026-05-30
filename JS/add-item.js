// const API_BASE_URL = "https://68fc403b96f6ff19b9f49af0.mockapi.io/api/dal3ker4ak/items";

document.getElementById("itemForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const fileInput = document.getElementById("itemImage");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please select an image first!");
    return;
  }

  // ناخد اسم الصورة اللي المستخدم اختارها
  const fileName = file.name;
  const imagePath = `./Photos/${fileName}`;

  const item = {
    name: document.getElementById("itemName").value,
    image: imagePath, // نرسل المسار فقط
    description: document.getElementById("itemDescription").value,
    price: Number(document.getElementById("itemPrice").value),
    category: document.getElementById("itemCategory").value,
    ingredients: document.getElementById("itemIngredients").value,
  };

  try {
    await axios.post(API_BASE_URL, item);
    alert("✅ Item added successfully!");
    console.log(`📸 Remember to place the image in /Photos/${fileName}`);
    window.location.href = "admin.html";
  } catch (error) {
    console.error("❌ Error adding item:", error);
    alert("❌ Error adding item! Check console.");
  }
});
