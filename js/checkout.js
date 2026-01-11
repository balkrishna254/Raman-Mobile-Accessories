let cart = JSON.parse(localStorage.getItem("cart")) || [];
const summary = document.getElementById("orderSummary");

let total = 0;
cart.forEach(item => {
  total += item.price * item.qty;
  summary.innerHTML += `
    <p>${item.name} × ${item.qty} = ₹${item.price * item.qty}</p>
  `;
});

summary.innerHTML += `<hr><h3>Total: ₹${total}</h3>`;

function placeOrder() {
  if (
    document.getElementById("name").value === "" ||
    document.getElementById("mobile").value === "" ||
    document.getElementById("address").value === ""
  ) {
    alert("Please fill all details");
    return;
  }

  localStorage.removeItem("cart");
  alert("Order placed successfully!");
  window.location.href = "index.html";
}
