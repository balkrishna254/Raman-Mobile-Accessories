let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartBox = document.getElementById("cartBox");
const totalBox = document.getElementById("totalPrice");

function renderCart() {
  cartBox.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartBox.innerHTML = "<p>Your cart is empty</p>";
    totalBox.innerText = "₹0";
    return;
  }

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    cartBox.innerHTML += `
      <div class="cart-card">
        <img src="${item.image}">
        <div>
          <h3>${item.name}</h3>
          <p>₹${item.price}</p>
          <p>Qty: ${item.qty}</p>
          <div class="cart-actions">
            <button onclick="changeQty(${index},1)">+</button>
            <button onclick="changeQty(${index},-1)">−</button>
            <button class="danger" onclick="removeItem(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  totalBox.innerText = "₹" + total;
}

function changeQty(i, change) {
  cart[i].qty += change;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();
if (!item.name || !item.price) return;