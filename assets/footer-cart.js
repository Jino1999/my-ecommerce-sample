// Year + shared cart-count init
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // update count (in case multiple header elements exist)
  updateCount();

  // some pages show cart-count in several spots; keep them updated
  const counts = document.querySelectorAll('#cart-count');
  const c = getCart().reduce((s, i) => s + (i.qty||0), 0);
  counts.forEach(el => el.textContent = c);
});
