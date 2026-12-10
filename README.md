# GLOW DROP
Frontend-only store (HTML, CSS, vanilla JS). Orders are simulated: nothing is sent or saved.

Run: `python -m http.server` in this folder, then open http://localhost:8000
(a local server keeps the cart reliably shared between pages).

Edit price and shipping in `js/products.js`. Every 3rd mist in the cart is free (`js/cart.js`).
Before launch: connect a real order service.
