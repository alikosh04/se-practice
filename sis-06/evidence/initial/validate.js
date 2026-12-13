export function validQuantity(raw) {
  const n = Number(raw);
  return Number.isFinite(n) && n >= 1 && n <= 100;
}
export function validStock(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 && n <= 100;
}
