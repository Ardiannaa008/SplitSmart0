import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function SignupForm({ switchToLogin }) {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm]   = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirm) {
      setError("Passwords don't match."); return;
    }

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("An account with this email already exists.");
      } else if (err.code === "auth/weak-password") {
        setError("Password must be at least 6 characters.");
      } else {
        setError("Could not create account. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      width: "100vw",
      background: "var(--bg)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      position: "relative",
      overflow: "hidden",
    }}>

      {/* Background glows */}
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.15) 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(ellipse 50% 40% at 15% 90%, rgba(16,185,129,0.06) 0%, transparent 60%)" }} />

      <div style={{ position: "relative", zIndex: 1, width: "100%", maxWidth: 420 }}>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 36 }}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#7c3aed,#4f46e5)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
            ⚡
          </div>
          <span className="font-display" style={{ fontSize: 22, fontWeight: 800, color: "var(--text)" }}>SplitSmart</span>
        </div>

        {/* Card */}
        <div style={{
          background: "var(--surface)",
          border: "1px solid var(--border2)",
          borderRadius: 20,
          padding: "40px 36px",
          boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        }}>
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <p className="font-display" style={{ fontSize: 26, fontWeight: 800, color: "var(--text)", marginBottom: 6 }}>
              Create account
            </p>
            <p style={{ fontSize: 14, color: "var(--muted)" }}>
              Start splitting expenses with friends
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: 14 }}>

            <div>
              <label className="field-label">Email</label>
              <input
                className="input-field"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="field-label">Password</label>
              <input
                className="input-field"
                type="password"
                placeholder="Min. 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <div>
              <label className="field-label">Confirm Password</label>
              <input
                className="input-field"
                type="password"
                placeholder="Repeat your password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                required
                minLength={6}
              />
            </div>

            {/* Password strength hint */}
            {password.length > 0 && (
              <div style={{ display: "flex", gap: 4 }}>
                {[1,2,3,4].map((i) => (
                  <div key={i} style={{
                    flex: 1, height: 3, borderRadius: 4,
                    background: password.length >= i * 3
                      ? i <= 1 ? "#f43f5e" : i <= 2 ? "#f59e0b" : i <= 3 ? "#10b981" : "#10b981"
                      : "var(--border2)",
                    transition: "background .2s",
                  }} />
                ))}
              </div>
            )}

            {/* Error */}
            {error && (
              <div style={{ background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.25)", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#fda4af", textAlign: "center" }}>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{ width: "100%", marginTop: 6, padding: "13px", fontSize: 15 }}
            >
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </form>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            <span style={{ fontSize: 12, color: "var(--muted2)" }}>OR</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          {/* Switch */}
          <p style={{ textAlign: "center", fontSize: 14, color: "var(--muted)" }}>
            Already have an account?{" "}
            <button
              type="button"
              onClick={switchToLogin}
              style={{ background: "none", border: "none", cursor: "pointer", color: "var(--purple-l)", fontWeight: 600, fontSize: 14, fontFamily: "'DM Sans',sans-serif", padding: 0, transition: "color .15s" }}
              onMouseOver={(e) => e.currentTarget.style.color = "#c4b5fd"}
              onMouseOut={(e)  => e.currentTarget.style.color = "var(--purple-l)"}
            >
              Sign in instead
            </button>
          </p>
        </div>

        {/* Footer note */}
        <p style={{ textAlign: "center", fontSize: 12, color: "var(--muted2)", marginTop: 20 }}>
          Your expenses, split smart. 🤝
        </p>
      </div>
    </div>
  );
}