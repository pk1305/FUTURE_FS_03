// ================= USER =================
const user = localStorage.getItem("user");

// ================= CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================= SAFE SELECTOR =================
function $(id) {
  return document.getElementById(id);
}

// ================= UPDATE CART COUNT =================
function updateCartCount() {
  const cartCount = $("cart-count");
  if (cartCount) {
    cartCount.innerText = cart.length;
  }
}

// ================= LOGIN / LOGOUT =================
function goLogin() {
  window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("cart");
  alert("Logged out successfully");
  window.location.href = "login.html";
}

// ================= AUTH BUTTON =================
const authBtn = $("auth-btn");
if (authBtn) {
  if (user) {
    authBtn.innerText = "Logout";
    authBtn.onclick = logout;
  } else {
    authBtn.innerText = "Login";
    authBtn.onclick = goLogin;
  }
}
// ================= DISPLAY USERNAME =================
if (user) {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks) {
    const userLi = document.createElement("li");
    userLi.innerText = `Hi, ${user}`;
    userLi.style.fontWeight = "bold";
    userLi.style.color = "#00ff6a";

    // Insert username before Login/Logout button
    navLinks.insertBefore(userLi, authBtn);
  }
}


// ================= ADD TO CART =================
function addToCart(product) {
  if (!user) {
    alert("Please login first");
    goLogin();
    return;
  }

  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(product.name + " added to cart!");
}


// ================= NAVIGATION =================
function goCart() {
  window.location.href = "cart.html";
}

function goHome() {
  window.location.href = "index.html";
}

// ================= DISPLAY CART =================
function displayCart() {
  const cartItems = $("cart-items");
  if (!cartItems) return;

  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty</p>";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <p>${item.name} - ₹${item.price}</p>
      <button onclick="removeItem(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
  });

  const totalDiv = document.createElement("h3");
  totalDiv.innerText = `Total: ₹${total}`;
  cartItems.appendChild(totalDiv);
}


// ================= REMOVE ITEM =================
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

// ================= INIT =================
updateCartCount();
displayCart();
// ================= CHECKOUT =================
function goCheckout() {
  window.location.href = "checkout.html";
}

function displayCheckout() {
  const checkoutItems = document.getElementById("checkout-items");
  if (!checkoutItems) return;

  checkoutItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    checkoutItems.innerHTML = "<p>Your cart is empty</p>";
    return;
  }

  cart.forEach(item => {
    total += item.price;

    const div = document.createElement("div");
    div.innerText = `${item.name} - ₹${item.price}`;
    checkoutItems.appendChild(div);
  });

  const totalDiv = document.createElement("h3");
  totalDiv.innerText = `Total Amount: ₹${total}`;
  checkoutItems.appendChild(totalDiv);
}


function placeOrder() {
  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "block";

  // Simulate payment processing
  setTimeout(() => {
    localStorage.removeItem("cart");
    if (loader) loader.style.display = "none";
    window.location.href = "success.html";
  }, 2000); // 2 seconds delay
}



displayCheckout();
