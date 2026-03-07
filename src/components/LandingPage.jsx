export default function LandingPage({ onSignup, onLogin }) {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap');

        .lp * { box-sizing: border-box; margin: 0; padding: 0; }

        .lp {
          font-family: 'Inter', sans-serif;
          background: #0d0d14;
          color: #e8e8f0;
          min-height: 100vh;
          overflow-x: hidden;
          position: relative;
        }

        .lp-bg-glow-purple {
          position: fixed;
          width: 600px; height: 600px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%);
          top: -100px; left: -100px;
          pointer-events: none; z-index: 0;
        }
        .lp-bg-glow-teal {
          position: fixed;
          width: 500px; height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(0,229,160,0.08) 0%, transparent 70%);
          bottom: -100px; right: -100px;
          pointer-events: none; z-index: 0;
        }

        .lp-content { position: relative; z-index: 1; }

        /* NAV */
        .lp-nav {
          display: flex; align-items: center; justify-content: space-between;
          padding: 20px 5%;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          background: rgba(13,13,20,0.85);
          backdrop-filter: blur(20px);
          position: sticky; top: 0; z-index: 100;
        }
        .lp-logo-wrap {
          display: flex; align-items: center; gap: 10px;
          background: none; border: none; cursor: pointer;
        }
        .lp-logo-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, #7c3aed, #4f46e5);
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px;
        }
        .lp-logo-text {
          font-family: 'Nunito', sans-serif;
          font-weight: 800; font-size: 1.35rem;
          color: #e8e8f0; letter-spacing: -0.3px;
        }
        .lp-nav-right { display: flex; align-items: center; gap: 12px; }
        .lp-nav-links {
          display: flex; gap: 32px; list-style: none;
          align-items: center; margin-right: 16px;
        }
        .lp-nav-links button {
          background: none; border: none;
          color: rgba(232,232,240,0.5);
          font-family: 'Inter', sans-serif;
          font-size: 0.9rem; font-weight: 500;
          cursor: pointer; transition: color 0.2s; padding: 0;
        }
        .lp-nav-links button:hover { color: #e8e8f0; }
        .lp-btn-login {
          background: transparent;
          border: 1px solid rgba(124,58,237,0.4);
          color: #a78bfa;
          font-family: 'Inter', sans-serif;
          font-weight: 600; font-size: 0.9rem;
          padding: 9px 22px; border-radius: 10px;
          cursor: pointer; transition: all 0.2s;
        }
        .lp-btn-login:hover { background: rgba(124,58,237,0.1); border-color: rgba(124,58,237,0.7); }
        .lp-btn-signup {
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          border: none; color: #fff;
          font-family: 'Inter', sans-serif;
          font-weight: 700; font-size: 0.9rem;
          padding: 10px 24px; border-radius: 10px;
          cursor: pointer; transition: all 0.2s;
          box-shadow: 0 4px 20px rgba(124,58,237,0.3);
        }
        .lp-btn-signup:hover { transform: translateY(-1px); box-shadow: 0 6px 28px rgba(124,58,237,0.45); }

        /* HERO */
        .lp-hero {
          padding: 90px 5% 80px;
          text-align: center;
          max-width: 900px; margin: 0 auto;
        }
        .lp-hero-badge {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(124,58,237,0.12);
          border: 1px solid rgba(124,58,237,0.3);
          color: #a78bfa;
          font-size: 0.78rem; font-weight: 600;
          letter-spacing: 0.8px; text-transform: uppercase;
          padding: 6px 16px; border-radius: 100px;
          margin-bottom: 32px;
          animation: lpFade 0.5s ease both;
        }
        .lp-hero-badge::before {
          content: ''; width: 6px; height: 6px;
          border-radius: 50%; background: #a78bfa;
          animation: lpPulse 2s infinite;
        }
        @keyframes lpPulse {
          0%,100% { opacity:1; transform:scale(1); }
          50% { opacity:0.4; transform:scale(1.5); }
        }
        .lp-hero h1 {
          font-family: 'Nunito', sans-serif;
          font-size: clamp(2.8rem, 6vw, 5rem);
          font-weight: 900; line-height: 1.08;
          letter-spacing: -1.5px; color: #f0f0f8;
          margin-bottom: 24px;
          animation: lpFadeUp 0.6s 0.1s ease both;
        }
        .lp-purple { color: #a78bfa; }
        .lp-teal { color: #00e5a0; }
        .lp-hero-sub {
          font-size: 1.1rem; color: rgba(232,232,240,0.5);
          max-width: 500px; margin: 0 auto 40px;
          line-height: 1.75; font-weight: 400;
          animation: lpFadeUp 0.6s 0.2s ease both;
        }
        .lp-hero-actions {
          display: flex; gap: 14px;
          justify-content: center; flex-wrap: wrap;
          animation: lpFadeUp 0.6s 0.3s ease both;
        }
        .lp-btn-hero-primary {
          background: linear-gradient(135deg, #7c3aed, #6d28d9);
          border: none; color: #fff;
          font-family: 'Inter', sans-serif;
          font-weight: 700; font-size: 1rem;
          padding: 14px 36px; border-radius: 12px;
          cursor: pointer; transition: all 0.2s;
          box-shadow: 0 4px 30px rgba(124,58,237,0.35);
        }
        .lp-btn-hero-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 40px rgba(124,58,237,0.5); }
        .lp-btn-hero-ghost {
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          color: rgba(232,232,240,0.65);
          font-family: 'Inter', sans-serif;
          font-weight: 600; font-size: 1rem;
          padding: 14px 32px; border-radius: 12px;
          cursor: pointer; transition: all 0.2s;
        }
        .lp-btn-hero-ghost:hover { background: rgba(255,255,255,0.07); border-color: rgba(255,255,255,0.14); color: #e8e8f0; }

        /* PREVIEW */
        .lp-preview-wrap {
          margin: 72px auto 0;
          max-width: 960px; padding: 0 5%;
          animation: lpFadeUp 0.7s 0.4s ease both;
        }
        .lp-preview-label {
          text-align: center; font-size: 0.75rem;
          text-transform: uppercase; letter-spacing: 1.5px;
          color: rgba(232,232,240,0.25); margin-bottom: 20px; font-weight: 600;
        }
        .lp-mock {
          background: #13131e;
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px; overflow: hidden;
          box-shadow: 0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.1);
        }
        .lp-mock-header {
          background: #0d0d14;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          padding: 14px 24px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .lp-mock-header-left { display: flex; align-items: center; gap: 20px; }
        .lp-mock-logo { display: flex; align-items: center; gap: 8px; }
        .lp-mock-logo-icon {
          width: 26px; height: 26px;
          background: linear-gradient(135deg,#7c3aed,#4f46e5);
          border-radius: 7px; display: flex; align-items: center; justify-content: center; font-size: 13px;
        }
        .lp-mock-logo-text { font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.95rem; color: #e8e8f0; }
        .lp-mock-tabs { display: flex; gap: 4px; }
        .lp-mock-tab { padding: 6px 14px; border-radius: 8px; font-size: 0.78rem; font-weight: 600; }
        .lp-mock-tab-active { background: linear-gradient(135deg,#7c3aed,#4f46e5); color: #fff; }
        .lp-mock-tab-inactive { color: rgba(232,232,240,0.4); }
        .lp-mock-user {
          display: flex; align-items: center; gap: 8px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 8px; padding: 5px 12px;
          font-size: 0.75rem; color: rgba(232,232,240,0.55);
        }
        .lp-mock-avatar {
          width: 20px; height: 20px;
          background: linear-gradient(135deg,#7c3aed,#4f46e5);
          border-radius: 5px; display: flex; align-items: center; justify-content: center;
          font-size: 9px; font-weight: 800; color: #fff;
        }
        .lp-mock-body { padding: 24px; }
        .lp-mock-welcome { font-size: 0.72rem; color: rgba(232,232,240,0.35); margin-bottom: 4px; }
        .lp-mock-title {
          font-family: 'Nunito', sans-serif; font-size: 1.6rem;
          font-weight: 900; color: #e8e8f0; margin-bottom: 20px; letter-spacing: -0.5px;
        }
        .lp-mock-title span { color: #a78bfa; }
        .lp-mock-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; margin-bottom: 16px; }
        .lp-mock-stat {
          background: #1a1a28; border: 1px solid rgba(255,255,255,0.06);
          border-radius: 14px; padding: 16px 18px;
        }
        .lp-mock-stat-label { font-size: 0.65rem; text-transform: uppercase; letter-spacing: 1px; color: rgba(232,232,240,0.35); margin-bottom: 6px; font-weight: 600; }
        .lp-mock-stat-val { font-family: 'Nunito', sans-serif; font-size: 1.5rem; font-weight: 900; letter-spacing: -0.5px; }
        .lp-mock-stat-sub { font-size: 0.68rem; color: rgba(232,232,240,0.3); margin-top: 3px; }
        .lp-mock-grid { display: grid; grid-template-columns: 1fr 280px; gap: 12px; }
        .lp-mock-card {
          background: #1a1a28; border: 1px solid rgba(255,255,255,0.06);
          border-radius: 14px; padding: 18px;
        }
        .lp-mock-card-title {
          font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.9rem;
          color: #e8e8f0; margin-bottom: 14px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .lp-mock-card-title span {
          background: rgba(124,58,237,0.15); color: #a78bfa;
          font-size: 0.65rem; padding: 2px 8px; border-radius: 100px;
          font-family: 'Inter', sans-serif; font-weight: 600;
        }
        .lp-mock-row {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .lp-mock-row:last-child { border-bottom: none; padding-bottom: 0; }
        .lp-mock-row-icon { width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 0.9rem; flex-shrink: 0; }
        .lp-mock-row-info { flex: 1; }
        .lp-mock-row-name { font-size: 0.8rem; font-weight: 600; color: #e8e8f0; }
        .lp-mock-row-sub { font-size: 0.68rem; color: rgba(232,232,240,0.3); margin-top: 1px; }
        .lp-mock-row-right { text-align: right; }
        .lp-mock-row-amt { font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.85rem; color: #e8e8f0; }
        .lp-mock-row-lent { font-size: 0.65rem; color: #00e5a0; margin-top: 1px; }
        .lp-mock-group-row {
          display: flex; align-items: center; gap: 10px;
          padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .lp-mock-group-row:last-child { border-bottom: none; }
        .lp-mock-group-icon { width: 32px; height: 32px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 800; color: #fff; flex-shrink: 0; }

        /* FEATURES */
        .lp-section { padding: 100px 5%; max-width: 1100px; margin: 0 auto; }
        .lp-section-label {
          text-align: center; font-size: 0.75rem;
          text-transform: uppercase; letter-spacing: 2px;
          color: #a78bfa; font-weight: 700; margin-bottom: 14px;
        }
        .lp-section-h2 {
          font-family: 'Nunito', sans-serif;
          font-size: clamp(1.8rem, 3.5vw, 2.6rem);
          font-weight: 900; text-align: center;
          letter-spacing: -0.8px; color: #f0f0f8;
          max-width: 580px; margin: 0 auto 14px; line-height: 1.15;
        }
        .lp-section-sub {
          text-align: center; color: rgba(232,232,240,0.4);
          font-size: 1rem; max-width: 460px;
          margin: 0 auto 56px; line-height: 1.7;
        }
        .lp-features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }
        .lp-feature-card {
          background: #13131e;
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 18px; padding: 28px;
          transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
          position: relative; overflow: hidden;
        }
        .lp-feature-card::before {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(circle at 0% 0%, rgba(124,58,237,0.07), transparent 60%);
          opacity: 0; transition: opacity 0.3s;
        }
        .lp-feature-card:hover { border-color: rgba(124,58,237,0.25); transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.3); }
        .lp-feature-card:hover::before { opacity: 1; }
        .lp-feature-icon {
          width: 46px; height: 46px; border-radius: 13px;
          background: rgba(124,58,237,0.12);
          border: 1px solid rgba(124,58,237,0.2);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem; margin-bottom: 18px;
        }
        .lp-feature-card h3 { font-family: 'Nunito', sans-serif; font-size: 1.05rem; font-weight: 800; margin-bottom: 8px; color: #f0f0f8; }
        .lp-feature-card p { font-size: 0.875rem; color: rgba(232,232,240,0.4); line-height: 1.7; }

        /* HOW IT WORKS */
        .lp-how-section {
          background: #0f0f1a;
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
          padding: 100px 5%;
        }
        .lp-steps {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          max-width: 860px; margin: 0 auto; position: relative;
        }
        .lp-steps::before {
          content: ''; position: absolute;
          top: 27px; left: 14%; right: 14%; height: 1px;
          background: linear-gradient(90deg, transparent, rgba(124,58,237,0.3), rgba(124,58,237,0.5), rgba(124,58,237,0.3), transparent);
        }
        .lp-step { text-align: center; padding: 0 20px; }
        .lp-step-num {
          width: 54px; height: 54px; border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed, #4f46e5);
          display: flex; align-items: center; justify-content: center;
          font-family: 'Nunito', sans-serif; font-weight: 900; font-size: 1rem; color: #fff;
          margin: 0 auto 20px; position: relative; z-index: 1;
          box-shadow: 0 4px 20px rgba(124,58,237,0.3);
        }
        .lp-step h3 { font-family: 'Nunito', sans-serif; font-size: 0.95rem; font-weight: 800; margin-bottom: 8px; color: #f0f0f8; }
        .lp-step p { font-size: 0.83rem; color: rgba(232,232,240,0.4); line-height: 1.6; }

        /* CTA */
        .lp-cta { text-align: center; padding: 100px 5%; position: relative; overflow: hidden; }
        .lp-cta-glow {
          position: absolute; width: 500px; height: 300px; border-radius: 50%;
          background: radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%);
          top: 50%; left: 50%; transform: translate(-50%,-50%); pointer-events: none;
        }

        /* FOOTER */
        .lp-footer {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 32px 5%;
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 16px;
        }
        .lp-footer p { font-size: 0.8rem; color: rgba(232,232,240,0.3); }
        .lp-footer-links { display: flex; gap: 24px; list-style: none; }
        .lp-footer-links button {
          background: none; border: none;
          color: rgba(232,232,240,0.3); font-size: 0.8rem;
          cursor: pointer; font-family: 'Inter', sans-serif; transition: color 0.2s;
        }
        .lp-footer-links button:hover { color: rgba(232,232,240,0.65); }

        @keyframes lpFade { from { opacity:0; } to { opacity:1; } }
        @keyframes lpFadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }

        @media (max-width: 768px) {
          .lp-nav-links { display: none; }
          .lp-mock-grid { grid-template-columns: 1fr; }
          .lp-mock-stats { grid-template-columns: 1fr 1fr; }
          .lp-steps::before { display: none; }
        }
      `}</style>

      <div className="lp">
        <div className="lp-bg-glow-purple" />
        <div className="lp-bg-glow-teal" />
        <div className="lp-content">

          {/* NAV */}
          <nav className="lp-nav">
            <button className="lp-logo-wrap" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="lp-logo-icon">⚡</div>
              <span className="lp-logo-text">SplitSmart</span>
            </button>
            <div className="lp-nav-right">
              <ul className="lp-nav-links">
                <li><button onClick={() => document.getElementById('lp-features')?.scrollIntoView({ behavior: 'smooth' })}>Features</button></li>
                <li><button onClick={() => document.getElementById('lp-how')?.scrollIntoView({ behavior: 'smooth' })}>How it works</button></li>
              </ul>
              <button className="lp-btn-login" onClick={onLogin}>Log in</button>
              <button className="lp-btn-signup" onClick={onSignup}>Get Started</button>
            </div>
          </nav>

          {/* HERO */}
          <section className="lp-hero">
            <div className="lp-hero-badge">Your expenses, split smart ⚡</div>
            <h1>
              Split bills.<br />
              <span className="lp-purple">Stay friends.</span><br />
              <span className="lp-teal">Stay sane.</span>
            </h1>
            <p className="lp-hero-sub">
              The smartest way to track shared expenses with roommates, friends, and travel groups — no awkward conversations required.
            </p>
            <div className="lp-hero-actions">
              <button className="lp-btn-hero-primary" onClick={onSignup}>Create free account →</button>
              <button className="lp-btn-hero-ghost" onClick={() => document.getElementById('lp-how')?.scrollIntoView({ behavior: 'smooth' })}>See how it works</button>
            </div>
          </section>

          {/* DASHBOARD PREVIEW */}
          <div className="lp-preview-wrap">
            <p className="lp-preview-label">What your dashboard looks like</p>
            <div className="lp-mock">
              <div className="lp-mock-header">
                <div className="lp-mock-header-left">
                  <div className="lp-mock-logo">
                    <div className="lp-mock-logo-icon">⚡</div>
                    <span className="lp-mock-logo-text">SplitSmart</span>
                  </div>
                  <div className="lp-mock-tabs">
                    <div className="lp-mock-tab lp-mock-tab-active">Dashboard</div>
                    <div className="lp-mock-tab lp-mock-tab-inactive">Groups</div>
                  </div>
                </div>
                <div className="lp-mock-user">
                  <div className="lp-mock-avatar">A</div>
                  you@example.com
                </div>
              </div>
              <div className="lp-mock-body">
                <div className="lp-mock-welcome">Good to see you back 👋</div>
                <div className="lp-mock-title">Welcome, <span>yourname</span></div>
                <div className="lp-mock-stats">
                  <div className="lp-mock-stat">
                    <div className="lp-mock-stat-label">You're owed</div>
                    <div className="lp-mock-stat-val" style={{ color: '#00e5a0' }}>$149.83</div>
                    <div className="lp-mock-stat-sub">From 3 people</div>
                  </div>
                  <div className="lp-mock-stat">
                    <div className="lp-mock-stat-label">You owe</div>
                    <div className="lp-mock-stat-val" style={{ color: '#f87171' }}>$0.00</div>
                    <div className="lp-mock-stat-sub">All settled up!</div>
                  </div>
                  <div className="lp-mock-stat">
                    <div className="lp-mock-stat-label">Net balance</div>
                    <div className="lp-mock-stat-val" style={{ color: '#00e5a0' }}>+$149.83</div>
                    <div className="lp-mock-stat-sub">2 total expenses</div>
                  </div>
                </div>
                <div className="lp-mock-grid">
                  <div className="lp-mock-card">
                    <div className="lp-mock-card-title">Recent Expenses <span>2 total</span></div>
                    <div className="lp-mock-row">
                      <div className="lp-mock-row-icon" style={{ background: 'rgba(251,191,36,0.15)' }}>🍺</div>
                      <div className="lp-mock-row-info">
                        <div className="lp-mock-row-name">Drinks</div>
                        <div className="lp-mock-row-sub">germany trip · Mar 6</div>
                      </div>
                      <div className="lp-mock-row-right">
                        <div className="lp-mock-row-amt">$22.00</div>
                        <div className="lp-mock-row-lent">lent $16.50</div>
                      </div>
                    </div>
                    <div className="lp-mock-row">
                      <div className="lp-mock-row-icon" style={{ background: 'rgba(248,113,113,0.15)' }}>🍔</div>
                      <div className="lp-mock-row-info">
                        <div className="lp-mock-row-name">Dinner</div>
                        <div className="lp-mock-row-sub">Italy trip · Mar 6</div>
                      </div>
                      <div className="lp-mock-row-right">
                        <div className="lp-mock-row-amt">$200.00</div>
                        <div className="lp-mock-row-lent">lent $133.33</div>
                      </div>
                    </div>
                  </div>
                  <div className="lp-mock-card">
                    <div className="lp-mock-card-title">Groups <span>2</span></div>
                    <div className="lp-mock-group-row">
                      <div className="lp-mock-group-icon" style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>I</div>
                      <div className="lp-mock-row-info">
                        <div className="lp-mock-row-name">Italy trip</div>
                        <div className="lp-mock-row-sub">3 members</div>
                      </div>
                      <span style={{ fontSize: '0.82rem', fontFamily: 'Nunito', fontWeight: 800, color: '#e8e8f0' }}>$200.00</span>
                    </div>
                    <div className="lp-mock-group-row">
                      <div className="lp-mock-group-icon" style={{ background: 'linear-gradient(135deg,#059669,#10b981)' }}>G</div>
                      <div className="lp-mock-row-info">
                        <div className="lp-mock-row-name">Germany trip</div>
                        <div className="lp-mock-row-sub">4 members</div>
                      </div>
                      <span style={{ fontSize: '0.82rem', fontFamily: 'Nunito', fontWeight: 800, color: '#e8e8f0' }}>$22.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FEATURES */}
          <section id="lp-features" className="lp-section">
            <div className="lp-section-label">Features</div>
            <h2 className="lp-section-h2">Everything you need, nothing you don't</h2>
            <p className="lp-section-sub">Built for anyone who's ever said "I'll pay you back" and actually meant it.</p>
            <div className="lp-features-grid">
              {[
                { icon: '⚡', title: 'Instant Calculations', desc: 'Add an expense and we handle all the math — equal splits, custom amounts, or percentages.' },
                { icon: '👥', title: 'Group Management', desc: 'Create groups for trips, roommates, or events. Everyone stays on the same page.' },
                { icon: '💸', title: 'Track Balances', desc: 'See exactly who owes what in real time. No more mental gymnastics or awkward guessing.' },
                { icon: '📊', title: 'Spending Insights', desc: 'Beautiful breakdowns by category, group, and person so you always know where money went.' },
                { icon: '✅', title: 'Settlement Tracking', desc: 'Mark debts as settled with one tap. Keep a clean record of everything that\'s been paid.' },
                { icon: '🔒', title: 'Secure by Default', desc: 'Backed by Firebase Auth. Your data stays yours, always encrypted and private.' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="lp-feature-card">
                  <div className="lp-feature-icon">{icon}</div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* HOW IT WORKS */}
          <section id="lp-how" className="lp-how-section">
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
              <div className="lp-section-label">How it works</div>
              <h2 className="lp-section-h2">Up and running in 60 seconds</h2>
              <p className="lp-section-sub">No spreadsheets. No mental math. Just clean, clear balances.</p>
              <div className="lp-steps">
                {[
                  { n: '01', title: 'Create an account', desc: 'Sign up free in seconds. No credit card, no nonsense.' },
                  { n: '02', title: 'Start a group', desc: 'Add your friends by email and name your group — trip, flat, dinner, anything.' },
                  { n: '03', title: 'Log expenses', desc: 'Add what you spent, who paid, and split however makes sense.' },
                  { n: '04', title: 'Settle up', desc: 'See who owes what and mark it done when paid. Clean slate. ✓' },
                ].map(({ n, title, desc }) => (
                  <div key={n} className="lp-step">
                    <div className="lp-step-num">{n}</div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="lp-cta">
            <div className="lp-cta-glow" />
            <div className="lp-section-label">Get started</div>
            <h2 className="lp-section-h2">Stop doing mental math.<br />Start living.</h2>
            <p className="lp-section-sub" style={{ marginBottom: 40 }}>Free forever for personal use. No credit card required.</p>
            <button className="lp-btn-hero-primary" style={{ fontSize: '1.05rem', padding: '16px 44px' }} onClick={onSignup}>
              Create your free account →
            </button>
          </section>

          {/* FOOTER */}
          <footer className="lp-footer">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="lp-logo-icon">⚡</div>
              <span className="lp-logo-text">SplitSmart</span>
            </div>
            <p>Your expenses, split smart. Made with 💛 by ardiana.</p>
            <ul className="lp-footer-links">
              <li><button>Privacy</button></li>
              <li><button>Terms</button></li>
              <li><button>Contact</button></li>
            </ul>
          </footer>

        </div>
      </div>
    </>
  );
}