import { fmt, getIcon, GROUP_COLORS, computeBalances } from "../utils/helpers";

/**
 * Dashboard
 *
 * Props:
 *  - user       {object}  — Firebase user object ({ email, uid })
 *  - groups     {Array}
 *  - expenses   {Array}
 *  - onNewGroup   {function}
 *  - onNewExpense {function}
 *  - onSettle     {function({ to, amount })}
 */
export default function Dashboard({ user, groups, expenses, onNewGroup, onNewExpense, onSettle }) {
  const me       = user.email;
  const username = me.split("@")[0];
  const net      = computeBalances(expenses, me);

  const totalOwed  = Object.values(net).filter((v) => v > 0).reduce((a, b) => a + b, 0);
  const totalOwe   = Math.abs(Object.values(net).filter((v) => v < 0).reduce((a, b) => a + b, 0));
  const netBalance = totalOwed - totalOwe;

  const recent = [...expenses].reverse().slice(0, 6);

  return (
    <div>
      {/* ── Page heading ── */}
      <div className="fade-up" style={{ marginBottom: 28, display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
        <div>
          <p style={{ fontSize: 13, color: "var(--muted)", marginBottom: 4 }}>Good to see you back 👋</p>
          <h2 className="font-display" style={{ fontSize: 32, fontWeight: 800, color: "var(--text)", lineHeight: 1.1 }}>
            Welcome, <span style={{ color: "var(--purple-l)" }}>{username}</span>
          </h2>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-ghost" onClick={onNewGroup}>+ New Group</button>
          <button className="btn-primary" onClick={onNewExpense} disabled={groups.length === 0}>
            + Add Expense
          </button>
        </div>
      </div>

      {/* ── Stat cards ── */}
      <div className="fade-up-1" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginBottom: 24 }}>
        <div className="stat-card green">
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>You're Owed</p>
          <p className="font-display" style={{ fontSize: 32, fontWeight: 800, color: "var(--green-l)", lineHeight: 1, marginBottom: 10 }}>{fmt(totalOwed)}</p>
          <p style={{ fontSize: 12, color: "var(--muted)" }}>
            {totalOwed > 0 ? `From ${Object.values(net).filter((v) => v > 0).length} people` : "No pending amounts"}
          </p>
        </div>

        <div className="stat-card pink">
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>You Owe</p>
          <p className="font-display" style={{ fontSize: 32, fontWeight: 800, color: "#fda4af", lineHeight: 1, marginBottom: 10 }}>{fmt(totalOwe)}</p>
          <p style={{ fontSize: 12, color: "var(--muted)" }}>
            {totalOwe > 0 ? `To ${Object.values(net).filter((v) => v < 0).length} people` : "All settled up!"}
          </p>
        </div>

        <div className="stat-card purple">
          <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Net Balance</p>
          <p className="font-display" style={{ fontSize: 32, fontWeight: 800, color: netBalance >= 0 ? "var(--green-l)" : "#fda4af", lineHeight: 1, marginBottom: 10 }}>
            {netBalance >= 0 ? "+" : ""}{fmt(netBalance)}
          </p>
          <p style={{ fontSize: 12, color: "var(--muted)" }}>{expenses.length} total expenses</p>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>

        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

          {/* Recent Expenses */}
          <div className="card fade-up-2" style={{ padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <p className="font-display" style={{ fontSize: 17, fontWeight: 700, color: "var(--text)" }}>Recent Expenses</p>
              {expenses.length > 0 && <span className="badge badge-purple">{expenses.length} total</span>}
            </div>

            {recent.length === 0 ? (
              <div className="card-inner" style={{ padding: 32, textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>💸</div>
                <p style={{ fontWeight: 600, color: "var(--text)", marginBottom: 6, fontSize: 15 }}>No expenses yet</p>
                <p style={{ fontSize: 13, color: "var(--muted)" }}>Create a group then add your first expense.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {recent.map((exp) => {
                  const group    = groups.find((g) => g.id === exp.groupId);
                  const paidByMe = exp.paidBy === me;
                  const share    = exp.amount / exp.splitBetween.length;
                  const involved = exp.splitBetween.includes(me);
                  return (
                    <div key={exp.id} className="expense-row">
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.18)", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>
                          {getIcon(exp.desc)}
                        </div>
                        <div>
                          <p style={{ fontWeight: 600, color: "var(--text)", fontSize: 14, marginBottom: 2 }}>{exp.desc}</p>
                          <p style={{ fontSize: 12, color: "var(--muted)" }}>{group?.name || "—"} · {exp.date}</p>
                        </div>
                      </div>
                      <div style={{ textAlign: "right", flexShrink: 0 }}>
                        <p className="font-display" style={{ fontWeight: 700, color: "var(--text)", fontSize: 15, marginBottom: 2 }}>{fmt(exp.amount)}</p>
                        {involved && (
                          <p style={{ fontSize: 11, color: paidByMe ? "var(--green-l)" : "#fda4af" }}>
                            {paidByMe
                              ? `lent ${fmt(share * (exp.splitBetween.length - 1))}`
                              : `owe ${fmt(share)}`}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Balances */}
          <div className="card fade-up-3" style={{ padding: 24 }}>
            <p className="font-display" style={{ fontSize: 17, fontWeight: 700, color: "var(--text)", marginBottom: 18 }}>Balances</p>

            {Object.keys(net).length === 0 ? (
              <div className="card-inner" style={{ padding: 24, textAlign: "center" }}>
                <div style={{ fontSize: 30, marginBottom: 8 }}>🎉</div>
                <p style={{ fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>All settled up!</p>
                <p style={{ fontSize: 13, color: "var(--muted)" }}>No outstanding balances.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {Object.entries(net)
                  .filter(([, v]) => Math.abs(v) > 0.001)
                  .map(([person, amount]) => (
                    <div key={person} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 34, height: 34, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff", background: amount > 0 ? "linear-gradient(135deg,#10b981,#0891b2)" : "linear-gradient(135deg,#f43f5e,#ec4899)" }}>
                          {person[0].toUpperCase()}
                        </div>
                        <div>
                          <p style={{ fontSize: 13, fontWeight: 600, color: "var(--text)", marginBottom: 1 }}>{person}</p>
                          <p style={{ fontSize: 11, color: "var(--muted)" }}>{amount > 0 ? "owes you" : "you owe"}</p>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span className="font-display" style={{ fontWeight: 800, fontSize: 15, color: amount > 0 ? "var(--green-l)" : "#fda4af" }}>
                          {fmt(Math.abs(amount))}
                        </span>
                        {amount < 0 && (
                          <button
                            className="settle-btn"
                            onClick={() => onSettle({ to: person, amount: Math.abs(amount) })}
                          >
                            Settle
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Right sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>

          {/* Groups */}
          <div className="card fade-up-2" style={{ padding: 22 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <p className="font-display" style={{ fontSize: 16, fontWeight: 700, color: "var(--text)" }}>Groups</p>
              <span className="badge badge-purple">{groups.length}</span>
            </div>

            {groups.length === 0 ? (
              <div>
                <div className="card-inner" style={{ padding: 20, textAlign: "center", marginBottom: 12 }}>
                  <p style={{ fontSize: 28, marginBottom: 8 }}>👥</p>
                  <p style={{ fontSize: 13, color: "var(--muted)" }}>Create a group to start splitting.</p>
                </div>
                <button className="btn-primary" onClick={onNewGroup} style={{ width: "100%" }}>+ New Group</button>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {groups.map((g, i) => {
                  const gExp = expenses.filter((e) => e.groupId === g.id);
                  return (
                    <div key={g.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 12px", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 11 }}>
                      <div style={{ width: 34, height: 34, background: GROUP_COLORS[i % GROUP_COLORS.length], borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: "#fff", flexShrink: 0 }}>
                        {g.name[0].toUpperCase()}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontWeight: 600, color: "var(--text)", fontSize: 13, marginBottom: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.name}</p>
                        <p style={{ fontSize: 11, color: "var(--muted)" }}>{g.members.length + 1} members</p>
                      </div>
                      <span className="font-display" style={{ fontSize: 13, fontWeight: 700, color: "var(--text)", flexShrink: 0 }}>
                        {fmt(gExp.reduce((s, e) => s + e.amount, 0))}
                      </span>
                    </div>
                  );
                })}
                <button className="btn-ghost" onClick={onNewGroup} style={{ width: "100%", marginTop: 4, padding: "9px" }}>
                  + New Group
                </button>
              </div>
            )}
          </div>

          {/* Overview stats */}
          <div className="card" style={{ padding: 20 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 14 }}>Overview</p>
            {[
              { label: "Total spent",   value: fmt(expenses.reduce((s, e) => s + e.amount, 0)) },
              { label: "Active groups", value: groups.length },
              { label: "Transactions",  value: expenses.length },
            ].map(({ label, value }, i, arr) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none" }}>
                <span style={{ fontSize: 13, color: "var(--muted)" }}>{label}</span>
                <span className="font-display" style={{ fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
