import React, { useState } from 'react';
import { Settings as SettingsIcon, User, Bell, Shield, Truck, Plug, Building, Save, CheckCircle, X } from 'lucide-react';

const Toggle = ({ on, onClick }) => (
  <div className={`toggle ${on ? 'on' : ''}`} onClick={onClick}><div className="toggle-thumb" /></div>
);

const Settings = () => {
  const [tab, setTab] = useState('general');
  const [toast, setToast] = useState(null);
  const showToast = (m) => { setToast(m); setTimeout(() => setToast(null), 3000); };

  const [org, setOrg] = useState({ name: 'DravYantra Logistics Pvt. Ltd.', gstin: '27AABCD1234F1ZS', pan: 'AABCD1234F', city: 'Mumbai', state: 'Maharashtra', phone: '+91 22 4001 2000', email: 'ops@dravyantra.com', website: 'dravyantra.com' });
  const [profile, setProfile] = useState({ name: 'Sanjay Kumar', email: 'admin@dravyantra.com', phone: '+91 98765 00001', role: 'Fleet Manager', timezone: 'Asia/Kolkata', lang: 'English (India)' });
  const [notifs, setNotifs] = useState({ overspeed: true, idle: true, fuel_drop: true, eway_bill: true, fastag: true, gps_lost: true, harsh: true, whatsapp: true, sms: true, email_notif: false, push: true });
  const [thresholds, setThresholds] = useState({ speedLimit: 80, idleLimit: 15, fuelDrop: 2, fastagMin: 500, mileageAlert: 4.0 });
  const [integrations, setIntegrations] = useState({ vahan: false, fastag_portal: true, gst_portal: false, google_maps: true, whatsapp_biz: true, tally: false });
  const [pwForm, setPwForm] = useState({ current: '', next: '', confirm: '' });

  const sv = (k, v) => setOrg(o => ({ ...o, [k]: v }));
  const sp = (k, v) => setProfile(p => ({ ...p, [k]: v }));
  const sn = (k) => setNotifs(n => ({ ...n, [k]: !n[k] }));
  const st = (k, v) => setThresholds(t => ({ ...t, [k]: v }));
  const si = (k) => setIntegrations(i => ({ ...i, [k]: !i[k] }));

  return (
    <div className="fade-enter">
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700 }}>Settings</h1>
        <p style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>Manage organization profile, alerts, integrations, and account preferences</p>
      </div>

      {/* Tabs */}
      <div className="tabs-bar">
        {[['general', '🏢 General'], ['profile', '👤 Profile'], ['alerts_cfg', '🔔 Alert Config'], ['thresholds', '⚙️ Thresholds'], ['integrations', '🔌 Integrations'], ['security', '🔒 Security']].map(([k, l]) => (
          <div key={k} className={`tab-item ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</div>
        ))}
      </div>

      {/* General */}
      {tab === 'general' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 14 }}>
          <div className="card">
            <div className="card-header"><div className="card-title"><Building size={14} /> Organization Profile</div></div>
            <div className="card-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, padding: '14px', background: '#f8fafc', borderRadius: 10 }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: 'linear-gradient(135deg,#1d4ed8,#3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 22, color: 'white' }}>DY</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>{org.name}</div>
                  <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>GSTIN: {org.gstin}</div>
                  <button className="btn btn-sm btn-secondary" style={{ marginTop: 8 }} onClick={() => showToast('📷 Upload logo feature coming soon')}>Change Logo</button>
                </div>
              </div>
              <div className="field-row">
                <div className="field"><label>Organization Name</label><input value={org.name} onChange={e => sv('name', e.target.value)} /></div>
                <div className="field"><label>GSTIN</label><input value={org.gstin} onChange={e => sv('gstin', e.target.value)} className="mono" /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>PAN Number</label><input value={org.pan} onChange={e => sv('pan', e.target.value)} className="mono" /></div>
                <div className="field"><label>Primary Phone</label><input value={org.phone} onChange={e => sv('phone', e.target.value)} /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>City</label><input value={org.city} onChange={e => sv('city', e.target.value)} /></div>
                <div className="field"><label>State</label>
                  <select value={org.state} onChange={e => sv('state', e.target.value)}>
                    {['Andhra Pradesh', 'Gujarat', 'Karnataka', 'Maharashtra', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
              <div className="field-row">
                <div className="field"><label>Operations Email</label><input type="email" value={org.email} onChange={e => sv('email', e.target.value)} /></div>
                <div className="field"><label>Website</label><input value={org.website} onChange={e => sv('website', e.target.value)} /></div>
              </div>
              <button className="btn btn-primary" onClick={() => showToast('✅ Organization profile saved!')}><Save size={14} /> Save Changes</button>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card">
              <div className="card-header"><div className="card-title">📊 Plan Details</div></div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ background: 'linear-gradient(135deg,#1e3a8a,#1d4ed8)', borderRadius: 10, padding: '14px 16px', color: 'white' }}>
                  <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600, letterSpacing: 1 }}>CURRENT PLAN</div>
                  <div style={{ fontSize: 20, fontWeight: 800, marginTop: 4 }}>Enterprise</div>
                  <div style={{ fontSize: 12, opacity: 0.8, marginTop: 2 }}>Valid till: 31 Dec 2026</div>
                </div>
                {[['Vehicles', '32 / Unlimited'], ['Drivers', '28 / Unlimited'], ['GPS Devices', '32 active'], ['Alerts/Month', '∞'], ['Data Retention', '5 Years'], ['API Access', '✅ Enabled']].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, borderBottom: '1px solid #f1f5f9', paddingBottom: 6 }}>
                    <span style={{ color: '#64748b' }}>{k}</span><span style={{ fontWeight: 600 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">🌐 Region Settings</div></div>
              <div className="card-body">
                <div className="field"><label>Currency</label><select><option>INR (₹) – Indian Rupee</option></select></div>
                <div className="field"><label>Timezone</label><select><option>Asia/Kolkata (IST +5:30)</option></select></div>
                <div className="field"><label>Distance Unit</label><select><option>Kilometres (km)</option><option>Miles (mi)</option></select></div>
                <div className="field"><label>Fuel Unit</label><select><option>Litres (L)</option></select></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile */}
      {tab === 'profile' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 14 }}>
          <div className="card">
            <div className="card-header"><div className="card-title"><User size={14} /> My Profile</div></div>
            <div className="card-body">
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 24, padding: '14px', background: '#f8fafc', borderRadius: 10 }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, color: 'white' }}>SK</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{profile.name}</div>
                  <div style={{ fontSize: 12, color: '#64748b' }}>{profile.role} · DravYantra Logistics</div>
                  <span className="badge info" style={{ fontSize: 10, marginTop: 4 }}>Super Admin</span>
                </div>
                <button className="btn btn-sm btn-secondary" style={{ marginLeft: 'auto' }} onClick={() => showToast('📷 Upload photo coming soon')}>Change Photo</button>
              </div>
              <div className="field-row">
                <div className="field"><label>Full Name</label><input value={profile.name} onChange={e => sp('name', e.target.value)} /></div>
                <div className="field"><label>Role</label><input value={profile.role} readOnly style={{ background: '#f8fafc' }} /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>Email Address</label><input type="email" value={profile.email} onChange={e => sp('email', e.target.value)} /></div>
                <div className="field"><label>Mobile Number</label><input value={profile.phone} onChange={e => sp('phone', e.target.value)} /></div>
              </div>
              <div className="field-row">
                <div className="field"><label>Timezone</label><select value={profile.timezone} onChange={e => sp('timezone', e.target.value)}><option>Asia/Kolkata (IST +5:30)</option></select></div>
                <div className="field"><label>Language</label><select value={profile.lang} onChange={e => sp('lang', e.target.value)}><option>English (India)</option><option>Hindi</option><option>Marathi</option><option>Tamil</option></select></div>
              </div>
              <button className="btn btn-primary" onClick={() => showToast('✅ Profile saved!')}><Save size={14} /> Save Profile</button>
            </div>
          </div>

          {/* Team Members */}
          <div className="card">
            <div className="card-header"><div className="card-title">👥 Team Members</div><button className="btn btn-sm btn-primary" onClick={() => showToast('👥 Invite sent!')}>+ Invite</button></div>
            <div className="card-body" style={{ padding: '8px 14px' }}>
              {[
                { n: 'Sanjay Kumar', role: 'Super Admin', email: 'admin@dravyantra.com', active: true },
                { n: 'Priya Mehta', role: 'Operations Manager', email: 'priya@dravyantra.com', active: true },
                { n: 'Rohit Sharma', role: 'Fleet Analyst', email: 'rohit@dravyantra.com', active: true },
                { n: 'Anjali Rao', role: 'Finance', email: 'anjali@dravyantra.com', active: false },
              ].map((m, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: i < 3 ? '1px solid #f1f5f9' : 'none' }}>
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: 'white', fontSize: 12, flexShrink: 0 }}>
                    {m.n.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{m.n}</div>
                    <div style={{ fontSize: 11, color: '#64748b' }}>{m.role}</div>
                  </div>
                  <div className={`status-dot ${m.active ? 'running' : 'stopped'}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Alert Config */}
      {tab === 'alerts_cfg' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">🔔 Alert Types</div></div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {[
                { k: 'overspeed', l: 'Over-Speed Detection', d: 'Alerts when vehicle exceeds speed limit' },
                { k: 'idle', l: 'Excess Idle Warning', d: 'When idle time exceeds configured threshold' },
                { k: 'fuel_drop', l: 'Fuel Drop / Theft', d: 'Sudden fuel level drop without filling' },
                { k: 'eway_bill', l: 'e-Way Bill Expiry', d: 'Alert 6 hours before expiry' },
                { k: 'fastag', l: 'FASTag Low Balance', d: 'When balance drops below minimum amount' },
                { k: 'gps_lost', l: 'GPS Signal Lost', d: 'When GPS connectivity is interrupted' },
                { k: 'harsh', l: 'Harsh Driving Events', d: 'Hard braking, rapid acceleration' },
              ].map(a => (
                <div key={a.k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>{a.l}</div>
                    <div style={{ fontSize: 11.5, color: '#64748b' }}>{a.d}</div>
                  </div>
                  <Toggle on={notifs[a.k]} onClick={() => sn(a.k)} />
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card">
              <div className="card-header"><div className="card-title">📱 Notification Channels</div></div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[
                  { k: 'whatsapp', l: 'WhatsApp Business', d: '+91 98765 00001', icon: '📲' },
                  { k: 'sms', l: 'SMS Alerts', d: 'Registered mobile numbers', icon: '💬' },
                  { k: 'email_notif', l: 'Email Notifications', d: 'admin@dravyantra.com', icon: '📧' },
                  { k: 'push', l: 'In-App Notifications', d: 'Browser and mobile push', icon: '🔔' },
                ].map(c => (
                  <div key={c.k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <span style={{ fontSize: 20 }}>{c.icon}</span>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{c.l}</div>
                        <div style={{ fontSize: 11, color: '#64748b' }}>{c.d}</div>
                      </div>
                    </div>
                    <Toggle on={notifs[c.k]} onClick={() => sn(c.k)} />
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">⏰ Quiet Hours</div></div>
              <div className="card-body">
                <div className="field-row">
                  <div className="field"><label>From</label><input type="time" defaultValue="22:00" /></div>
                  <div className="field"><label>Until</label><input type="time" defaultValue="06:00" /></div>
                </div>
                <p style={{ fontSize: 12, color: '#64748b' }}>Critical alerts (theft, breakdown) will always be sent regardless of quiet hours.</p>
                <button className="btn btn-primary" style={{ marginTop: 10 }} onClick={() => showToast('✅ Quiet hours saved!')}><Save size={14} /> Save</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Thresholds */}
      {tab === 'thresholds' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="card">
            <div className="card-header"><div className="card-title">⚙️ Alert Thresholds</div></div>
            <div className="card-body">
              {[
                { k: 'speedLimit', l: 'Vehicle Speed Limit', unit: 'km/h', min: 40, max: 120 },
                { k: 'idleLimit', l: 'Max Idle Time', unit: '%', min: 5, max: 40 },
                { k: 'fuelDrop', l: 'Fuel Drop Alert (Litres)', unit: 'L in 10 min', min: 1, max: 10 },
                { k: 'fastagMin', l: 'Minimum FASTag Balance', unit: '₹', min: 100, max: 2000 },
                { k: 'mileageAlert', l: 'Low Mileage Alert Below', unit: 'km/L', min: 2, max: 6 },
              ].map(f => (
                <div key={f.k} style={{ marginBottom: 20 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#475569' }}>{f.l}</label>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, color: '#1d4ed8', fontSize: 13 }}>{thresholds[f.k]} {f.unit}</span>
                  </div>
                  <input type="range" min={f.min} max={f.max} step={f.k === 'mileageAlert' ? 0.1 : 1} value={thresholds[f.k]} onChange={e => st(f.k, +e.target.value)} style={{ width: '100%', accentColor: '#1d4ed8' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#94a3b8', marginTop: 2 }}>
                    <span>{f.min} {f.unit}</span><span>{f.max} {f.unit}</span>
                  </div>
                </div>
              ))}
              <button className="btn btn-primary" onClick={() => showToast('✅ Thresholds saved!')}><Save size={14} /> Save Thresholds</button>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">📋 Compliance Reminders</div></div>
            <div className="card-body">
              <p style={{ fontSize: 13, color: '#64748b', marginBottom: 16 }}>Set how many days before expiry you want reminders for each compliance item.</p>
              {[['Insurance', 30], ['PUC Certificate', 15], ['Permit', 30], ['Driver License', 60], ['Vehicle Fitness', 30], ['e-Way Bill', 6]].map(([l, d]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <label style={{ fontSize: 13, fontWeight: 600 }}>{l} (days before)</label>
                  <input type="number" defaultValue={d} style={{ width: 70, padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: 6, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, textAlign: 'center' }} />
                </div>
              ))}
              <button className="btn btn-primary" onClick={() => showToast('✅ Reminder settings saved!')}><Save size={14} /> Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Integrations */}
      {tab === 'integrations' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
          {[
            { k: 'vahan', name: 'VAHAN Portal', org: 'MoRTH / NIC', icon: '🚗', desc: 'Auto-fetch vehicle RC, permit, and fitness data', color: '#1d4ed8' },
            { k: 'fastag_portal', name: 'FASTag / NETC', org: 'NPCI', icon: '💳', desc: 'Real-time FASTag balance and toll transaction sync', color: '#16a34a' },
            { k: 'gst_portal', name: 'GST Portal', org: 'GSTN', icon: '📋', desc: 'e-Way Bill generation and compliance tracking', color: '#d97706' },
            { k: 'google_maps', name: 'Google Maps', org: 'Google', icon: '🗺️', desc: 'Route optimization and real-time traffic alerts', color: '#ef4444' },
            { k: 'whatsapp_biz', name: 'WhatsApp Business', org: 'Meta', icon: '📲', desc: 'Automated alert notifications to mobile numbers', color: '#22c55e' },
            { k: 'tally', name: 'Tally ERP', org: 'Tally Solutions', icon: '📊', desc: 'Auto-sync fuel and toll expenses to accounting', color: '#7c3aed' },
          ].map(intg => (
            <div key={intg.k} className="card" style={{ borderTop: `3px solid ${intg.color}` }}>
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                  <span style={{ fontSize: 28 }}>{intg.icon}</span>
                  <Toggle on={integrations[intg.k]} onClick={() => { si(intg.k); showToast(`${integrations[intg.k] ? '🔌 Disconnected' : '✅ Connected'}: ${intg.name}`); }} />
                </div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{intg.name}</div>
                <div style={{ fontSize: 11.5, color: '#64748b', marginBottom: 8 }}>{intg.org}</div>
                <div style={{ fontSize: 12, color: '#475569', lineHeight: 1.5, marginBottom: 12 }}>{intg.desc}</div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <div style={{ width: 7, height: 7, borderRadius: '50%', background: integrations[intg.k] ? '#22c55e' : '#94a3b8' }} />
                  <span style={{ fontSize: 12, color: integrations[intg.k] ? '#16a34a' : '#94a3b8', fontWeight: 600 }}>{integrations[intg.k] ? 'Connected' : 'Not Connected'}</span>
                </div>
                {integrations[intg.k] && (
                  <button className="btn btn-sm btn-secondary" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }} onClick={() => showToast(`⚙️ Opening ${intg.name} settings…`)}>Configure</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Security */}
      {tab === 'security' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div className="card">
            <div className="card-header"><div className="card-title"><Shield size={14} /> Change Password</div></div>
            <div className="card-body">
              <div className="field"><label>Current Password</label><input type="password" value={pwForm.current} onChange={e => setPwForm(f => ({ ...f, current: e.target.value }))} placeholder="••••••••" /></div>
              <div className="field"><label>New Password</label><input type="password" value={pwForm.next} onChange={e => setPwForm(f => ({ ...f, next: e.target.value }))} placeholder="••••••••" /></div>
              <div className="field"><label>Confirm New Password</label><input type="password" value={pwForm.confirm} onChange={e => setPwForm(f => ({ ...f, confirm: e.target.value }))} placeholder="••••••••" /></div>
              <div style={{ padding: '10px 12px', background: '#f8fafc', borderRadius: 8, fontSize: 12, color: '#64748b', marginBottom: 14 }}>
                Password must be at least 8 characters, contain uppercase, lowercase, and a special character.
              </div>
              <button className="btn btn-primary" onClick={() => { if (pwForm.next === pwForm.confirm && pwForm.next.length >= 8) showToast('✅ Password changed!'); else showToast('❌ Passwords do not match or too short'); }}><Shield size={14} /> Update Password</button>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card">
              <div className="card-header"><div className="card-title">🔒 Security Settings</div></div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {[['Two-Factor Authentication (OTP)', true], ['Session Timeout (30 min)', true], ['Login Alerts via Email', true], ['API Key Access', false]].map(([l, d]) => (
                  <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13 }}>
                    <span style={{ fontWeight: 500 }}>{l}</span>
                    <Toggle on={d} onClick={() => showToast(`⚙️ Setting changed`)} />
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-header"><div className="card-title">📋 Active Sessions</div></div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[
                  { dev: 'Chrome on Windows', ip: '103.21.xx.xx', loc: 'Mumbai, Maharashtra', active: true },
                  { dev: 'Safari on iPhone', ip: '117.96.xx.xx', loc: 'Pune, Maharashtra', active: false },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: i < 1 ? '1px solid #f1f5f9' : 'none' }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 13 }}>{s.dev}</div>
                      <div style={{ fontSize: 11, color: '#64748b' }}>{s.ip} · {s.loc}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      {s.active && <span className="badge success" style={{ fontSize: 10 }}>Current</span>}
                      {!s.active && <button className="btn btn-sm btn-danger" onClick={() => showToast('🔒 Session revoked')}>Revoke</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast"><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />{toast}</div>}
    </div>
  );
};

export default Settings;
