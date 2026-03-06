import { useState } from "react";
import { fmt, getIcon, GROUP_COLORS, computeBalances } from "../../utils/helpers";

/**
 * GroupsView
 *
 * Props:
 *  - user         {object} — Firebase user ({ email })
 *  - groups       {Array}
 *  - expenses     {Array}
 *  - onNewGroup   {function}
 *  - onNewExpense {function}
 */
export default function GroupsView({ user, groups, expenses, onNewGroup, onNewExpense }) {
  const [selectedId, setSelectedId] = useState(null);
  const me = user.email;

  const selectedGroup = groups.find((g) => g.id === selectedId);

  // ── Group detail view ──────────────────────────────────────────────────────
  if (selectedId && selectedGroup) {
    const groupExpenses = expenses.filter((e) => e.groupId === selectedId);
    const allMembers    = [me, ...selectedGroup.members];
    const net           = computeBalances(groupExpenses, me);
    const colorIndex    = groups.indexOf(selectedGroup);

    return (
      <div className="fade-up">
        {/* Back button */}
        <button
          onClick={() => setSelectedId(null)}
          style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "var(--muted)", background: "none", border: "none", cursor: "pointer", marginBottom: 24, padding: 0, fontFamily: "'DM Sans',sans-serif", transition: "color .15s" }}
          onMouseOver={(e) => e.currentTarget.style.color = "var(--text)"}
          onMouseOut={(e)  => e.currentTarget.style.color = "var(--muted)"}
        >
          ← Back to Groups
        </button>

        {/* Group header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26, flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 46, height: 46, background: GROUP_COLORS[colorIndex % GROUP_COLORS.length], borderRadius: 13, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#fff" }}>
              {selectedGroup.name[0].toUpperCase()}
            </div>
            <div>
              <h2 className="font-display" style={{ fontSize: 26, fontWeight: 800, color: "var(--text)", marginBottom: 3 }}>
                {selectedGroup.name}
              </h2>
              <p style={{ fontSize: 13, color: "var(--muted)" }}>
                {allMembers.length} members · {groupExpenses.length} expenses
              </p>
            </div>
          </div>
          <button className="btn-primary" onClick={onNewExpense}>+ Add Expense</button>
        </div>

        {/* Detail grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 20 }}>

          {/* Expenses list */}
          <div className="card" style={{ padding: 24 }}>
            <p className="font-display" style={{ fontSize: 17, fontWeight: 700, color: "var(--text)", marginBottom: 18 }}>Expenses</p>

            {groupExpenses.length === 0 ? (
              <div className="card-inner" style={{ padding: 24, textAlign: "center" }}>
                <p style={{ fontSize: 13, color: "var(--muted)" }}>No expenses in this group yet.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[...groupExpenses].reverse().map((exp) => {
                  const paidByMe = exp.paidBy === me;
                  const share    = exp.amount / exp.splitBetween.length;
                  return (
                    <div key={exp.id} className="expense-row">
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 38, height: 38, background: "rgba(124,58,237,0.12)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>
                          {getIcon(exp.desc)}
                        </div>
                        <div>
                          <p style={{ fontWeight: 600, color: "var(--text)", fontSize: 14, marginBottom: 2 }}>{exp.desc}</p>
                          <p style={{ fontSize: 12, color: "var(--muted)" }}>
                            Paid by {paidByMe ? "you" : exp.paidBy} · {exp.date}
                          </p>
                        </div>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <p className="font-display" style={{ fontWeight: 700, color: "var(--text)", marginBottom: 2 }}>{fmt(exp.amount)}</p>
                        <p style={{ fontSize: 11, color: paidByMe ? "var(--green-l)" : "#fda4af" }}>
                          {paidByMe
                            ? `lent ${fmt(share * (exp.splitBetween.length - 1))}`
                            : `owe ${fmt(share)}`}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar: members + balances */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Members */}
            <div className="card" style={{ padding: 20 }}>
              <p className="font-display" style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 14 }}>Members</p>
              <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                {allMembers.map((m, i) => (
                  <div key={m} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 30, height: 30, background: GROUP_COLORS[i % GROUP_COLORS.length], borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>
                      {m[0].toUpperCase()}
                    </div>
                    <span style={{ fontSize: 13, color: "var(--text)" }}>{m === me ? "You" : m}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Balances */}
            <div className="card" style={{ padding: 20 }}>
              <p className="font-display" style={{ fontSize: 15, fontWeight: 700, color: "var(--text)", marginBottom: 14 }}>Balances</p>
              {Object.keys(net).filter((k) => Math.abs(net[k]) > 0.001).length === 0 ? (
                <p style={{ fontSize: 13, color: "var(--muted)" }}>All settled up! 🎉</p>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {Object.entries(net)
                    .filter(([, v]) => Math.abs(v) > 0.001)
                    .map(([person, amount]) => (
                      <div key={person} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 12, color: "var(--muted)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginRight: 8 }}>
                          {person === me ? "You" : person}
                        </span>
                        <span className="font-display" style={{ fontSize: 13, fontWeight: 800, color: amount > 0 ? "var(--green-l)" : "#fda4af", flexShrink: 0 }}>
                          {amount > 0 ? "+" : ""}{fmt(amount)}
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Groups list view ───────────────────────────────────────────────────────
  return (
    <div className="fade-up">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <div>
          <h2 className="font-display" style={{ fontSize: 30, fontWeight: 800, color: "var(--text)", marginBottom: 4 }}>Groups</h2>
          <p style={{ fontSize: 13, color: "var(--muted)" }}>Manage your shared expense groups</p>
        </div>
        <button className="btn-primary" onClick={onNewGroup}>+ New Group</button>
      </div>

      {groups.length === 0 ? (
        <div className="card" style={{ padding: 60, textAlign: "center" }}>
          <div style={{ width: 60, height: 60, background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.22)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 16px" }}>
            👥
          </div>
          <p className="font-display" style={{ fontSize: 20, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>No groups yet</p>
          <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 24 }}>Create your first group to start splitting expenses.</p>
          <button className="btn-primary" onClick={onNewGroup}>Create Your First Group</button>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))", gap: 16 }}>
          {groups.map((g, i) => {
            const gExp  = expenses.filter((e) => e.groupId === g.id);
            const total = gExp.reduce((s, e) => s + e.amount, 0);
            return (
              <button key={g.id} className="group-card" onClick={() => setSelectedId(g.id)}>
                <div style={{ width: 42, height: 42, background: GROUP_COLORS[i % GROUP_COLORS.length], borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, fontWeight: 800, color: "#fff", marginBottom: 14 }}>
                  {g.name[0].toUpperCase()}
                </div>
                <p className="font-display" style={{ fontSize: 17, fontWeight: 700, color: "var(--text)", marginBottom: 4 }}>{g.name}</p>
                <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 16 }}>{g.members.length + 1} members</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 14, borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>{gExp.length} expenses</span>
                  <span className="font-display" style={{ fontSize: 16, fontWeight: 800, color: "var(--text)" }}>{fmt(total)}</span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
