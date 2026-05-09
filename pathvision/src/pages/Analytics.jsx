import React, { useState, useEffect } from 'react';
import { BarChart2, TrendingUp, TrendingDown, Fuel, Clock, Activity, Download, Calendar } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, PieChart, Pie, Cell } from 'recharts';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr'];
const dailyFuelData = [
  { d: '01', spend: 81200, loss: 5600, budget: 95000 }, { d: '02', spend: 79300, loss: 5100, budget: 95000 },
  { d: '03', spend: 89400, loss: 6200, budget: 95000 }, { d: '04', spend: 102340, loss: 7100, budget: 95000 },
  { d: '05', spend: 87600, loss: 5800, budget: 95000 }, { d: '06', spend: 98120, loss: 6700, budget: 95000 },
  { d: '07', spend: 91340, loss: 6100, budget: 95000 }, { d: '08', spend: 105820, loss: 7400, budget: 95000 },
  { d: '09', spend: 72430, loss: 4900, budget: 95000 },
];
const monthlyMileage = [
  { m: 'Jan', avg: 4.62, target: 5.3 }, { m: 'Feb', avg: 4.75, target: 5.3 },
  { m: 'Mar', avg: 4.81, target: 5.3 }, { m: 'Apr', avg: 4.88, target: 5.3 },
];
const idleByVehicle = [
  { v: 'MH 43 BP 2114', idle: 27, cost: 18900 }, { v: 'MH 14 CX 5543', idle: 25, cost: 17500 },
  { v: 'GJ 12 EZ 9012', idle: 20, cost: 14000 }, { v: 'KA 01 MR 7732', idle: 14, cost: 9800 },
  { v: 'DL 1G BC 8891', idle: 12, cost: 8400 }, { v: 'TN 04 TT 6612', idle: 10, cost: 7000 },
];
const driverScores = [
  { n: 'Muthu Swami', score: 88 }, { n: 'Ramesh Kumar', score: 85 }, { n: 'Suresh Patil', score: 78 },
  { n: 'Vijay Sharma', score: 70 }, { n: 'Abdul Ansari', score: 62 }, { n: 'Gurpreet Singh', score: 58 }, { n: 'Rajendra Prasad', score: 45 },
];
const SPEND_PIE = [
  { name: 'Diesel Fill-Ups', value: 68, color: '#1d4ed8' },
  { name: 'Idle Fuel Loss', value: 14, color: '#f59e0b' },
  { name: 'Theft Suspected', value: 8, color: '#ef4444' },
  { name: 'Toll (FASTag)', value: 10, color: '#7c3aed' },
];
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 8, padding: '8px 12px', boxShadow: '0 4px 12px rgba(0,0,0,0.08)', fontSize: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {payload.map(p => <div key={p.name} style={{ color: p.color, display: 'flex', justifyContent: 'space-between', gap: 12 }}><span>{p.name}</span><span style={{ fontWeight: 700 }}>{typeof p.value === 'number' && p.value > 999 ? '₹' + p.value.toLocaleString('en-IN') : p.value}</span></div>)}
    </div>
  );
};

