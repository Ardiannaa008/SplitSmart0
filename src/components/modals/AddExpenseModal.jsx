import { useState, useEffect } from "react";
import Modal from "../ui/Modal";
import { uid, fmt, today } from "../../utils/helpers";

/**
 * AddExpenseModal
 *
 * Props:
 *  - open             {boolean}
 *  - onClose          {function}
 *  - onSave           {function(expense)}
 *  - groups           {Array}  — list of group objects
 *  - currentUserEmail {string}
 */
export default function AddExpenseModal({ open, onClose, onSave, groups, currentUserEmail }) {
  const [desc, setDesc]       = useState("");
  const [amount, setAmount]   = useState("");
  const [groupId, setGroupId] = useState(groups[0]?.id || "");
  const [paidBy, setPaidBy]   = useState(currentUserEmail);
  const [err, setErr]         = useState("");

  // Keep groupId in sync when groups list changes
  useEffect(() => {
    if (groups.length && !groupId) setGroupId(groups[0].id);
  }, [groups]);

  const selectedGroup = groups.find((g) => g.id === groupId);
  const allMembers    = selectedGroup ? [currentUserEmail, ...selectedGroup.members] : [currentUserEmail];
  const share         = amount && allMembers.length ? parseFloat(amount) / allMembers.length : 0;

  const handleSubmit = () => {
    if (!desc.trim()) { setErr("Description is required."); return; }
    const amt = parseFloat(amount);
    if (!amt || amt <= 0) { setErr("Enter a valid amount."); return; }
    if (!groupId)         { setErr("Select a group."); return; }

    onSave({
      id:           uid(),
      desc:         desc.trim(),
      amount:       amt,
      groupId,
      paidBy,
      date:         today(),
      splitBetween: allMembers,
    });

    setDesc(""); setAmount(""); setErr("");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <p className="font-display" style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>
          Add Expense
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>Split a cost with your group</p>
      </div>

      {/* Description */}
      <div style={{ marginBottom: 14 }}>
        <label className="field-label">Description</label>
        <input
          className="input-field"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="e.g. Dinner, Groceries, Uber"
        />
      </div>

      {/* Amount */}
      <div style={{ marginBottom: 14 }}>
        <label className="field-label">Amount (USD)</label>
        <input
          className="input-field"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
        />
      </div>

      {/* Group picker */}
      <div style={{ marginBottom: 14 }}>
        <label className="field-label">Group</label>
        <select
          className="input-field"
          value={groupId}
          onChange={(e) => setGroupId(e.target.value)}
        >
          {groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>

      {/* Paid by */}
      <div style={{ marginBottom: 16 }}>
        <label className="field-label">Paid by</label>
        <select
          className="input-field"
          value={paidBy}
          onChange={(e) => setPaidBy(e.target.value)}
        >
          {allMembers.map((m) => (
            <option key={m} value={m}>{m === currentUserEmail ? "You" : m}</option>
          ))}
        </select>
      </div>

      {/* Per-person preview */}
      {share > 0 && (
        <div style={{ background: "rgba(124,58,237,0.08)", border: "1px solid rgba(124,58,237,0.18)", borderRadius: 10, padding: "10px 16px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, color: "var(--muted)" }}>Each person pays</span>
          <span className="font-display" style={{ fontSize: 16, fontWeight: 800, color: "var(--purple-l)" }}>{fmt(share)}</span>
        </div>
      )}

      {/* Error */}
      {err && <p style={{ color: "#f87171", fontSize: 13, marginBottom: 12 }}>{err}</p>}

      {/* Actions */}
      <div style={{ display: "flex", gap: 10 }}>
        <button className="btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-primary" onClick={handleSubmit} style={{ flex: 1 }}>Add Expense</button>
      </div>
    </Modal>
  );
}
