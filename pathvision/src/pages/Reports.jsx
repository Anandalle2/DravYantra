import React, { useState } from 'react';
import { FileText, Download, Calendar, Filter, Eye, Printer, Mail, CheckCircle } from 'lucide-react';

const REPORTS = [
  { id: 'RPT-0109', name: 'Monthly Fuel Consumption Report', type: 'Fuel', period: 'March 2026', generated: '01 Apr 2026', size: '1.4 MB', format: 'PDF', status: 'ready' },
  { id: 'RPT-0108', name: 'Driver Performance Scorecard', type: 'Driver', period: 'March 2026', generated: '01 Apr 2026', size: '820 KB', format: 'PDF', status: 'ready' },
  { id: 'RPT-0107', name: 'Fleet Idle Time Analysis', type: 'Fuel', period: 'Q1 2026', generated: '31 Mar 2026', size: '2.1 MB', format: 'Excel', status: 'ready' },
  { id: 'RPT-0106', name: 'Trip Completion Summary', type: 'Trip', period: 'March 2026', generated: '01 Apr 2026', size: '560 KB', format: 'PDF', status: 'ready' },
  { id: 'RPT-0105', name: 'FASTag & Toll Expenditure', type: 'Compliance', period: 'March 2026', generated: '01 Apr 2026', size: '340 KB', format: 'PDF', status: 'ready' },
  { id: 'RPT-0104', name: 'Vehicle Health & Service Report', type: 'Maintenance', period: 'March 2026', generated: '31 Mar 2026', size: '1.1 MB', format: 'PDF', status: 'ready' },
  { id: 'RPT-0103', name: 'e-Way Bill Compliance Summary', type: 'Compliance', period: 'Q1 2026', generated: '31 Mar 2026', size: '640 KB', format: 'Excel', status: 'ready' },
  { id: 'RPT-0102', name: 'CO₂ Emission Report', type: 'Environment', period: 'Q1 2026', generated: '28 Mar 2026', size: '280 KB', format: 'PDF', status: 'ready' },
  { id: 'RPT-0101', name: 'Insurance Expiry Alert List', type: 'Compliance', period: 'Apr 2026', generated: '09 Apr 2026', size: '120 KB', format: 'PDF', status: 'ready' },
];

const TYPE_COLORS = {
  Fuel: '#1d4ed8', Driver: '#7c3aed', Trip: '#16a34a', Compliance: '#d97706',
  Maintenance: '#dc2626', Environment: '#0891b2',
};

const TEMPLATES = [
  { name: 'Fuel Efficiency Summary', desc: 'Vehicle-wise km/L, cost/km, and trend', icon: '⛽' },
  { name: 'Driver Behaviour Report', desc: 'Scoring, harsh braking, over-speed incidents', icon: '👤' },
  { name: 'Compliance Tracker', desc: 'Insurance, PUC, permit, e-Way Bill status', icon: '📋' },
  { name: 'Trip Profitability Analysis', desc: 'Revenue vs fuel cost per trip', icon: '🚛' },
  { name: 'Idle Wastage Report', desc: 'Idle hours, fuel wasted, cost impact', icon: '⏸️' },
  { name: 'Custom Date Range', desc: 'Build a report for any custom period', icon: '📅' },
];

