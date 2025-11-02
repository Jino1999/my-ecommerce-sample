// assets/cart.js
document.addEventListener('DOMContentLoaded', () => {
  const wrap = document.getElementById('cart-items');
  const emptyEl = document.getElementById('cart-empty');
  const summaryEl = document.getElementById('cart-summary');
  const totalEl = document.getElementById('cart-total');
  const checkoutBtn = document.getElementById('checkout');

  if (!wrap) return;

  function renderCart() {
    const cart = getCart();
    wrap.innerHTML = '';
    if (cart.length === 0) {
      emptyEl.style.display = 'block';
      summaryEl.classList.add('hidden');
      return;
    }

    emptyEl.style.display = 'none';
    summaryEl.classList.remove('hidden');

    let total = 0;
    cart.forEach(item => {
      const p = products.find(x => x.id === item.id) || { title: 'Unknown', price: 0, image: '' };
      total += p.price * item.qty;

      const el = document.createElement('div');
      el.className = 'flex items-center gap-4 border-b pb-4';
      el.innerHTML = `
        <img src="${p.image}" class="w-24 h-24 object-cover rounded" />
        <div class="flex-1">
          <div class="font-semibold">${p.title}</div>
          <div class="text-sm text-gray-500">₱${p.price} each</div>
        </div>
        <div class="flex items-center gap-2">
          <button data-id="${item.id}" class="decrease px-2 py-1 rounded border">-</button>
          <div class="px-3">${item.qty}</div>
          <button data-id="${item.id}" class="increase px-2 py-1 rounded border">+</button>
        </div>
        <div class="text-right font-semibold">₱${p.price * item.qty}</div>
      `;
      wrap.appendChild(el);
    });

    totalEl.textContent = '₱' + total;

    // attach handlers
    wrap.querySelectorAll('.increase').forEach(b => b.addEventListener('click', () => {
      addToCart(b.getAttribute('data-id'), 1);
      renderCart();
    }));
    wrap.querySelectorAll('.decrease').forEach(b => b.addEventListener('click', () => {
      const id = b.getAttribute('data-id');
      const c = getCart();
      const idx = c.findIndex(i => i.id === id);
      if (idx > -1) {
        c[idx].qty -= 1;
        if (c[idx].qty <= 0) c.splice(idx, 1);
        setCart(c);
        renderCart();
        updateCount();
      }
    }));
  }

  renderCart();

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert('Checkout is a demo — integrate a payment gateway for real payments.');
      localStorage.removeItem('bloom_cart');
      renderCart();
      updateCount();
    });
  }
});
