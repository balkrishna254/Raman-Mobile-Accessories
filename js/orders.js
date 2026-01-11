let orders = JSON.parse(localStorage.getItem("orders")) || [];
let box = document.getElementById("orders");

orders.forEach(o=>{
  let div = document.createElement("div");
  div.className="order-box";
  div.innerHTML = <b>${o.date}</b>;
  o.items.forEach(i=>{
    div.innerHTML += <p>${i.name} - ₹${i.price}</p>;
  });
  box.appendChild(div);
});