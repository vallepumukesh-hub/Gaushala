// ─────────────────────────────────────────────
// UTILITY — formatPrice.js
// CO2: Pure function — same input always gives same output
// No side effects, no state, just a transformation
// ─────────────────────────────────────────────

export function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}
