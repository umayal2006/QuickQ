// Generates human-readable order IDs like QQ-2026-08124.
// Not cryptographically unique on its own - paired with a uuid orderToken
// (see orderToken in the Order model) for the actual validation guarantee.
let counter = Math.floor(Math.random() * 900) + 100;

export const generateOrderId = (): string => {
  const year = new Date().getFullYear();
  counter += 1;
  const seq = String(counter).padStart(5, "0");
  return `QQ-${year}-${seq}`;
};
