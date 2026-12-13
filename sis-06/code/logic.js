import { validQuantity, validStock } from './validate.js';
export function checkStock(quantity, stock) {
  if (!validQuantity(quantity)) return 'INVALID QUANTITY';
  if (!validStock(stock)) return 'STOCK UNAVAILABLE';
  return Number(quantity) <= Number(stock) ? 'AVAILABLE' : 'NOT ENOUGH STOCK';
}
