import Modal from "../ui/Modal";
import { fmt } from "../../utils/helpers";

/**
 * SettleModal
 *
 * Props:
 *  - open       {boolean}
 *  - onClose    {function}
 *  - settlement {object|null} — { to: string, amount: number }
 *  - onConfirm  {function(settlement)}
 */
export default function SettleModal({ open, onClose, settlement, onConfirm }) {
  if (!settlement) return null;

  const handleConfirm = () => {
    onConfirm(settlement);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{ width: 54, height: 54, background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px", fontSize: 22 }}>
          ✅
        </div>
        <p className="font-display" style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>
          Settle Up
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>Mark this balance as paid</p>
      </div>

      {/* Amount summary */}
      <div style={{ background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: 14, padding: "22px", textAlign: "center", marginBottom: 22 }}>
        <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.07em", fontWeight: 600 }}>
          You pay
        </p>
        <p className="font-display" style={{ fontSize: 36, fontWeight: 800, color: "var(--green-l)", marginBottom: 6 }}>
          {fmt(settlement.amount)}
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          to <strong style={{ color: "var(--text)" }}>{settlement.to}</strong>
        </p>
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button
          onClick={handleConfirm}
          style={{ flex: 1, background: "var(--green)", color: "#fff", fontWeight: 700, borderRadius: 10, padding: "11px 20px", fontSize: 14, border: "none", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", transition: "all .18s" }}
          onMouseOver={(e) => e.currentTarget.style.background = "#059669"}
          onMouseOut={(e)  => e.currentTarget.style.background = "var(--green)"}
        >
          Confirm Payment
        </button>
      </div>
    </Modal>
  );
}
