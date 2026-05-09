import React, { useState, useEffect } from 'react';
import { MapPin, Truck, Fuel, Clock, AlertTriangle, Navigation, RefreshCw } from 'lucide-react';

// Simulated Indian highway coordinates (latitude/longitude for display only)
const INDIA_ROUTES = [
  { from: 'Mumbai', to: 'Pune', nh: 'NH-48' },
  { from: 'Delhi', to: 'Jaipur', nh: 'NH-48' },
  { from: 'Bangalore', to: 'Chennai', nh: 'NH-44' },
  { from: 'Ahmedabad', to: 'Surat', nh: 'NH-48' },
  { from: 'Hyderabad', to: 'Vijayawada', nh: 'NH-65' },
];

const LIVE_VEHICLES = [
  { plate: 'MH 14 CX 5543', model: 'Tata Prima 5530', driver: 'Ramesh Kumar', status: 'running', speed: 64, route: 'Mumbai → Pune', eta: '1h 22m', fuel: 68, lat: 18.5, lng: 73.8, color: '#22c55e' },
  { plate: 'DL 1G BC 8891', model: 'BharatBenz 2823', driver: 'Gurpreet Singh', status: 'running', speed: 78, route: 'Delhi → Jaipur', eta: '2h 45m', fuel: 72, lat: 28.7, lng: 77.1, color: '#22c55e' },
  { plate: 'GJ 12 EZ 9012', model: 'Ashok Leyland 2820', driver: 'Abdul Ansari', status: 'idle', speed: 0, route: 'Gandhidham Port', eta: '—', fuel: 54, lat: 23.0, lng: 70.1, color: '#f59e0b' },
  { plate: 'KA 01 MR 7732', model: 'Tata Ultra 1918', driver: 'Suresh Patil', status: 'running', speed: 55, route: 'Bangalore → Chennai', eta: '3h 10m', fuel: 81, lat: 12.9, lng: 77.6, color: '#22c55e' },
  { plate: 'MH 43 BP 2114', model: 'Eicher Pro 2114', driver: 'Rajendra Prasad', status: 'running', speed: 92, route: 'Mumbai → Pune Exp', eta: '48m', fuel: 35, lat: 18.9, lng: 73.1, color: '#ef4444' },
  { plate: 'TN 04 TT 6612', model: 'Tata Prima 4928', driver: 'Muthu Swami', status: 'running', speed: 61, route: 'Chennai Port', eta: '2h 30m', fuel: 77, lat: 13.0, lng: 80.2, color: '#22c55e' },
  { plate: 'UP 16 AD 4455', model: 'BharatBenz 3528', driver: 'N/A', status: 'offline', speed: 0, route: 'Noida Depot', eta: '—', fuel: 0, lat: 28.5, lng: 77.4, color: '#94a3b8' },
];

