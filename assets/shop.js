// assets/shop.js
document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('product-grid');
  if (!container) return;

  container.innerHTML = '';
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'bg-white p-0 rounded-lg overflow-hidden shadow group';

    card.innerHTML = `
      <a href="product.html?product=${p.id}" class="block overflow-hidden">
        <div class="relative">
          <img loading="lazy" src="${p.image}" alt="${p.title}" class="w-full h-48 object-cover group-hover:scale-105 transition-transform">
        </div>
      </a>
      <div class="p-4">
        <a href="product.html?product=${p.id}" class="font-semibold text-gray-900 block">${p.title}</a>
        <div class="flex items-center gap-2 mt-1">
          <div class="text-sm text-gray-500">${p.rating} ★</div>
          <div class="ml-auto text-lg font-bold">₱${p.price}</div>
        </div>
        <div class="mt-3">
          <button class="add-to-cart w-full py-2 px-3 rounded bg-brand text-white font-semibold" data-id="${p.id}">Add to Cart</button>
        </div>
      </div>
    `;
    container.appendChild(card);
  });

  // Add-to-cart button handlers
  container.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      addToCart(id, 1);
      btn.textContent = 'Added ✓';
      setTimeout(() => btn.textContent = 'Add to Cart', 900);
    });
  });
});
