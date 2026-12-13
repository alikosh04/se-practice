import { checkStock } from './logic.js';
const form = document.querySelector('form');
form.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#result').textContent = checkStock(form.quantity.value, form.stock.value);
});
