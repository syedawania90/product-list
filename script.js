
const products = [
  {
    name: "Oil",
    price: 200,
    image: "oil.webp",
    discount: 0.1,
  },
  {
    name: "Sugar",
    price: 200,
    image: "sugar.png",
    discount: 0,
  },
  {
    name: "Flour",
    price: 120,
    image: "flor.jpg",
    discount: 0,
  },
];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalSpan = document.getElementById("total");
const checkoutBtn = document.getElementById("checkout-btn");
const clearBtn = document.getElementById("clear-btn");

let cart = [];

// Display products dynamically
function displayProducts() {
  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.className = "product-card";

    let displayPrice = product.price;
    if (product.discount > 0) {
      displayPrice = product.price - product.price * product.discount;
    }

    div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>$${displayPrice.toFixed(2)}</p>
            <button onclick="addToCart(${index})">Add to Cart</button>
        `;
    productList.appendChild(div);
  });
}

// Add product to cart
function addToCart(index) {
  const product = products[index];
  let price = product.price;
  if (product.discount > 0) {
    price = price - price * product.discount;
  }

  const existing = cart.find((item) => item.name === product.name);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ name: product.name, price: price, quantity: 1 });
  }
  updateCart();
}

// Update cart display
function updateCart() {
  cartItems.innerHTML = "";
  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty.</p>";
    totalSpan.textContent = "0.00";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    const p = document.createElement("p");
    p.innerHTML = `${item.name} x${item.quantity} - $${(
      item.price * item.quantity
    ).toFixed(2)}
        <span class="remove-btn" onclick="removeItem(${index})">Remove</span>`;
    cartItems.appendChild(p);
    total += item.price * item.quantity;
  });

  totalSpan.textContent = total.toFixed(2);
}

// Remove item from cart
function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

// Checkout button
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty!");
  } else {
    alert("Thank you for your purchase!");
    cart = [];
    updateCart();
  }
});

// Clear cart button
clearBtn.addEventListener("click", () => {
  cart = [];
  updateCart();
});

// Initialize product list
displayProducts();
