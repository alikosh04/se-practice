export function validQuantity(raw) {
  const n = Number(raw);
  return Number.isInteger(n) && n >= 1 && n <= 100;
}
export function validStock(raw) {
  if (raw == null || String(raw).trim() === '') return false;
  const n = Number(raw);
  return Number.isInteger(n) && n >= 0 && n <= 100;
}