const LiveTracking = () => {
  const [vehicles, setVehicles] = useState(LIVE_VEHICLES);
  const [selected, setSelected] = useState(LIVE_VEHICLES[0]);
  const [filter, setFilter] = useState('all');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const int = setInterval(() => {
      setTick(t => t + 1);
      setVehicles(prev => prev.map(v => v.status === 'running' ? ({
        ...v,
        speed: Math.max(0, Math.min(110, Math.round(v.speed + (Math.random() * 8 - 4)))),
        fuel: Math.max(5, +(v.fuel - Math.random() * 0.05).toFixed(1)),
        lat: +(v.lat + (Math.random() * 0.004 - 0.002)).toFixed(4),
        lng: +(v.lng + (Math.random() * 0.004 - 0.002)).toFixed(4),
      }) : v));
    }, 2000);
    return () => clearInterval(int);
  }, []);

  useEffect(() => {
    if (selected) {
      const updated = vehicles.find(v => v.plate === selected.plate);
      if (updated) setSelected(updated);
    }
  }, [vehicles]);

  const filtered = filter === 'all' ? vehicles : vehicles.filter(v => v.status === filter);
  const counts = {
    all: vehicles.length,
    running: vehicles.filter(v => v.status === 'running').length,
    idle: vehicles.filter(v => v.status === 'idle').length,
    offline: vehicles.filter(v => v.status === 'offline').length,
  };

  return (
    <div className="fade-enter">
      <div className="page-header">
        <h1>Live Fleet Tracking</h1>
        <p>Real-time GPS tracking for all active vehicles across India</p>
      </div>

      {/* KPI bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        {[
          { label: 'Running', count: counts.running, color: '#22c55e', bg: '#f0fdf4' },
          { label: 'Idle', count: counts.idle, color: '#f59e0b', bg: '#fffbeb' },
          { label: 'Offline', count: counts.offline, color: '#ef4444', bg: '#fef2f2' },
          { label: 'Total Fleet', count: 32, color: '#1d4ed8', bg: '#eff6ff' },
        ].map(s => (
          <div key={s.label} style={{ background: s.bg, border: `1px solid ${s.color}22`, borderRadius: 10, padding: '8px 16px', display: 'flex', gap: 10, alignItems: 'center' }}>
            <div className="status-dot" style={{ background: s.color, width: 8, height: 8 }} />
            <span style={{ fontSize: 13, fontWeight: 500, color: '#475569' }}>{s.label}</span>
            <span style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.count}</span>
          </div>
        ))}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto', fontSize: 12, color: '#22c55e', fontWeight: 600 }}>
          <div className="sync-pulse" />Updating every 2s
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 14, height: 'calc(100vh - 280px)' }}>
        {/* Map area */}
        <div className="card" style={{ overflow: 'hidden', position: 'relative' }}>
          <div className="map-placeholder" style={{ height: '100%', minHeight: 480 }}>
            {/* India map schematic */}
            <svg width="100%" height="100%" viewBox="0 0 800 900" style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
              {/* Rough India outline for visual context */}
              <path d="M300,60 L420,50 L500,80 L580,120 L620,200 L640,300 L660,400 L620,500 L580,580 L520,650 L460,720 L400,760 L380,790 L360,760 L300,700 L250,640 L200,560 L180,460 L160,380 L180,280 L220,180 L260,110 Z" 
                fill="none" stroke="#1d4ed8" strokeWidth="2" />
            </svg>

            {/* Place vehicle dots on map */}
            {vehicles.map((v, i) => {
              // Map lat/lng to SVG coords (rough projection for India region)
              const x = ((v.lng - 68) / (90 - 68)) * 700 + 50;
              const y = ((35 - v.lat) / (35 - 8)) * 800 + 50;
              const isSelected = selected?.plate === v.plate;
              return (
                <div
                  key={v.plate}
                  onClick={() => setSelected(v)}
                  style={{
                    position: 'absolute',
                    left: `${((v.lng - 68) / 24) * 90}%`,
                    top: `${((35 - v.lat) / 27) * 85}%`,
                    transform: 'translate(-50%, -100%)',
                    cursor: 'pointer',
                    zIndex: isSelected ? 20 : 10,
                    transition: 'left 0.8s ease, top 0.8s ease',
                  }}
                >
                  <div style={{
                    background: v.color, color: 'white', borderRadius: 20,
                    padding: isSelected ? '6px 10px' : '4px 8px',
                    fontSize: isSelected ? 12 : 10, fontWeight: 700,
                    boxShadow: `0 2px 12px ${v.color}66`,
                    border: isSelected ? '2px solid white' : '1px solid rgba(255,255,255,0.5)',
                    whiteSpace: 'nowrap',
                    transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                    transition: 'transform 0.2s',
                  }}>
                    <Truck size={isSelected ? 13 : 10} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 3 }} />
                    {v.plate}
                  </div>
                  <div style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: `8px solid ${v.color}`, margin: '0 auto' }} />
                </div>
              );
            })}

            {/* Map legend */}
            <div style={{ position: 'absolute', bottom: 12, left: 12, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(4px)', border: '1px solid #e2e8f0', borderRadius: 8, padding: '8px 12px', fontSize: 11.5 }}>
              <div style={{ fontWeight: 700, marginBottom: 4, color: '#0f172a' }}>Map Legend</div>
              {[['#22c55e', 'Running'], ['#f59e0b', 'Idle'], ['#ef4444', 'Alert'], ['#94a3b8', 'Offline']].map(([c, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: c }} />
                  <span style={{ color: '#475569' }}>{l}</span>
                </div>
              ))}
            </div>

            {/* India label */}
            <div style={{ position: 'absolute', bottom: 12, right: 12, fontSize: 11, color: '#94a3b8', fontWeight: 700, letterSpacing: 2 }}>INDIA (schematic)</div>
          </div>
        </div>

        {/* Right: Vehicle list + detail */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          {/* Filter */}
          <div style={{ display: 'flex', gap: 6 }}>
            {['all', 'running', 'idle', 'offline'].map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`} style={{ textTransform: 'capitalize', flex: 1 }}>
                {f} {f !== 'offline' || true ? `(${counts[f]})` : ''}
              </button>
            ))}
          </div>

          {/* Vehicle list */}
          <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 6 }}>
            {filtered.map(v => (
              <div
                key={v.plate}
                onClick={() => setSelected(v)}
                style={{
                  background: selected?.plate === v.plate ? '#eff6ff' : 'white',
                  border: `1px solid ${selected?.plate === v.plate ? '#bfdbfe' : '#e2e8f0'}`,
                  borderRadius: 10, padding: '10px 12px', cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div className="mono" style={{ fontWeight: 700, fontSize: 13, color: '#1d4ed8' }}>{v.plate}</div>
                  <span className={`badge ${v.status === 'running' ? 'success' : v.status === 'idle' ? 'warning' : 'neutral'}`} style={{ fontSize: 10 }}>
                    <div className={`status-dot ${v.status}`} />{v.status}
                  </span>
                </div>
                <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>{v.driver} • {v.model}</div>
                <div style={{ display: 'flex', gap: 12, marginTop: 6, fontSize: 11.5 }}>
                  <span style={{ color: v.speed > 85 ? '#ef4444' : '#475569' }}><Navigation size={10} style={{ display: 'inline' }} /> {v.speed} km/h</span>
                  <span style={{ color: v.fuel < 30 ? '#ef4444' : '#475569' }}><Fuel size={10} style={{ display: 'inline' }} /> {v.fuel.toFixed(0)}%</span>
                  <span style={{ color: '#475569' }}><Clock size={10} style={{ display: 'inline' }} /> ETA {v.eta}</span>
                </div>
                <div style={{ marginTop: 6, height: 3, background: '#e2e8f0', borderRadius: 2 }}>
                  <div style={{ height: '100%', background: v.fuel < 30 ? '#ef4444' : '#22c55e', width: v.fuel + '%', borderRadius: 2, transition: 'width 0.5s' }} />
                </div>
              </div>
            ))}
          </div>

          {/* Selected vehicle detail */}
          {selected && (
            <div className="card" style={{ flexShrink: 0 }}>
              <div className="card-header" style={{ padding: '10px 14px' }}>
                <div className="card-title" style={{ fontSize: 12 }}>📍 {selected.plate} Details</div>
                <span className="badge info" style={{ fontSize: 10 }}>Live</span>
              </div>
              <div className="card-body" style={{ padding: '10px 14px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, fontSize: 12 }}>
                  {[
                    ['Driver', selected.driver],
                    ['Route', selected.route],
                    ['Speed', `${selected.speed} km/h`],
                    ['ETA', selected.eta],
                    ['Fuel Level', `${selected.fuel.toFixed(1)}%`],
                    ['GPS', `${selected.lat.toFixed(4)}°N, ${selected.lng.toFixed(4)}°E`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <div style={{ color: '#94a3b8', fontSize: 10.5, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k}</div>
                      <div style={{ fontWeight: 600, color: '#0f172a', marginTop: 1 }}>{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiveTracking;
