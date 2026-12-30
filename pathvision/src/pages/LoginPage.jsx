import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const BACKEND = 'http://localhost:3001/api';

const LoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState('admin@dravyantra.com');
  const [pass, setPass] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [backendOk, setBackendOk] = useState(null);

  // Check backend health on mount
  React.useEffect(() => {
    fetch(`${BACKEND}/health`, { signal: AbortSignal.timeout(3000) })
      .then(r => r.json())
      .then(d => setBackendOk(d.status === 'ok'))
      .catch(() => setBackendOk(false));
  }, []);

  const handle = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !pass.trim()) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    try {
      // Try real backend first
      const res = await fetch(`${BACKEND}/auth/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
        signal: AbortSignal.timeout(5000),
      });
      const data = await res.json();
      if (data.ok) {
        localStorage.setItem('dy_token', data.token);
        onLogin();
      } else {
        setError(data.error || 'Invalid credentials');
        setLoading(false);
      }
    } catch (_) {
      // Fallback if backend unreachable
      if (email === 'admin@dravyantra.com' && pass === 'Fleet@2026') {
        onLogin();
      } else {
        setError('Backend unreachable. Use demo: admin@dravyantra.com / Fleet@2026');
        setLoading(false);
      }
    }
  };

  return (
    <div className="login-root">
      {/* Left panel */}
      <div className="login-left">
        <div style={{ textAlign: 'center', maxWidth: 480 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 40 }}>
            <img src={`${import.meta.env.BASE_URL}logo.png`} alt="DravYantra" style={{ height: 64, width: 'auto', objectFit: 'contain' }} />
          </div>
          <p style={{ fontSize: 18, color: '#94a3b8', lineHeight: 1.7, marginBottom: 40 }}>
            India's most powerful fleet intelligence platform. Real-time GPS, fuel monitoring, driver analytics & compliance — all in one place.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, textAlign: 'left' }}>
            {[
              ['🛰️ Live Tracking', 'GPS for every truck across India'],
              ['⛽ Fuel Analytics', 'Detect pilferage & reduce costs'],
              ['📋 e-Way Bill', 'Compliance monitoring built in'],
              ['📊 Driver Scores', 'Rate & coach each driver'],
              ['💳 FASTag Monitor', 'Never get stuck at a toll'],
              ['🚨 Smart Alerts', 'WhatsApp & SMS notifications'],
            ].map(([t, d]) => (
              <div key={t} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 10, padding: '12px 14px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0', marginBottom: 3 }}>{t}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="login-right">
        <div style={{ width: '100%', maxWidth: 380 }}>
          <div style={{ marginBottom: 28, textAlign: 'center' }}>
            <img
              src={`${import.meta.env.BASE_URL}logo.png`}
              alt="DravYantra"
              style={{ height: 52, width: 'auto', objectFit: 'contain', margin: '0 auto 16px', display: 'block', filter: 'none' }}
            />
            <h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a' }}>Sign in to your account</h2>
            <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>Fleet Intelligence Platform · India</p>
          </div>

          {backendOk !== null && (
            <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:16, padding:'8px 12px', borderRadius:8, background:backendOk?'#f0fdf4':'#fef2f2', border:`1px solid ${backendOk?'#bbf7d0':'#fecaca'}` }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background:backendOk?'#22c55e':'#ef4444' }} />
              <span style={{ fontSize:12, fontWeight:600, color:backendOk?'#16a34a':'#dc2626' }}>{backendOk ? 'Backend Online — Live Data Connected' : 'Backend Offline — Demo mode active'}</span>
            </div>
          )}
          {error && (
            <div className="alert-banner danger" style={{ marginBottom: 16 }}>
              ⚠️ {error}
            </div>
          )}


          <form onSubmit={handle}>
            <div className="field">
              <label>Email Address</label>
              <input type="email" placeholder="admin@dravyantra.com" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
            </div>
            <div className="field">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                <label style={{ marginBottom: 0 }}>Password</label>
                <span style={{ fontSize: 12, color: '#1d4ed8', cursor: 'pointer', fontWeight: 500 }}>Forgot password?</span>
              </div>
              <div style={{ position: 'relative' }}>
                <input type={showPass ? 'text' : 'password'} placeholder="Your password" value={pass} onChange={e => setPass(e.target.value)} autoComplete="current-password" style={{ paddingRight: 40 }} />
                <button type="button" onClick={() => setShowPass(p => !p)} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 4 }}>
                  <Eye size={16} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
              <input type="checkbox" id="stay" style={{ width: 14, height: 14 }} />
              <label htmlFor="stay" style={{ fontSize: 13, color: '#475569', fontWeight: 400 }}>Stay signed in for 30 days</label>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '11px', fontSize: 14, fontWeight: 600 }} disabled={loading}>
              {loading ? (
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 16, height: 16, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 0.6s linear infinite', display: 'inline-block' }} />
                  Signing In…
                </span>
              ) : '🔐 Secure Sign In'}
            </button>
          </form>

          <div style={{ marginTop: 28, padding: '14px', background: '#f8fafc', borderRadius: 8, fontSize: 12, color: '#64748b', border: '1px solid #e2e8f0' }}>
            <div style={{ fontWeight: 700, color: '#475569', marginBottom: 4 }}>Demo Credentials</div>
            <div>Email: <code style={{ background: '#e2e8f0', padding: '1px 5px', borderRadius: 4 }}>admin@dravyantra.com</code></div>
            <div style={{ marginTop: 3 }}>Password: <code style={{ background: '#e2e8f0', padding: '1px 5px', borderRadius: 4 }}>Fleet@2026</code></div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 24, fontSize: 11, color: '#94a3b8' }}>
            DravYantra Logistics Pvt. Ltd. © 2026 · Made in 🇮🇳 India<br />
            <span>SOC 2 Compliant · AES-256 Encrypted · India Data Residency</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