const Reports = () => {
  const [filter, setFilter] = useState('all');
  const [generating, setGenerating] = useState(null);
  const [toast, setToast] = useState(null);
  const [schedule, setSchedule] = useState({ email: 'sanjay@dravyantra.com', freq: 'Monthly', day: '1st' });

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3000); };

  const handleGenerate = (name) => {
    setGenerating(name);
    setTimeout(() => {
      setGenerating(null);
      showToast(`✅ "${name}" report generated successfully!`);
    }, 2200);
  };

  const handleDownload = (r) => { showToast(`📥 Downloading ${r.name} (${r.size})…`); };
  const handleEmail = (r) => { showToast(`📧 Report sent to ${schedule.email}`); };

  const types = ['all', ...Array.from(new Set(REPORTS.map(r => r.type)))];
  const filtered = filter === 'all' ? REPORTS : REPORTS.filter(r => r.type === filter);

  return (
    <div className="fade-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>Reports</h1>
          <p style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>Generate, schedule, and export detailed fleet reports</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16 }}>
        <div>
          {/* Generate New */}
          <div className="card mb-4">
            <div className="card-header"><div className="card-title">⚡ Generate New Report</div></div>
            <div className="card-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {TEMPLATES.map(t => (
                  <div key={t.name}
                    onClick={() => !generating && handleGenerate(t.name)}
                    style={{
                      border: `1px solid ${generating === t.name ? '#1d4ed8' : '#e2e8f0'}`,
                      borderRadius: 10, padding: '14px 12px', cursor: generating ? 'default' : 'pointer',
                      background: generating === t.name ? '#eff6ff' : 'white', transition: 'all 0.2s',
                    }}
                    className="card"
                  >
                    <div style={{ fontSize: 22, marginBottom: 8 }}>{t.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{t.name}</div>
                    <div style={{ fontSize: 11.5, color: '#64748b', lineHeight: 1.4 }}>{t.desc}</div>
                    {generating === t.name && (
                      <div style={{ marginTop: 10 }}>
                        <div className="progress-bar">
                          <div className="progress-bar-fill" style={{ width: '70%', background: '#1d4ed8', animation: 'none' }} />
                        </div>
                        <div style={{ fontSize: 11, color: '#1d4ed8', marginTop: 4 }}>Generating…</div>
                      </div>
                    )}
                    {!generating && (
                      <button className="btn btn-sm btn-primary" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }}>Generate</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Report List */}
          <div className="filter-bar">
            {types.map(t => (
              <button key={t} className={`btn btn-sm ${filter === t ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setFilter(t)} style={{ textTransform: 'capitalize' }}>{t}</button>
            ))}
          </div>
          <div className="card">
            <div className="table-wrap">
              <table className="data-table">
                <thead><tr>
                  <th>Report ID</th><th>Name</th><th>Type</th><th>Period</th>
                  <th>Generated</th><th>Format</th><th>Size</th><th>Actions</th>
                </tr></thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id}>
                      <td><span className="mono" style={{ color: '#1d4ed8', fontWeight: 700 }}>{r.id}</span></td>
                      <td style={{ fontWeight: 600, fontSize: 13, maxWidth: 220 }}>{r.name}</td>
                      <td><span className="badge" style={{ background: TYPE_COLORS[r.type] + '20', color: TYPE_COLORS[r.type], border: `1px solid ${TYPE_COLORS[r.type]}44`, fontSize: 10 }}>{r.type}</span></td>
                      <td style={{ fontSize: 12, color: '#64748b' }}>{r.period}</td>
                      <td style={{ fontSize: 12, color: '#94a3b8' }}>{r.generated}</td>
                      <td><span className={`badge ${r.format === 'PDF' ? 'danger' : 'success'}`} style={{ fontSize: 10 }}>{r.format}</span></td>
                      <td style={{ fontSize: 12, color: '#94a3b8' }}>{r.size}</td>
                      <td>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <button className="btn btn-sm btn-secondary" onClick={() => showToast(`📄 Previewing ${r.name}…`)} title="Preview"><Eye size={12} /></button>
                          <button className="btn btn-sm btn-primary" onClick={() => handleDownload(r)} title="Download"><Download size={12} /></button>
                          <button className="btn btn-sm btn-secondary" onClick={() => handleEmail(r)} title="Email"><Mail size={12} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Schedule + Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Schedule */}
          <div className="card">
            <div className="card-header"><div className="card-title">📅 Auto-Schedule Reports</div></div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="field" style={{ marginBottom: 0 }}>
                <label>Send To Email</label>
                <input value={schedule.email} onChange={e => setSchedule(s => ({ ...s, email: e.target.value }))} />
              </div>
              <div className="field" style={{ marginBottom: 0 }}>
                <label>Frequency</label>
                <select value={schedule.freq} onChange={e => setSchedule(s => ({ ...s, freq: e.target.value }))}>
                  {['Daily', 'Weekly', 'Monthly', 'Quarterly'].map(f => <option key={f}>{f}</option>)}
                </select>
              </div>
              <div className="field" style={{ marginBottom: 0 }}>
                <label>Send on Day</label>
                <select value={schedule.day} onChange={e => setSchedule(s => ({ ...s, day: e.target.value }))}>
                  {['1st', '5th', '10th', '15th', 'Last day'].map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => showToast('✅ Schedule saved! Reports will be sent automatically.')}>
                <CheckCircle size={14} /> Save Schedule
              </button>
              <div style={{ fontSize: 11.5, color: '#64748b', background: '#f8fafc', borderRadius: 8, padding: '8px 10px' }}>
                Next scheduled report: <strong>01 May 2026</strong>
              </div>
            </div>
          </div>

          {/* Report Stats */}
          <div className="card">
            <div className="card-header"><div className="card-title">📊 Report Statistics</div></div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { l: 'Total Reports Generated', v: 109, icon: '📄' },
                { l: 'This Month', v: 14, icon: '📅' },
                { l: 'Scheduled Running', v: 6, icon: '⏱️' },
                { l: 'Avg. Generation Time', v: '2.3 sec', icon: '⚡' },
              ].map(s => (
                <div key={s.l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid #f1f5f9', fontSize: 13 }}>
                  <span style={{ color: '#475569' }}>{s.icon} {s.l}</span>
                  <span style={{ fontWeight: 700, color: '#0f172a' }}>{s.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick formats */}
          <div className="card">
            <div className="card-header"><div className="card-title">📤 Quick Export</div></div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[['Export All as ZIP', 'Download all April reports in one ZIP', '📦'], ['Share via WhatsApp', 'Send key metrics to fleet group', '📲'], ['Print Summary', 'Print 1-page executive summary', '🖨️']].map(([l, d, ic]) => (
                <button key={l} className="btn btn-secondary" style={{ width: '100%', justifyContent: 'flex-start', gap: 10 }} onClick={() => showToast(`${ic} ${l}`)}>
                  <span style={{ fontSize: 16 }}>{ic}</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 600, fontSize: 12 }}>{l}</div>
                    <div style={{ fontSize: 10.5, color: '#94a3b8', marginTop: 1 }}>{d}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {toast && <div className="toast"><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />{toast}</div>}
    </div>
  );
};

export default Reports;
