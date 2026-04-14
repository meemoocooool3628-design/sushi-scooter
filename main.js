  // ================= ANIMATION =================
  function revealOnScroll() {
    const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .card");

    elements.forEach(el => {
      const top = el.getBoundingClientRect().top;

      if (top < window.innerHeight - 80) {
        el.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  window.addEventListener("load", revealOnScroll);

  // ================= CART =================
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  // ================= POPUP =================
  let selectedItem = null;

  function openQuantityPopup(name, price, btn) {
    selectedItem = { name, price, btn };

    document.getElementById("qtyInput").value = 1;
    document.getElementById("qtyPopup").classList.add("active");
  }

  function closeQuantityPopup() {
    document.getElementById("qtyPopup").classList.remove("active");
  }

  // 🔥 event مرة واحدة بس
  document.addEventListener("DOMContentLoaded", () => {
    const confirmBtn = document.getElementById("confirmAdd");

    if (confirmBtn) {
      confirmBtn.onclick = function () {
        if (!selectedItem) return;

        const qty = parseInt(document.getElementById("qtyInput").value) || 1;

        addToCart(selectedItem.name, selectedItem.price, selectedItem.btn, qty);

        closeQuantityPopup();
        showToast("✔️ Added to cart");

        selectedItem = null;
      };
    }
  });

  // ================= ADD TO CART =================
  function addToCart(name, price, btn = null, quantity = 1) {

    // animation (optimized 🔥)
    if (btn) {
      const img = btn.closest(".card")?.querySelector("img");
      const cartIcon = document.querySelector(".cart-icon");

      if (img && cartIcon) {
        const flyingImg = img.cloneNode(true);
        flyingImg.classList.add("flying-img");

        const imgRect = img.getBoundingClientRect();
        const cartRect = cartIcon.getBoundingClientRect();

        flyingImg.style.top = imgRect.top + "px";
        flyingImg.style.left = imgRect.left + "px";

        document.body.appendChild(flyingImg);

        requestAnimationFrame(() => {
          flyingImg.style.top = cartRect.top + "px";
          flyingImg.style.left = cartRect.left + "px";
          flyingImg.style.width = "20px";
          flyingImg.style.height = "20px";
          flyingImg.style.opacity = "0.5";
        });

        setTimeout(() => flyingImg.remove(), 700);
      }
    }

    // add to cart
    const existing = cart.find(item => item.name === name);

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ name, price, quantity });
    }

    updateCart();

    const icon = document.querySelector(".cart-icon");
    if (icon) {
      icon.classList.add("shake");
      setTimeout(() => icon.classList.remove("shake"), 300);
    }

    showToast("Added to cart ✅");
  }

  // ================= CART ACTIONS =================
  function increaseQty(index) {
    cart[index].quantity++;
    updateCart();
  }

  function decreaseQty(index) {
    if (cart[index].quantity > 1) {
      cart[index].quantity--;
    } else {
      cart.splice(index, 1);
    }
    updateCart();
  }

  function toggleCart() {
    const cartPopup = document.getElementById("cartPopup");
    const icon = document.querySelector(".cart-icon");

    cartPopup.classList.toggle("active");

    if (icon) {
      icon.style.display = cartPopup.classList.contains("active") ? "none" : "block";
    }
  }

  // ================= UPDATE CART =================
  function updateCart() {
    const container = document.getElementById("cart-items");
    const count = document.getElementById("cart-count");

    if (!container) return;

    let total = 0;
    let html = "";

    cart.forEach((item, index) => {
      const priceNum = parseInt(item.price);
      total += priceNum * item.quantity;

      html += `
        <div class="cart-item">
          <div class="cart-info">
            <h4>${item.name}</h4>
            <p>${item.price}</p>
          </div>

          <div class="cart-controls">
            <button onclick="decreaseQty(${index})">-</button>
            <span>${item.quantity}</span>
            <button onclick="increaseQty(${index})">+</button>
          </div>
        </div>
      `;
    });

    html += `<div class="cart-total">Total: ${total} جنيه</div>`;

    container.innerHTML = html;
    count.innerText = cart.length;

    localStorage.setItem("cart", JSON.stringify(cart));
  }

  // ================= TOAST =================
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.innerText = msg;
    toast.classList.add("show");

    setTimeout(() => {
      toast.classList.remove("show");
    }, 2000);
  }

  // ================= WHATSAPP =================
  function sendToWhatsApp() {

    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const name = document.getElementById("custName").value;
    const phoneUser = document.getElementById("custPhone").value;
    const address = document.getElementById("custAddress").value;

    if (!name || !phoneUser || !address) {
      alert("Please fill all your data!");
      return;
    }

    const phone = "201110982143";

    let total = 0;
    let message = `🛒 New Order\n\n`;

    message += `👤 Name: ${name}\n`;
    message += `📞 Phone: ${phoneUser}\n`;
    message += `📍 Address: ${address}\n\n`;

    message += "Order Details:\n";

    cart.forEach(item => {
      const priceNum = parseInt(item.price);
      total += priceNum * item.quantity;

      message += `- ${item.name} (${item.quantity}) = ${priceNum * item.quantity} جنيه\n`;
    });

    message += `\n💰 Total: ${total} جنيه`;

    const encodedMessage = encodeURIComponent(message);

    // 🔥 التطبيق
    const appUrl = `whatsapp://send?phone=${phone}&text=${encodedMessage}`;

    // 🌐 الويب
    const webUrl = `https://wa.me/${phone}?text=${encodedMessage}`;

    // حاول يفتح التطبيق
    window.location.href = appUrl;

    // لو مفيش واتساب → يفتح الويب
    setTimeout(() => {
      window.open(webUrl, "_blank");
    }, 700);
  }

  // ================= DATA (متلمستش ✅) =================

  // specialist
  const specialistData = [
    { name: "Classic beef", price: "150 جنيه", img: "assets/Classic beef chow mein with stir-fried noodles, tender beef, and crisp veggies, all tossed in a savory soy-based sauce for a satisfying dish_.jfif" },
    { name: "Tuna Roll", price: "17 جنيه", img: "assets/download (6).jfif" },
    { name: "Fried Sushi", price: "14 جنيه", img: "assets/California Crunch Roll Sushi.jfif" }
  ];

  // menu
  const menuData = [
    { name: "Sushi", img: "assets/download (2).jfif", link: "sushi.html" },
    { name: "Sauces", img: "assets/The 9 Best Dipping Sauces for Calamari.jfif", link: "sauces.html" },
    { name: "Meals", img: "assets/Japanese Yaki Udon (Stir-Fried Udon Noodles).jfif", link: "meals.html" }
  ];

  // sushi
  const sushiMenu = [
    { name: "Salmon Nigiri", price: "14 جنيه", img: "assets/5 Healthy Meals That Help Keep Your Skin Clear and Acne-Free.jfif", desc: "Fresh salmon over rice" },
    { name: "Roll ", price: "12 جنيه", img: "assets/Gerookte zalm en avocado sushi.jfif", desc: "Fresh salmon over rice" }, 
    { name: "smoked salmon ", price: "15 جنيه", img: "assets/download (6).jfif", desc: "salmon" },
    { name: "fried ", price: "13 جنيه", img: "assets/download (3).jfif", desc: "fried" }, 
    { name: "super crunch ", price: "14 جنيه", img: "assets/_горячие роллы в панировке, с зажаристой корочкой, с красной рыбой и авокадо.jfif", desc: "fried" }
  ];

  // sauces
  const saucesMenu = [
    { name: "Soy Sauce", price: "20 جنيه", img: "assets/Sushi vs_ Sashimi (Difference Between Sushi and___.jfif", desc: "Classic soy sauce" },
    { name: "siracha", price: "25 جنيه", img: "assets/Sauce au piment, Sriracha - 430 ml.jfif", desc: "Sweet sauce" },
    { name: "Teriyaki", price: "25 جنيه", img: "assets/Eel Sauce Recipe - BluntCook.jfif", desc: "Sweet sauce" },
    { name: "Ginger", price: "25 جنيه", img: "assets/Pickled Ginger.jfif", desc: "" },
    { name: "Spicy Mayo", price: "25 جنيه", img: "assets/Homemade Sriracha Mayo (Spicy Mayo) – Creamy, Tangy, and Fiery Goodness!.jfif", desc: "Hot sauce" }
  ];

  // meals
  const mealsMenu = [
    { name:"Beef meal", price: "180 جنيه", img: "assets/Classic beef chow mein with stir-fried noodles, tender beef, and crisp veggies, all tossed in a savory soy-based sauce for a satisfying dish_.jfif", desc: "Grilled beef" },
    { name: "Shrimp Noodles", price: "185 جنيه", img: "assets/Best Stir Fried Udon Noodles.jfif", desc: "Noodles" },
    { name: "Chiken meal", price: "165 جنيه", img: "assets/Quick Lunch Ideas with Chinese Food Recipes.jfif", desc: "rice with chiken" },
    { name: "Vegetables meal", price: "130 جنيه", img: "assets/Japanese Yaki Udon (Stir-Fried Udon Noodles).jfif", desc: "Noodles" }
  ];

  // ================= RENDER =================
  function renderCards(data, sectionId, isLink = false) {
    const section = document.getElementById(sectionId);
    if (!section) return;

    const cards = data.map(item => `
      <div class="card reveal">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        ${item.desc ? `<span class="desc">${item.desc}</span>` : ""}
        ${item.price ? `<p>${item.price}</p>` : ""}
        ${
          isLink
            ? `<a href="${item.link}" class="card-btn">Show Menu</a>`
            : `<button onclick="openQuantityPopup('${item.name}', '${item.price}', this)">Add to Cart</button>`
        }
      </div>
    `).join("");

    section.innerHTML = cards;
    revealOnScroll();
  }

  // ================= RUN =================
  renderCards(specialistData, "specialist");
  renderCards(menuData, "menu", true);
  renderCards(sushiMenu, "sushimenu");
  renderCards(saucesMenu, "saucesMenu");
  renderCards(mealsMenu, "mealsMenu");

  updateCart();