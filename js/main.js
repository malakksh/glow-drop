const $ = s => document.querySelector(s);

$('#nav').innerHTML = `
  <p class="promo">BUY 2 GET 1 FREE!!</p>
  <div class="bar">
    <a href="index.html" class="brand"><img src="images/logo-transparent.webp" alt="Glow Drop"></a>
    <nav id="menu">
      <a href="index.html">Home</a><a href="about.html">About</a><a href="about.html#shop">Shop All</a><a href="checkout.html">Checkout</a>
    </nav>
    <button id="openCart" aria-label="Open cart"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i><span id="count">0</span></button>
    <button id="burger" aria-label="Menu" aria-expanded="false">☰</button>
  </div>`;

$('#footer').innerHTML = `
  <img src="images/logo-transparent.webp" alt="Glow Drop logo">
  <h3>GLOW DROP</h3><p>A Little Mist. A Lot of Glow.</p><p>Hydrating face mists for your everyday moment of freshness.</p>
  <p class="footer-links"><a href="about.html#shop">Shop All</a><a href="about.html">About</a><a href="checkout.html">Checkout</a></p>
  <p class="social"><a href="https://www.instagram.com/glow.wdrop?fqnt=MTVjMW95NHU2OWE5bg%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram" aria-hidden="true"></i></a></p>
  <small>© ${new Date().getFullYear()} Glow Drop. All rights reserved.</small>`;

document.body.insertAdjacentHTML('beforeend', `
  <div id="overlay"></div>
  <aside id="drawer" aria-label="Shopping cart">
    <button id="closeCart" class="link">Close ✕</button><h3>Your Cart</h3><div id="drawerItems"></div>
    <a href="checkout.html" class="btn">Proceed to Checkout</a><button id="continue" class="link">Continue Shopping</button>
  </aside><div id="toast" role="status"></div>`);

const openCart = open => document.body.classList.toggle('cart-open', open);
$('#openCart').onclick = () => openCart(true);
['#closeCart', '#continue', '#overlay'].forEach(s => $(s).onclick = () => openCart(false));
document.addEventListener('keydown', e => e.key === 'Escape' && openCart(false));

const menu = open => { $('#nav').classList.toggle('open', open); $('#burger').setAttribute('aria-expanded', open); };
$('#burger').onclick = () => menu(!$('#nav').classList.contains('open'));
$('#menu').onclick = () => menu(false);

let timer;
function toast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => $('#toast').classList.remove('show'), 2500);
}

// Product card buttons always reflect the shared cart (called by renderCart)
const confirming = new Set();
function renderButtons() {
  document.querySelectorAll('.buy').forEach(box => {
    const id = box.dataset.id;
    const quantity = cart.items.filter(item => item === id).length;
    const added = quantity > 0 && confirming.has(id);
    const add = box.querySelector('.add');
    const stepper = box.querySelector('.stepper');
    const hadFocus = box.contains(document.activeElement);
    add.hidden = quantity > 0 && !added;
    stepper.hidden = !quantity || added;
    add.classList.toggle('added', added);
    add.innerHTML = added ? '<i class="fa-solid fa-check" aria-hidden="true"></i> ADDED!' : 'ADD TO CART';
    stepper.querySelector('span').textContent = quantity;
    if (hadFocus && document.activeElement.closest('[hidden]')) {
      (stepper.hidden ? add : stepper.lastElementChild).focus();
    }
  });
}

if ($('#products')) {
  $('#products').innerHTML = IDS.map(id => `
    <article class="card ${id} reveal">${img(id)}<h3>${PRODUCTS[id].name}</h3><p>${PRODUCTS[id].text}</p>
    <b>${PRICE} EGP</b>
    <div class="buy" data-id="${id}">
      <button class="btn add" data-add="${id}">ADD TO CART</button>
      <div class="btn stepper" hidden>
        <button data-card="-1" aria-label="Decrease ${PRODUCTS[id].name}">−</button>
        <span aria-live="polite"></span>
        <button data-card="1" aria-label="Increase ${PRODUCTS[id].name}">+</button>
      </div>
    </div></article>`).join('');
  $('#products').onclick = e => {
    const button = e.target.closest('[data-add], [data-card]');
    if (!button) return;
    const id = button.closest('.buy').dataset.id;
    if (button.dataset.add) {
      if (confirming.has(id)) return;
      confirming.add(id);            // show the green "ADDED!" state first
      changeQty(id, 1);
      toast(`${PRODUCTS[id].name} added to your cart ✨`);
      setTimeout(() => { confirming.delete(id); renderButtons(); }, 1100);
    } else if (button.dataset.card === '1') {
      changeQty(id, 1);
    } else {
      cart.items.splice(cart.items.lastIndexOf(id), 1);   // remove one, paid or free
      saveCart();
    }
  };
}
renderCart();
