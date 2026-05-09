import React, { useState, useEffect } from 'react';
import { Users, Star, TrendingUp, TrendingDown, AlertTriangle, Phone, MapPin, Clock, Fuel, Activity, ChevronRight, X, Plus, Download, Award } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const DRIVERS = [
  { id: 'DRV-1001', name: 'Muthu Swami', phone: '+91 94430 12345', age: 38, exp: 12, lic: 'TN0620140012345', licExp: '2028-06-30', blood: 'B+', vehicle: 'TN 04 TT 6612', status: 'on_duty', score: 88, mil: 5.7, idle: 10, trips: 142, harsh: 2, overSpeed: 1, deviation: 0, fuelEff: 94, rating: 4.8, home: 'Chennai', onLeave: false },
  { id: 'DRV-1002', name: 'Ramesh Kumar', phone: '+91 98765 43210', age: 42, exp: 16, lic: 'MH0520100067890', licExp: '2027-05-15', blood: 'O+', vehicle: 'MH 14 CX 5543', status: 'on_duty', score: 85, mil: 5.6, idle: 12, trips: 198, harsh: 5, overSpeed: 3, deviation: 1, fuelEff: 89, rating: 4.6, home: 'Pune', onLeave: false },
  { id: 'DRV-1003', name: 'Suresh Patil', phone: '+91 99834 56789', age: 35, exp: 9, lic: 'KA0920150045678', licExp: '2026-09-22', blood: 'A+', vehicle: 'KA 01 MR 7732', status: 'on_duty', score: 78, mil: 5.1, idle: 14, trips: 87, harsh: 7, overSpeed: 5, deviation: 2, fuelEff: 82, rating: 4.2, home: 'Bangalore', onLeave: false },
  { id: 'DRV-1004', name: 'Gurpreet Singh', phone: '+91 98184 11223', age: 44, exp: 18, lic: 'DL0420090023456', licExp: '2027-04-01', blood: 'AB+', vehicle: 'DL 1G BC 8891', status: 'on_duty', score: 58, mil: 4.1, idle: 23, trips: 210, harsh: 18, overSpeed: 12, deviation: 4, fuelEff: 68, rating: 3.6, home: 'Delhi', onLeave: false },
  { id: 'DRV-1005', name: 'Abdul Ansari', phone: '+91 97854 32109', age: 39, exp: 11, lic: 'GJ0720130034567', licExp: '2026-07-18', blood: 'O-', vehicle: 'GJ 12 EZ 9012', status: 'idle', score: 62, mil: 4.3, idle: 47, trips: 124, harsh: 12, overSpeed: 8, deviation: 6, fuelEff: 72, rating: 3.8, home: 'Ahmedabad', onLeave: false },
  { id: 'DRV-1006', name: 'Rajendra Prasad', phone: '+91 96740 87654', age: 47, exp: 21, lic: 'MH4320050056789', licExp: '2027-03-10', blood: 'A-', vehicle: 'MH 43 BP 2114', status: 'on_duty', score: 45, mil: 3.9, idle: 27, trips: 312, harsh: 29, overSpeed: 24, deviation: 8, fuelEff: 58, rating: 3.1, home: 'Nashik', onLeave: false },
  { id: 'DRV-1007', name: 'Vijay Sharma', phone: '+91 95521 65432', age: 33, exp: 7, lic: 'RJ1420190078901', licExp: '2029-12-20', blood: 'B-', vehicle: 'RJ 14 GA 7741', status: 'on_duty', score: 70, mil: 5.0, idle: 18, trips: 56, harsh: 9, overSpeed: 6, deviation: 3, fuelEff: 75, rating: 4.0, home: 'Jaipur', onLeave: false },
  { id: 'DRV-1008', name: 'Krishnamurthy T', phone: '+91 88012 34567', age: 51, exp: 25, lic: 'TN0320010023456', licExp: '2027-08-15', blood: 'O+', vehicle: '—', status: 'leave', score: 81, mil: 5.3, idle: 15, trips: 387, harsh: 4, overSpeed: 2, deviation: 1, fuelEff: 88, rating: 4.5, home: 'Coimbatore', onLeave: true },
];