const Analytics = () => {
  const [range, setRange] = useState('This Month');
  const [liveMetrics, setLiveMetrics] = useState({ totalSpend: 8_07_340, totalLoss: 56420, savings: 38100, co2: 142.4, avgMil: 4.81 });
  const [tab, setTab] = useState('fuel');

  useEffect(() => {
    const int = setInterval(() => {
      setLiveMetrics(m => ({
        totalSpend: m.totalSpend + Math.floor(Math.random() * 80),
        totalLoss: m.totalLoss + Math.floor(Math.random() * 6),
        savings: m.savings + (Math.random() > 0.7 ? 1 : 0),
        co2: +(m.co2 + Math.random() * 0.05).toFixed(1),
        avgMil: +(m.avgMil + (Math.random() * 0.02 - 0.01)).toFixed(2),
      }));
    }, 2500);
    return () => clearInterval(int);
  }, []);

  const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

  return (
    <div className="fade-enter">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>Analytics & Insights</h1>
          <p style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>Deep-dive metrics for fuel, mileage, idle, driver behaviour, and compliance</p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <select className="filter-select" value={range} onChange={e => setRange(e.target.value)}>
            {['Today', 'Last 7 Days', 'This Month', 'Last Month', 'Q1 2026'].map(r => <option key={r}>{r}</option>)}
          </select>
          <button className="btn btn-primary"><Download size={14} /> Export PDF</button>
        </div>
      </div>

      {/* Live KPI strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, marginBottom: 16 }}>
        {[
          { l: 'Total Fuel Spend', v: inr(liveMetrics.totalSpend), c: 'blue', trend: '-3.2%', tUp: false },
          { l: 'Estimated Fuel Loss', v: inr(liveMetrics.totalLoss), c: 'red', trend: '+1.1%', tUp: true },
          { l: 'Savings Identified', v: inr(liveMetrics.savings * 100), c: 'green', trend: '+8%', tUp: false },
          { l: 'CO₂ Emissions', v: liveMetrics.co2 + ' MT', c: 'amber', trend: 'vs 158 MT target', tUp: false },
          { l: 'Fleet Avg Mileage', v: liveMetrics.avgMil + ' km/L', c: 'purple', trend: 'Target: 5.3', tUp: false },
        ].map(m => (
          <div key={m.l} className={`kpi-card ${m.c}`}>
            <div className="kpi-label">{m.l}</div>
            <div className="kpi-value" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: m.v.length > 10 ? 16 : 18, transition: 'all 0.3s' }}>{m.v}</div>
            <div className="kpi-trend"><span className={m.tUp ? 'trend-down' : 'trend-label'}>{m.trend}</span></div>
          </div>
        ))}
      </div>

      {/* Tab Navigation */}
      <div className="tabs-bar">
        {[['fuel', '⛽ Fuel Analytics'], ['mileage', '📊 Mileage'], ['idle', '⏸️ Idle Analysis'], ['driver', '👤 Driver Scores'], ['spend', '💰 Cost Breakdown']].map(([k, l]) => (
          <div key={k} className={`tab-item ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</div>
        ))}
      </div>

      {/* Fuel Analytics */}
      {tab === 'fuel' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: 14 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title"><Fuel size={14} /> Daily Fuel Spend vs Budget (₹)</div>
              <span className="badge info">{range}</span>
            </div>
            <div className="card-body">
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={dailyFuelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="d" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} width={54} tickFormatter={v => '₹' + (v / 1000).toFixed(0) + 'k'} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="spend" name="Actual Spend" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="loss" name="Loss Estimated" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
                  <Line type="monotone" dataKey="budget" name="Budget" stroke="#22c55e" strokeDasharray="5 3" dot={false} strokeWidth={2} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card">
            <div className="card-header"><div className="card-title">💰 Spend Breakdown</div></div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={SPEND_PIE} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {SPEND_PIE.map(e => <Cell key={e.name} fill={e.color} />)}
                  </Pie>
                  <Tooltip formatter={(v) => v + '%'} />
                </PieChart>
              </ResponsiveContainer>
              <div style={{ width: '100%', marginTop: 8 }}>
                {SPEND_PIE.map(e => (
                  <div key={e.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid #f1f5f9', fontSize: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><div style={{ width: 10, height: 10, borderRadius: 2, background: e.color }} />{e.name}</div>
                    <span style={{ fontWeight: 700 }}>{e.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mileage */}
      {tab === 'mileage' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title"><TrendingUp size={14} /> Fleet Average Mileage vs Target (km/L)</div>
            <span className="badge warning">Target: 5.3 km/L · Gap: 0.42</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={monthlyMileage}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis domain={[4, 6]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} width={35} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="avg" name="Fleet Avg" stroke="#1d4ed8" strokeWidth={2.5} dot={{ r: 5, fill: '#1d4ed8' }} />
                <Line type="monotone" dataKey="target" name="Target" stroke="#22c55e" strokeDasharray="5 3" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Idle */}
      {tab === 'idle' && (
        <div className="card">
          <div className="card-header">
            <div className="card-title"><Clock size={14} /> Idle Time & Estimated Fuel Loss by Vehicle</div>
            <span className="badge danger">Threshold: 15%</span>
          </div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={idleByVehicle} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis type="category" dataKey="v" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#475569', fontFamily: 'JetBrains Mono, monospace' }} width={110} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="idle" name="Idle %" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={16} />
                <Bar dataKey="cost" name="Loss (₹)" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Driver Scores */}
      {tab === 'driver' && (
        <div className="card">
          <div className="card-header"><div className="card-title"><Activity size={14} /> Driver Performance Scores</div></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={driverScores} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis type="category" dataKey="n" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#475569' }} width={120} />
                <Tooltip />
                <Bar dataKey="score" name="Score" radius={[0, 6, 6, 0]} barSize={20}
                  fill="#1d4ed8"
                  label={{ position: 'right', fontSize: 11, fontWeight: 700, fill: '#475569' }}
                >
                  {driverScores.map((e, i) => <Cell key={i} fill={e.score >= 75 ? '#22c55e' : e.score >= 55 ? '#f59e0b' : '#ef4444'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Cost Breakdown */}
      {tab === 'spend' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {[
            { title: 'Monthly Fuel Cost Trend', data: [{ m: 'Jan', c: 7_12_000 }, { m: 'Feb', c: 7_48_000 }, { m: 'Mar', c: 7_31_000 }, { m: 'Apr', c: 8_07_340 }], key: 'c', color: '#1d4ed8' },
            { title: 'Monthly Loss Trend', data: [{ m: 'Jan', c: 48000 }, { m: 'Feb', c: 52000 }, { m: 'Mar', c: 49000 }, { m: 'Apr', c: 56420 }], key: 'c', color: '#ef4444' },
          ].map((ch, i) => (
            <div key={i} className="card">
              <div className="card-header"><div className="card-title">{ch.title}</div></div>
              <div className="card-body">
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={ch.data}>
                    <defs>
                      <linearGradient id={`g${i}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={ch.color} stopOpacity={0.15} />
                        <stop offset="95%" stopColor={ch.color} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                    <XAxis dataKey="m" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} width={50} tickFormatter={v => '₹' + (v / 1000).toFixed(0) + 'k'} />
                    <Tooltip formatter={v => '₹' + v.toLocaleString('en-IN')} />
                    <Area type="monotone" dataKey={ch.key} stroke={ch.color} strokeWidth={2.5} fill={`url(#g${i})`} dot={{ r: 4, fill: ch.color }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Analytics;
