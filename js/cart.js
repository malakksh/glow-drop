// Cart state: every mist in the order it was added. Every 3rd mist is free.
const KEY = 'glowDropCart';
let cart;

function loadCart() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  let items = saved.items;
  if (!Array.isArray(items)) {   // convert a cart saved by the previous version
    items = IDS.flatMap(id => Array(Math.max(0, Math.floor(Number(saved.paid?.[id]) || 0))).fill(id))
      .concat(saved.free || []);
  }
  cart = { items: items.filter(id => IDS.includes(id)) };
}

const freeCount = () => Math.floor(cart.items.length / 3);
const paidCount = () => cart.items.length - freeCount();

function totals() {
  const subtotal = paidCount() * PRICE;     // free items are never charged
  const savings = freeCount() * PRICE;      // information only, not subtracted again
  const shipping = subtotal ? SHIPPING : 0;
  return { subtotal, savings, shipping, total: subtotal + shipping };
}

function saveCart() {
  try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  renderCart();
}

function changeQty(id, step) {
  if (step > 0) cart.items.push(id);
  for (let i = step; i < 0; i++) {
    const index = cart.items.lastIndexOf(id, paidCount() - 1);
    if (index > -1) cart.items.splice(index, 1);
  }
  saveCart();
}

function cartHTML() {
  if (!cart.items.length) return '<p class="empty">Your cart is empty. Pick a mist to start your glow.</p>';
  const paidItems = cart.items.slice(0, paidCount());
  const qty = id => paidItems.filter(item => item === id).length;
  const paid = IDS.filter(qty).map(id => `
    <div class="item">${img(id)}<div>
      <b>${PRODUCTS[id].name}</b><br><small>${PRICE} EGP each</small>
      <div class="qty">
        <button data-id="${id}" data-step="-1" aria-label="Decrease ${PRODUCTS[id].name}">−</button>
        <span>${qty(id)}</span>
        <button data-id="${id}" data-step="1" aria-label="Increase ${PRODUCTS[id].name}">+</button>
        <button data-id="${id}" data-step="${-qty(id)}" class="link">Remove</button>
      </div></div><b>${qty(id) * PRICE} EGP</b></div>`).join('');
  const free = cart.items.slice(paidCount()).map((id, n) => `
    <div class="item">${img(id)}<div>
      <b>${PRODUCTS[id].name}</b> <span class="badge">FREE</span><br><small>Quantity: 1</small>
      <select data-free="${paidCount() + n}" aria-label="Choose free mist">${options(id)}</select>
      <button class="link" data-remove="${paidCount() + n}">Remove</button>
    </div><div><s>${PRICE} EGP</s><br><b>0 EGP</b></div></div>`).join('');
  const t = totals();
  const hint = cart.items.length % 3 === 2 ? '<p class="banner">Add 1 more mist and it is FREE!</p>' : '';
  return `${paid}${free}${hint}<dl>
    <dt>Paid Products Subtotal</dt><dd>${t.subtotal} EGP</dd>
    <dt>Promotion Savings (already free)</dt><dd>${t.savings} EGP</dd>
    <dt>Shipping</dt><dd>${t.shipping} EGP</dd>
    <dt class="total">Final Total</dt><dd class="total">${t.total} EGP</dd></dl>`;
}

function renderCart() {
  const html = cartHTML();
  document.querySelectorAll('#drawerItems, #summary').forEach(el => el.innerHTML = html);
  const count = document.getElementById('count');
  if (count) count.textContent = cart.items.length;
  if (typeof renderButtons === 'function') renderButtons();
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-step]');
  if (b) changeQty(b.dataset.id, Number(b.dataset.step));
  const r = e.target.closest('[data-remove]');
  if (r) { cart.items.splice(Number(r.dataset.remove), 1); saveCart(); }
});
document.addEventListener('change', e => {
  if (e.target.dataset.free === undefined) return;
  cart.items[e.target.dataset.free] = e.target.value;
  saveCart();
});
// Keep open tabs and back-button pages in sync
['storage', 'pageshow'].forEach(type => window.addEventListener(type, () => { loadCart(); renderCart(); }));
loadCart();