const radarData = (d) => [
  { s: 'Mileage', v: Math.min(100, Math.round((d.mil / 6) * 100)) },
  { s: 'Idle Ctrl', v: Math.max(0, 100 - d.idle * 2) },
  { s: 'Safety', v: Math.max(0, 100 - d.harsh * 2 - d.overSpeed * 1.5) },
  { s: 'Route', v: Math.max(0, 100 - d.deviation * 10) },
  { s: 'Fuel Eff', v: d.fuelEff },
];

const ScoreRing = ({ score }) => {
  const color = score >= 75 ? '#16a34a' : score >= 55 ? '#d97706' : '#dc2626';
  const r = 40, circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  return (
    <svg width={100} height={100} viewBox="0 0 100 100">
      <circle cx={50} cy={50} r={r} fill="none" stroke="#e2e8f0" strokeWidth={10} />
      <circle cx={50} cy={50} r={r} fill="none" stroke={color} strokeWidth={10} strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round" transform="rotate(-90 50 50)" style={{ transition: 'stroke-dasharray 0.8s ease' }} />
      <text x={50} y={48} textAnchor="middle" fontSize={18} fontWeight={800} fill={color}>{score}</text>
      <text x={50} y={63} textAnchor="middle" fontSize={9} fill="#94a3b8">/100</text>
    </svg>
  );
};

