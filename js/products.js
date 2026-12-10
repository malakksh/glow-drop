const PRICE = 800;
const SHIPPING = 80;
const PRODUCTS = {
  glow:    { name: 'GLOW', text: 'A sweet and romantic mist inspired by the delicate freshness of strawberries.' },
  fresh:   { name: 'FRESH', text: 'A refreshing fruity mist inspired by juicy blueberries and clean, fresh notes.' },
  radiate: { name: 'RADIATE', text: 'A bright and elegant mist inspired by the fresh, uplifting scent of grapefruit.' }
};
const IDS = Object.keys(PRODUCTS);
const img = id => `<img src="images/${id}.webp" alt="${PRODUCTS[id].name} face mist" loading="lazy">`;
const options = selected => IDS.map(id =>
  `<option value="${id}" ${id === selected ? 'selected' : ''}>${PRODUCTS[id].name}</option>`).join('');
