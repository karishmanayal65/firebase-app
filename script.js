let cart = [];
let total = 0;

function addToCart(itemName, itemPrice) {
  cart.push({ name: itemName, price: itemPrice });
  total += itemPrice;
  updateCart();
}

function updateCart() {
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - ₹${item.price}`;
    cartList.appendChild(li);
  });
  document.getElementById('total').textContent = total;
}

function placeOrder() {
  const name = document.getElementById('name').value;
  if (!name || cart.length === 0) {
    alert("Please enter your name and add at least one item to the cart.");
    return;
  }

  db.collection("orders").add({
    name: name,
    items: cart,
    total: total,
    timestamp: firebase.firestore.FieldValue.serverTimestamp()
  })
  .then(() => {
    alert("Order placed successfully!");
    cart = [];
    total = 0;
    updateCart();
    document.getElementById('name').value = '';
  })
  .catch((error) => {
    console.error("Error placing order: ", error);
  });
}
