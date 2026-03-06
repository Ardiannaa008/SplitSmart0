import { useState } from "react";
import Modal from "../ui/Modal";

/**
 * CreateGroupModal
 *
 * Props:
 *  - open            {boolean}
 *  - onClose         {function}
 *  - onSave          {function(group)} — called with { name, members[] }
 *  - currentUserEmail {string}
 */
export default function CreateGroupModal({ open, onClose, onSave, currentUserEmail }) {
  const [name, setName]       = useState("");
  const [input, setInput]     = useState("");
  const [members, setMembers] = useState([]);
  const [err, setErr]         = useState("");

  const addMember = () => {
    const email = input.trim().toLowerCase();
    if (!email) return;
    if (!email.includes("@")) {
      setErr("Enter a valid email address."); return;
    }
    if (members.includes(email) || email === currentUserEmail.toLowerCase()) {
      setErr("This person is already added."); return;
    }
    setMembers((m) => [...m, email]);
    setInput("");
    setErr("");
  };

  const removeMember = (email) => setMembers((m) => m.filter((x) => x !== email));

  const handleSubmit = () => {
    if (!name.trim()) { setErr("Group name is required."); return; }
    onSave({ name: name.trim(), members });
    // Reset state
    setName(""); setMembers([]); setInput(""); setErr("");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <p className="font-display" style={{ fontSize: 22, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>
          Create Group
        </p>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>
          Invite people to start splitting expenses
        </p>
      </div>

      {/* Group name */}
      <div style={{ marginBottom: 14 }}>
        <label className="field-label">Group Name</label>
        <input
          className="input-field"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Weekend Trip, Apartment 4B"
        />
      </div>

      {/* Add members */}
      <div style={{ marginBottom: 14 }}>
        <label className="field-label">Add Members</label>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            className="input-field"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addMember()}
            placeholder="friend@email.com"
            style={{ flex: 1 }}
          />
          <button className="btn-primary" onClick={addMember} style={{ whiteSpace: "nowrap" }}>
            Add
          </button>
        </div>
      </div>

      {/* Member tags */}
      {members.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
          {members.map((m) => (
            <span key={m} className="tag">
              {m}
              <button
                onClick={() => removeMember(m)}
                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--purple-l)", fontSize: 15, lineHeight: 1, padding: 0 }}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Error */}
      {err && <p style={{ color: "#f87171", fontSize: 13, marginBottom: 12 }}>{err}</p>}

      {/* Actions */}
      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        <button className="btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
        <button className="btn-primary" onClick={handleSubmit} style={{ flex: 1 }}>Create Group</button>
      </div>
    </Modal>
  );
}
