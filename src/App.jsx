import { useState, useEffect } from "react";

// ── Firebase ─────────────────────────────────────────────────────────────────
import { auth } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

// ── Styles ───────────────────────────────────────────────────────────────────
import "./styles/globals.css";

// ── Components ───────────────────────────────────────────────────────────────
import LandingPage from "./components/LandingPage";
import LoginForm   from "./components/LoginForm";
import SignupForm  from "./components/SignupForm";
import Dashboard   from "./components/Dashboard";
import GroupsView  from "./components/groups/GroupsView";

import CreateGroupModal from "./components/modals/CreateGroupModal";
import AddExpenseModal  from "./components/modals/AddExpenseModal";
import SettleModal      from "./components/modals/SettleModal";

// ── Helpers ───────────────────────────────────────────────────────────────────
import { uid, today } from "./utils/helpers";

// ── localStorage helpers ─────────────────────────────────────────────────────
const getKey = (userEmail, type) => `splitsmart_${userEmail}_${type}`;

const loadFromStorage = (userEmail, type) => {
  try {
    const raw = localStorage.getItem(getKey(userEmail, type));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (userEmail, type, data) => {
  try {
    localStorage.setItem(getKey(userEmail, type), JSON.stringify(data));
  } catch {
    console.error("Failed to save to localStorage");
  }
};

// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  // ── Auth state ─────────────────────────────────────────────────────────────
  const [user, setUser]             = useState(null);
  const [authReady, setAuthReady]   = useState(false);

  // ── Screen state: "landing" | "login" | "signup" ──────────────────────────
  const [screen, setScreen] = useState("landing");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  // ── App state ──────────────────────────────────────────────────────────────
  const [nav, setNav]           = useState("dashboard");
  const [groups, setGroups]     = useState([]);
  const [expenses, setExpenses] = useState([]);

  // ── Modal visibility ───────────────────────────────────────────────────────
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showAddExpense,  setShowAddExpense]  = useState(false);
  const [settleTarget,    setSettleTarget]    = useState(null);

  // ── Load data from localStorage when user logs in ─────────────────────────
  useEffect(() => {
    if (!user) {
      setGroups([]);
      setExpenses([]);
      return;
    }
    setGroups(loadFromStorage(user.email, "groups"));
    setExpenses(loadFromStorage(user.email, "expenses"));
  }, [user]);

  // ── Data handlers ──────────────────────────────────────────────────────────
  const addGroup = (group) => {
    const newGroup = { ...group, id: uid(), createdAt: today() };
    const updated  = [...groups, newGroup];
    setGroups(updated);
    saveToStorage(user.email, "groups", updated);
  };

  const addExpense = (expense) => {
    const updated = [...expenses, expense];
    setExpenses(updated);
    saveToStorage(user.email, "expenses", updated);
  };

  const confirmSettle = (settlement) => {
    const settleExpense = {
      id:           uid(),
      desc:         `Settlement to ${settlement.to}`,
      amount:       settlement.amount,
      groupId:      groups[0]?.id || "",
      paidBy:       user.email,
      date:         today(),
      splitBetween: [user.email, settlement.to],
      isSettlement: true,
    };
    const updated = [...expenses, settleExpense];
    setExpenses(updated);
    saveToStorage(user.email, "expenses", updated);
  };

  const openAddExpense = () => {
    if (!groups.length) { setShowCreateGroup(true); return; }
    setShowAddExpense(true);
  };

  // ── Loading spinner ────────────────────────────────────────────────────────
  if (!authReady) {
    return (
      <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#7c3aed,#4f46e5)", borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, margin: "0 auto 16px" }}>
            ⚡
          </div>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>Loading SplitSmart…</p>
        </div>
      </div>
    );
  }

  // ── Not logged in ──────────────────────────────────────────────────────────
  if (!user) {
    if (screen === "landing") {
      return (
        <LandingPage
          onSignup={() => setScreen("signup")}
          onLogin={() => setScreen("login")}
        />
      );
    }
    if (screen === "signup") {
      return <SignupForm switchToLogin={() => setScreen("login")} />;
    }
    return <LoginForm switchToSignup={() => setScreen("signup")} />;
  }

  // ── Main app ───────────────────────────────────────────────────────────────
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--text)" }}>

      {/* Background glow */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: "radial-gradient(ellipse 90% 40% at 50% -5%, rgba(124,58,237,0.07) 0%, transparent 60%)" }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "0 28px 60px" }}>

        {/* ── NAVBAR ── */}
        <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 0 24px", borderBottom: "1px solid var(--border)", marginBottom: 36 }}>

          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#7c3aed,#4f46e5)", borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>
                ⚡
              </div>
              <span className="font-display" style={{ fontSize: 19, fontWeight: 800, color: "var(--text)" }}>SplitSmart</span>
            </div>

            <nav style={{ display: "flex", gap: 4 }}>
              {[
                { id: "dashboard", label: "Dashboard" },
                { id: "groups",    label: "Groups"    },
              ].map(({ id, label }) => (
                <button
                  key={id}
                  className={`nav-tab ${nav === id ? "active" : ""}`}
                  onClick={() => setNav(id)}
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10 }}>
              <div style={{ width: 24, height: 24, background: "linear-gradient(135deg,#7c3aed,#4f46e5)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff" }}>
                {user.email[0].toUpperCase()}
              </div>
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>
                {user.email.split("@")[0]}
              </span>
            </div>

            <button
              className="btn-ghost"
              style={{ padding: "8px 14px", fontSize: 13 }}
              onClick={() => signOut(auth)}
            >
              Logout
            </button>
          </div>
        </header>

        {/* ── VIEWS ── */}
        {nav === "dashboard" && (
          <Dashboard
            user={user}
            groups={groups}
            expenses={expenses}
            onNewGroup={() => setShowCreateGroup(true)}
            onNewExpense={openAddExpense}
            onSettle={(target) => setSettleTarget(target)}
          />
        )}

        {nav === "groups" && (
          <GroupsView
            user={user}
            groups={groups}
            expenses={expenses}
            onNewGroup={() => setShowCreateGroup(true)}
            onNewExpense={openAddExpense}
          />
        )}
      </div>

      {/* ── MODALS ── */}
      <CreateGroupModal
        open={showCreateGroup}
        onClose={() => setShowCreateGroup(false)}
        onSave={addGroup}
        currentUserEmail={user.email}
      />

      <AddExpenseModal
        open={showAddExpense}
        onClose={() => setShowAddExpense(false)}
        onSave={addExpense}
        groups={groups}
        currentUserEmail={user.email}
      />

      <SettleModal
        open={!!settleTarget}
        onClose={() => setSettleTarget(null)}
        settlement={settleTarget}
        onConfirm={confirmSettle}
      />
    </div>
  );
}