// ─── ID & date helpers ───────────────────────────────────────────────────────
export const uid   = () => Math.random().toString(36).slice(2, 9);
export const fmt   = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
export const today = () => new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });

// ─── Expense icon picker ─────────────────────────────────────────────────────
export const getIcon = (desc = "") => {
  const d = desc.toLowerCase();
  if (d.match(/food|dinner|lunch|pizza|restaurant|eat/)) return "🍔";
  if (d.match(/uber|taxi|car|transport|lyft/))           return "🚗";
  if (d.match(/grocer|market|supermarket/))              return "🛒";
  if (d.match(/trip|flight|hotel|travel|airbnb/))        return "✈️";
  if (d.match(/rent|apartment|house/))                   return "🏠";
  if (d.match(/drink|bar|beer|wine/))                    return "🍺";
  return "💸";
};

// ─── Group avatar gradient colours ──────────────────────────────────────────
export const GROUP_COLORS = [
  "linear-gradient(135deg,#7c3aed,#4f46e5)",
  "linear-gradient(135deg,#10b981,#0891b2)",
  "linear-gradient(135deg,#f43f5e,#ec4899)",
  "linear-gradient(135deg,#f59e0b,#ef4444)",
  "linear-gradient(135deg,#06b6d4,#6366f1)",
];

// ─── Balance engine ──────────────────────────────────────────────────────────
/**
 * Returns a map of { [personEmail]: netAmount }
 *   positive → they owe the current user
 *   negative → the current user owes them
 */
export function computeBalances(expenses, currentUserEmail) {
  const net = {};

  expenses.forEach(({ amount, paidBy, splitBetween }) => {
    if (!splitBetween?.length) return;
    const share = amount / splitBetween.length;

    splitBetween.forEach((person) => {
      if (person === paidBy) return; // payer doesn't owe themselves

      if (paidBy === currentUserEmail) {
        // We paid → they owe us
        net[person] = (net[person] || 0) + share;
      } else if (person === currentUserEmail) {
        // They paid → we owe them
        net[paidBy] = (net[paidBy] || 0) - share;
      }
    });
  });

  return net;
}
