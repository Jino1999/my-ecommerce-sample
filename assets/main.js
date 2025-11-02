// assets/main.js

// Cart helper functions
function getCart() {
  try { return JSON.parse(localStorage.getItem('bloom_cart') || '[]'); }
  catch { return []; }
}

function setCart(cart) {
  localStorage.setItem('bloom_cart', JSON.stringify(cart));
}

// Update all cart counts
function updateCount() {
  const count = getCart().reduce((s, i) => s + (i.qty || 0), 0);
  document.querySelectorAll("#cart-count").forEach(el => el.textContent = count);
}
window.updateCount = updateCount; // global

// Add item to cart
function addToCart(id, qty = 1) {
  const cart = getCart();
  const idx = cart.findIndex(i => i.id === id.toString());
  if (idx > -1) cart[idx].qty += qty;
  else cart.push({ id: id.toString(), qty });
  setCart(cart);
  updateCount();
}

// Initialize global cart count on DOM ready
document.addEventListener('DOMContentLoaded', updateCount);
