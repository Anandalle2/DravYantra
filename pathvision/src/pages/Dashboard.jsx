import React, { useState, useEffect } from 'react';
import { Fuel, TrendingDown, TrendingUp, Truck, Activity, Users, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getDashboard } from '../api/client';
import { useWebSocket } from '../hooks/useWebSocket';

const INR = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const SEVERITY_COLOR = { critical: '#dc2626', high: '#d97706', medium: '#2563eb', low: '#16a34a' };

// Chart data (fuel trend - synthetic, enriched by server kpis)
const BASE_CHART = [
  {d:'01 Apr',used:42000,lost:2800},{d:'02 Apr',used:44000,lost:3100},{d:'03 Apr',used:41000,lost:2600},
  {d:'04 Apr',used:48000,lost:3400},{d:'05 Apr',used:46000,lost:3200},{d:'06 Apr',used:50000,lost:3600},
  {d:'07 Apr',used:47000,lost:3300},{d:'08 Apr',used:52000,lost:3700},{d:'09 Apr',used:49000,lost:3500},
  {d:'10 Apr',used:45000,lost:3100},{d:'11 Apr',used:51000,lost:3600},
];

const Dashboard = () => {
  const [kpis, setKpis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liveVehicles, setLiveVehicles] = useState([]);
  const [liveAlerts, setLiveAlerts] = useState([]);
  const [ticker, setTicker] = useState([]);

  // ── Initial REST fetch ──────────────────────────────────
  useEffect(() => {
    getDashboard()
      .then(d => { setKpis(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // ── WebSocket live updates ──────────────────────────────
  useWebSocket({
    snapshot: (data) => {
      setLiveVehicles(data.vehicles || []);
      setLiveAlerts(data.alerts || []);
      buildTicker(data.alerts || []);
    },
    telemetry: (data) => {
      setLiveVehicles(data.vehicles || []);
      // Update KPI live metrics
      setKpis(prev => {
        if (!prev) return prev;
        const vs = data.vehicles || [];
        const running = vs.filter(v => v.status === 'running').length;
        const avgMileage = vs.length ? +(vs.reduce((s,v)=>s+v.mileage,0)/vs.length).toFixed(2) : prev.kpis.avgMileage;
        const avgIdle    = vs.length ? +(vs.reduce((s,v)=>s+v.idlePct,0)/vs.length).toFixed(1) : prev.kpis.avgIdle;
        const avgHealth  = vs.length ? Math.round(vs.reduce((s,v)=>s+v.health,0)/vs.length) : prev.kpis.avgHealth;
        return { ...prev, fleet: { ...prev.fleet, running }, kpis: { ...prev.kpis, avgMileage, avgIdle, avgHealth } };
      });
    },
    new_alert: (a) => {
      setLiveAlerts(prev => [a, ...prev.slice(0, 19)]);
      buildTicker([a]);
    },
  });

  const buildTicker = (alerts) => {
    setTicker(prev => [...alerts.map(a => `${a.plate} — ${a.msg}`), ...prev].slice(0, 10));
  };

  if (loading) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 300, flexDirection: 'column', gap: 16 }}>
      <div style={{ width: 40, height: 40, border: '3px solid #e2e8f0', borderTopColor: '#1d4ed8', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <span style={{ color: '#64748b', fontSize: 13 }}>Connecting to DravYantra backend…</span>
    </div>
  );

  const k = kpis?.kpis || {};
  const f = kpis?.fleet || {};
  const d = kpis?.drivers || {};
  const t = kpis?.trips || {};

  const runningVehicles = liveVehicles.filter(v => v.status === 'running');
  const avgScore = d.avgScore || 0;

  return (
    <div className="fade-enter">
      {/* Live Alert Ticker */}
      {ticker.length > 0 && (
        <div className="live-ticker">
          <span className="ticker-label">LIVE</span>
          <div className="ticker-content">
            <div className="ticker-scroll">
              {[...ticker, ...ticker].map((t, i) => (
                <span key={i} className="ticker-item">
                  <span style={{ color: '#ef4444', fontSize: 10 }}>●</span> {t}
                  <span className="ticker-dot-sep" style={{ margin: '0 16px' }}>•••</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* KPI Grid */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 16 }}>
        <div className="kpi-card blue">
          <div className="kpi-icon-wrap blue"><Fuel size={18} /></div>
          <div className="kpi-label">Monthly Fuel Spend</div>
          <div className="kpi-value">{INR(k.fuelSpend || 0)}</div>
          <div className="kpi-trend"><TrendingDown size={12} className="trend-up" /><span className="trend-up">3.2% vs last month</span></div>
        </div>
        <div className="kpi-card red">
          <div className="kpi-icon-wrap red"><TrendingDown size={18} /></div>
          <div className="kpi-label">Est. Fuel Loss (Idle + Theft)</div>
          <div className="kpi-value" style={{ color: '#dc2626' }}>{INR(k.pilferage || 0)}</div>
          <div className="kpi-trend"><span className="badge danger" style={{ fontSize: 10 }}>{k.fuelSpend ? ((k.pilferage/k.fuelSpend)*100).toFixed(1) : 0}% of spend</span></div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-icon-wrap green"><TrendingUp size={18} /></div>
          <div className="kpi-label">Savings Opportunity</div>
          <div className="kpi-value" style={{ color: '#16a34a' }}>{INR(k.savings || 0)}</div>
          <div className="kpi-trend"><TrendingUp size={12} className="trend-down" /><span className="text-success">5.4% achievable this month</span></div>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-icon-wrap amber"><Truck size={18} /></div>
          <div className="kpi-label">Vehicles Active Now</div>
          <div className="kpi-value">{f.running || 0} <span style={{ fontSize: 13, color: '#94a3b8' }}>/ {f.total || 0}</span></div>
          <div className="kpi-trend"><div className="sync-pulse" /><span style={{ fontSize: 12, color: '#22c55e', marginLeft: 4 }}>Live from backend</span></div>
        </div>
        <div className="kpi-card purple">
          <div className="kpi-icon-wrap purple"><Activity size={18} /></div>
          <div className="kpi-label">Fleet Avg. Mileage</div>
          <div className="kpi-value" style={{ fontFamily: 'JetBrains Mono,monospace' }}>{k.avgMileage || '—'}<span style={{ fontSize: 13, color: '#94a3b8' }}> km/L</span></div>
          <div className="kpi-trend"><span className="trend-label">Benchmark: 5.3 km/L</span></div>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-icon-wrap amber"><Activity size={18} /></div>
          <div className="kpi-label">Avg. Idle Time</div>
          <div className="kpi-value" style={{ color: (k.avgIdle||0) > 20 ? '#d97706' : '#0f172a', fontFamily:'JetBrains Mono,monospace' }}>{k.avgIdle || 0}<span style={{ fontSize: 14 }}>%</span></div>
          <div className="kpi-trend"><span className="trend-label">{(k.avgIdle||0) > 20 ? '⚠️ Above target' : 'Within target'}</span></div>
        </div>
        <div className="kpi-card blue">
          <div className="kpi-icon-wrap blue"><Activity size={18} /></div>
          <div className="kpi-label">Fleet Health Score</div>
          <div className="kpi-value" style={{ color: (k.avgHealth||0) >= 75 ? '#16a34a' : (k.avgHealth||0) >= 55 ? '#d97706' : '#dc2626', fontFamily:'JetBrains Mono,monospace' }}>{k.avgHealth || 0}<span style={{ fontSize: 14, color: '#94a3b8' }}>/100</span></div>
          <div className="kpi-trend"><span className="trend-label">{avgScore >= 75 ? 'Good' : avgScore >= 55 ? 'Average' : 'Needs attention'} — {avgScore}th percentile</span></div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-icon-wrap green"><Users size={18} /></div>
          <div className="kpi-label">Active Drivers</div>
          <div className="kpi-value">{d.active || 0} <span style={{ fontSize: 13, color: '#94a3b8' }}>/ {d.total || 0}</span></div>
          <div className="kpi-trend"><span className="trend-label">{d.onLeave || 0} on leave today</span></div>
        </div>
      </div>

      {/* Charts + Alerts Row */}
      <div className="dash-grid-main">
        {/* Fuel Chart */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Fuel size={14} /> Fuel Used vs Fuel Lost (Last 15 Days)</div>
            <span className="badge info">Live updating</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={BASE_CHART}>
                <defs>
                  <linearGradient id="gUsed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#1d4ed8" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0}    />
                  </linearGradient>
                  <linearGradient id="gLost" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#ef4444" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} width={42} tickFormatter={v => '₹'+(v/1000).toFixed(0)+'k'} />
                <Tooltip formatter={(v, n) => ['₹' + v.toLocaleString('en-IN'), n === 'used' ? 'Fuel Used' : 'Fuel Lost']} />
                <Area type="monotone" dataKey="used" stroke="#1d4ed8" strokeWidth={2} fill="url(#gUsed)" dot={false} />
                <Area type="monotone" dataKey="lost" stroke="#ef4444" strokeWidth={2} fill="url(#gLost)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Live Alerts Panel */}
        <div className="card">
          <div className="card-header">
            <div className="card-title"><AlertTriangle size={14} /> Active Alerts</div>
            <span className="badge danger">{liveAlerts.length}</span>
          </div>
          <div style={{ maxHeight: 290, overflowY: 'auto' }}>
            {liveAlerts.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>All clear ✅</div>
            ) : liveAlerts.slice(0, 8).map(a => (
              <div key={a.id} style={{ padding: '10px 16px', borderBottom: '1px solid #f1f5f9', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 3, minHeight: 36, background: SEVERITY_COLOR[a.severity] || '#94a3b8', borderRadius: 2, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="mono" style={{ fontWeight: 700, color: '#1d4ed8', fontSize: 12 }}>{a.plate}</div>
                  <div style={{ fontSize: 12, color: '#475569', marginTop: 2, lineHeight: 1.4 }}>{a.msg}</div>
                  <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 3 }}>{new Date(a.time).toLocaleTimeString('en-IN')}</div>
                </div>
                <span className="badge" style={{ fontSize: 9, background: SEVERITY_COLOR[a.severity]+'20', color: SEVERITY_COLOR[a.severity], border:`1px solid ${SEVERITY_COLOR[a.severity]}44`, flexShrink: 0 }}>{a.severity}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Fleet Table */}
      {runningVehicles.length > 0 && (
        <div className="card mt-4">
          <div className="card-header">
            <div className="card-title"><Truck size={14} /> Live Fleet Status</div>
            <div style={{ fontSize: 12, color: '#22c55e', display: 'flex', gap: 5, alignItems: 'center', fontWeight: 600 }}><div className="sync-pulse" />Real-time via WebSocket</div>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Plate</th><th>Driver</th><th>Location</th><th>Speed</th><th>Fuel</th><th>Mileage</th><th>Health</th><th>FASTag</th></tr></thead>
              <tbody>
                {runningVehicles.map(v => (
                  <tr key={v.id}>
                    <td><span className="mono" style={{ fontWeight: 700, color: '#1d4ed8' }}>{v.plate}</span></td>
                    <td style={{ fontSize: 12 }}>{v.driver}</td>
                    <td style={{ fontSize: 11, color: '#64748b', maxWidth: 160 }}>{v.location}</td>
                    <td><span className="mono" style={{ fontWeight: 700, color: v.speed > 80 ? '#dc2626' : '#0f172a' }}>{v.speed}</span><span style={{ fontSize: 10, color: '#94a3b8' }}> km/h</span></td>
                    <td style={{ minWidth: 80 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <div className="progress-bar" style={{ flex: 1 }}><div className="progress-bar-fill" style={{ width: v.fuel+'%', background: v.fuel < 20 ? '#ef4444' : v.fuel < 40 ? '#f59e0b' : '#22c55e' }} /></div>
                        <span className="mono" style={{ fontSize: 11, width: 28 }}>{Math.round(v.fuel)}%</span>
                      </div>
                    </td>
                    <td><span className="mono" style={{ color: v.mileage < 4.5 ? '#dc2626' : '#16a34a', fontWeight: 700 }}>{v.mileage.toFixed(1)}</span><span style={{ fontSize: 10, color: '#94a3b8' }}> km/L</span></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                        <div className="progress-bar" style={{ flex: 1 }}><div className="progress-bar-fill" style={{ width: v.health+'%', background: v.health >= 75 ? '#22c55e' : v.health >= 50 ? '#f59e0b' : '#ef4444' }} /></div>
                        <span className="mono" style={{ fontSize: 11, width: 28 }}>{v.health}</span>
                      </div>
                    </td>
                    <td><span className="mono" style={{ fontWeight: 600, fontSize: 12, color: v.fastagBal < 500 ? '#dc2626' : '#0f172a' }}>₹{v.fastagBal.toLocaleString('en-IN')}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