const DriverDrawer = ({ driver: d, onClose }) => {
  if (!d) return null;
  const licDays = Math.ceil((new Date(d.licExp) - new Date()) / 86400000);
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 400, display: 'flex' }}>
      <div style={{ flex: 1, background: 'rgba(15,23,42,0.4)' }} onClick={onClose} />
      <div style={{ width: 520, background: 'white', overflowY: 'auto', boxShadow: '-8px 0 32px rgba(0,0,0,0.15)', padding: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: `linear-gradient(135deg, ${d.score >= 75 ? '#16a34a,#22c55e' : d.score >= 55 ? '#d97706,#f59e0b' : '#dc2626,#ef4444'})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: 'white', fontSize: 20 }}>
              {d.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{d.name}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>{d.id} · {d.exp} yrs exp · Age {d.age}</div>
              <div style={{ fontSize: 12, color: '#64748b', display: 'flex', gap: 8, alignItems: 'center', marginTop: 3 }}>
                <Phone size={11} />{d.phone} &nbsp;•&nbsp; 🩸 {d.blood}
              </div>
            </div>
          </div>
          <button onClick={onClose} className="btn-icon btn" style={{ border: 'none' }}><X size={18} /></button>
        </div>

        {/* Score + Radar */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 0.5 }}>Driver Score</div>
            <ScoreRing score={d.score} />
            <div style={{ fontSize: 12, marginTop: 6, display: 'flex', gap: 4, alignItems: 'center' }}>
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill={i <= Math.round(d.rating) ? '#f59e0b' : 'none'} stroke="#f59e0b" />)}
              <span style={{ color: '#64748b', fontSize: 12 }}>{d.rating}</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>Behaviour Radar</div>
            <ResponsiveContainer width="100%" height={130}>
              <RadarChart data={radarData(d)}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="s" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                <Radar dataKey="v" stroke={d.score >= 75 ? '#16a34a' : d.score >= 55 ? '#d97706' : '#dc2626'} fill={d.score >= 75 ? '#16a34a' : d.score >= 55 ? '#d97706' : '#dc2626'} fillOpacity={0.25} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 20 }}>
          {[
            { l: 'Trips', v: d.trips, ic: '🚛' },
            { l: 'Mileage', v: d.mil + ' km/L', ic: '⛽' },
            { l: 'Idle Avg', v: d.idle + '%', ic: '⏸️', warn: d.idle > 20 },
            { l: 'Harsh Brake', v: d.harsh, ic: '🛑', warn: d.harsh > 10 },
            { l: 'Over-Speed', v: d.overSpeed, ic: '🚨', warn: d.overSpeed > 5 },
            { l: 'Deviation', v: d.deviation, ic: '📍', warn: d.deviation > 3 },
            { l: 'Fuel Eff', v: d.fuelEff + '%', ic: '💧', warn: d.fuelEff < 70 },
            { l: 'Home Base', v: d.home, ic: '🏠' },
          ].map(k => (
            <div key={k.l} style={{ background: k.warn ? '#fef2f2' : '#f8fafc', borderRadius: 8, padding: '8px 10px', textAlign: 'center', border: k.warn ? '1px solid #fecaca' : 'none' }}>
              <div style={{ fontSize: 14 }}>{k.ic}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 12, color: k.warn ? '#dc2626' : '#0f172a', marginTop: 2 }}>{k.v}</div>
              <div style={{ fontSize: 9, color: '#94a3b8', marginTop: 1 }}>{k.l}</div>
            </div>
          ))}
        </div>

        {/* License */}
        <div style={{ background: licDays < 60 ? '#fffbeb' : '#f8fafc', border: `1px solid ${licDays < 60 ? '#fde68a' : '#e2e8f0'}`, borderRadius: 10, padding: '12px 14px', marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>🪪 License & Compliance</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
            <div><span style={{ color: '#94a3b8' }}>License No.</span><br /><span className="mono" style={{ fontWeight: 600 }}>{d.lic}</span></div>
            <div><span style={{ color: '#94a3b8' }}>Expires</span><br /><span style={{ fontWeight: 600, color: licDays < 30 ? '#dc2626' : '#0f172a' }}>{new Date(d.licExp).toLocaleDateString('en-IN')} ({licDays}d)</span></div>
          </div>
        </div>

        {/* Assigned vehicle */}
        <div style={{ background: '#f8fafc', borderRadius: 10, padding: '12px 14px', marginBottom: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>🚛 Assigned Vehicle</div>
          <div className="mono" style={{ fontWeight: 700, color: d.vehicle === '—' ? '#94a3b8' : '#1d4ed8', fontSize: 14 }}>{d.vehicle}</div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" style={{ flex: 1 }}><Phone size={14} /> Call Driver</button>
          <button className="btn btn-secondary" style={{ flex: 1 }}><Activity size={14} /> Full Report</button>
        </div>
      </div>
    </div>
  );
};

const weeklyData = [
  { d: 'Mon', trips: 3, harsh: 2, score: 82 }, { d: 'Tue', trips: 4, harsh: 1, score: 86 },
  { d: 'Wed', trips: 2, harsh: 3, score: 74 }, { d: 'Thu', trips: 5, harsh: 0, score: 92 },
  { d: 'Fri', trips: 4, harsh: 2, score: 80 }, { d: 'Sat', trips: 3, harsh: 1, score: 85 },
  { d: 'Sun', trips: 1, harsh: 0, score: 90 },
];

const Drivers = () => {
  const [drivers, setDrivers] = useState(DRIVERS);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('score');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const int = setInterval(() => {
      setDrivers(prev => prev.map(d => ({
        ...d,
        score: d.onLeave ? d.score : Math.max(0, Math.min(100, Math.round(d.score + (Math.random() * 2 - 1)))),
        idle: d.status === 'on_duty' ? Math.max(0, +(d.idle + (Math.random() * 1 - 0.5)).toFixed(1)) : d.idle,
        mil: d.status === 'on_duty' ? Math.max(2, +(d.mil + (Math.random() * 0.1 - 0.05)).toFixed(2)) : d.mil,
      })));
    }, 3000);
    return () => clearInterval(int);
  }, []);

  const filtered = drivers.filter(d => {
    const q = search.toLowerCase();
    return !q || d.name.toLowerCase().includes(q) || d.id.toLowerCase().includes(q) || d.vehicle.toLowerCase().includes(q) || d.home.toLowerCase().includes(q);
  }).sort((a, b) => sortBy === 'score' ? b.score - a.score : sortBy === 'trips' ? b.trips - a.trips : a.name.localeCompare(b.name));

  const avgScore = Math.round(drivers.reduce((s, d) => s + d.score, 0) / drivers.length);
  const topDriver = [...drivers].sort((a, b) => b.score - a.score)[0];
  const atRisk = drivers.filter(d => d.score < 60).length;

  return (
    <div className="fade-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>Driver Management</h1>
          <p style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>Performance scores, behaviour analytics, compliance & licensing — updated live</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-secondary"><Download size={14} /> Export</button>
          <button className="btn btn-primary"><Plus size={14} /> Add Driver</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid" style={{ gridTemplateColumns: 'repeat(5,1fr)', marginBottom: 16 }}>
        <div className="kpi-card blue">
          <div className="kpi-label">Total Drivers</div>
          <div className="kpi-value">28 <span style={{ fontSize: 13, color: '#94a3b8' }}>enrolled</span></div>
          <div className="kpi-trend"><span className="trend-label">8 shown in demo</span></div>
        </div>
        <div className="kpi-card green">
          <div className="kpi-label">On Duty Now</div>
          <div className="kpi-value" style={{ color: '#16a34a' }}>{drivers.filter(d => d.status === 'on_duty').length}</div>
          <div className="kpi-trend"><span className="trend-label">Active trips</span></div>
        </div>
        <div className="kpi-card purple">
          <div className="kpi-label">Fleet Avg Score</div>
          <div className="kpi-value" style={{ color: '#7c3aed', fontFamily: 'JetBrains Mono, monospace' }}>{avgScore}<span style={{ fontSize: 13, color: '#94a3b8' }}>/100</span></div>
          <div className="kpi-trend"><div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, color: '#22c55e' }}><div className="sync-pulse" />Live</div></div>
        </div>
        <div className="kpi-card red">
          <div className="kpi-label">At-Risk Drivers</div>
          <div className="kpi-value" style={{ color: '#dc2626' }}>{atRisk}</div>
          <div className="kpi-trend"><span className="text-danger">Score &lt; 60</span></div>
        </div>
        <div className="kpi-card amber">
          <div className="kpi-label">Top Driver</div>
          <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}><Award size={16} style={{ color: '#d97706' }} />{topDriver?.name.split(' ')[0]}</div>
          <div className="kpi-trend"><span className="badge success">Score {topDriver?.score}</span></div>
        </div>
      </div>

      {/* Weekly Fleet Behaviour Chart */}
      <div className="card mb-4">
        <div className="card-header">
          <div className="card-title"><Activity size={14} /> Fleet Weekly Behaviour (All Drivers)</div>
          <span className="badge info">This Week</span>
        </div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} width={30} />
              <Tooltip />
              <Bar dataKey="trips" name="Trips" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={18} />
              <Bar dataKey="harsh" name="Harsh Events" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Filter + Sort */}
      <div className="filter-bar">
        <div className="search-input">
          <Users size={14} style={{ color: '#94a3b8', flexShrink: 0 }} />
          <input placeholder="Search driver name, ID, vehicle, city…" value={search} onChange={e => setSearch(e.target.value)} />
          {search && <X size={14} style={{ color: '#94a3b8', cursor: 'pointer', flexShrink: 0 }} onClick={() => setSearch('')} />}
        </div>
        <span style={{ fontSize: 13, color: '#64748b' }}>Sort by:</span>
        {[['score', 'Score'], ['trips', 'Trips'], ['name', 'Name']].map(([k, l]) => (
          <button key={k} className={`btn btn-sm ${sortBy === k ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSortBy(k)}>{l}</button>
        ))}
      </div>

      {/* Driver Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 12 }}>
        {filtered.map((d, rank) => (
          <div key={d.id} className="card" style={{ cursor: 'pointer', borderLeft: `3px solid ${d.score >= 75 ? '#22c55e' : d.score >= 55 ? '#f59e0b' : '#ef4444'}`, position: 'relative' }} onClick={() => setSelected(d)}>
            {rank < 3 && sortBy === 'score' && (
              <div style={{ position: 'absolute', top: 10, right: 12, fontSize: 20 }}>{rank === 0 ? '🥇' : rank === 1 ? '🥈' : '🥉'}</div>
            )}
            {d.onLeave && <div style={{ position: 'absolute', top: 8, right: 10, background: '#f1f5f9', color: '#64748b', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 20, border: '1px solid #e2e8f0' }}>ON LEAVE</div>}
            <div className="card-body">
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 46, height: 46, flexShrink: 0, borderRadius: '50%', background: `linear-gradient(135deg,${d.score >= 75 ? '#16a34a,#22c55e' : d.score >= 55 ? '#d97706,#f59e0b' : '#dc2626,#ef4444'})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, color: 'white', fontSize: 16 }}>
                  {d.name.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>{d.name}</div>
                  <div style={{ fontSize: 11, color: '#64748b', marginTop: 1 }}>{d.id} · {d.exp} yrs exp</div>
                  <div style={{ fontSize: 11, color: '#64748b', display: 'flex', gap: 6, alignItems: 'center', marginTop: 1, flexWrap: 'wrap' }}>
                    <span className="mono">{d.vehicle}</span>
                    <span>•</span>
                    <span>{d.home}</span>
                    <span className={`badge ${d.status === 'on_duty' ? 'success' : d.status === 'idle' ? 'warning' : 'neutral'}`} style={{ fontSize: 9 }}>
                      <div className={`status-dot ${d.status === 'on_duty' ? 'running' : d.status}`} />
                      {d.status === 'on_duty' ? 'On Duty' : d.status === 'idle' ? 'Idle' : 'Leave'}
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: 'center', flexShrink: 0 }}>
                  <ScoreRing score={d.score} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, marginTop: 14 }}>
                {[
                  { l: 'km/L', v: d.mil.toFixed(1), warn: d.mil < 4.5 },
                  { l: 'Idle', v: d.idle.toFixed(0) + '%', warn: d.idle > 20 },
                  { l: 'Harsh', v: d.harsh, warn: d.harsh > 10 },
                  { l: 'O-Speed', v: d.overSpeed, warn: d.overSpeed > 5 },
                ].map(k => (
                  <div key={k.l} style={{ background: k.warn ? '#fef2f2' : '#f8fafc', borderRadius: 6, padding: '5px 6px', textAlign: 'center' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, fontSize: 12, color: k.warn ? '#dc2626' : '#0f172a' }}>{k.v}</div>
                    <div style={{ fontSize: 9, color: '#94a3b8' }}>{k.l}</div>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#94a3b8', marginBottom: 3 }}>
                  <span>Fuel Efficiency</span><span>{d.fuelEff}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-bar-fill" style={{ width: d.fuelEff + '%', background: d.fuelEff >= 80 ? '#22c55e' : d.fuelEff >= 65 ? '#f59e0b' : '#ef4444' }} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, paddingTop: 10, borderTop: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', gap: 3 }}>{[1, 2, 3, 4, 5].map(i => <Star key={i} size={11} fill={i <= Math.round(d.rating) ? '#f59e0b' : 'none'} stroke="#f59e0b" />)}<span style={{ fontSize: 11, color: '#64748b', marginLeft: 4 }}>{d.rating}</span></div>
                <div style={{ fontSize: 11, color: '#64748b' }}>{d.trips} trips completed</div>
                <ChevronRight size={14} style={{ color: '#94a3b8' }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Drawer */}
      {selected && <DriverDrawer driver={selected} onClose={() => setSelected(null)} />}
    </div>
  );
};

export default Drivers;
