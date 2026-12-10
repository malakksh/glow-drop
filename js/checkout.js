const GOVERNORATES = ['Cairo','Giza','Alexandria','Qalyubia','Dakahlia','Sharqia','Gharbia','Monufia','Beheira','Kafr El Sheikh','Damietta','Port Said','Ismailia','Suez','North Sinai','South Sinai','Faiyum','Beni Suef','Minya','Asyut','Sohag','Qena','Luxor','Aswan','Red Sea','New Valley','Matrouh'];
const form = document.getElementById('form');
GOVERNORATES.forEach(g => form.governorate.add(new Option(g, g)));

function check(field) {
  let error = field.value.trim() ? '' : 'This field is required.';
  if (!error && field.name === 'phone') {
    const number = field.value.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s-]/g, '');
    if (!/^(\+20|0020|0)1[0125]\d{8}$/.test(number)) error = 'Enter a valid Egyptian mobile number, e.g. 01012345678.';
  }
  field.nextElementSibling.textContent = error;
  field.setAttribute('aria-invalid', !!error);
  return !error;
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const fields = ['first', 'last', 'phone', 'governorate', 'address'].map(n => form.elements[n]);
  const invalid = fields.filter(f => !check(f));
  loadCart();
  renderCart();
  const message = !paidCount() ? 'Your cart is empty. Add a mist before ordering.' : '';
  document.getElementById('formError').textContent = message;
  if (invalid.length) return invalid[0].focus();
  if (message) return;
  cart = { items: [] };   // simulated order: clear the cart
  saveCart();
  form.reset();
  document.getElementById('checkout').hidden = true;
  document.getElementById('success').hidden = false;
  scrollTo(0, 0);
});
