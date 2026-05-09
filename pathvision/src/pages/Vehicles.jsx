import React, { useState, useEffect } from 'react';
import { CheckCircle, Download, Plus, Filter, X } from 'lucide-react';
import { getVehicles } from '../api/client';
import { useWebSocket } from '../hooks/useWebSocket';

const STATUS_COLOR = { running:'#16a34a', idle:'#d97706', offline:'#94a3b8' };

const VehicleDrawer = ({ vehicle: v, onClose }) => {
  if (!v) return null;
  const days = (d) => d ? Math.ceil((new Date(d) - new Date()) / 86400000) : '?';
  const daysColor = (d) => d < 15 ? '#dc2626' : d < 30 ? '#d97706' : '#16a34a';

  return (
    <div style={{ position:'fixed', inset:0, zIndex:400, display:'flex' }}>
      <div style={{ flex:1, background:'rgba(15,23,42,0.4)' }} onClick={onClose} />
      <div style={{ width:480, background:'white', overflowY:'auto', boxShadow:'-8px 0 32px rgba(0,0,0,0.15)', padding:24 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
          <div>
            <div className="mono" style={{ fontSize:20, fontWeight:800, color:'#1d4ed8' }}>{v.plate}</div>
            <div style={{ fontSize:13, color:'#64748b', marginTop:2 }}>{v.make} {v.model} · {v.year} · {v.type}</div>
          </div>
          <button className="btn-icon btn" onClick={onClose} style={{ border:'none' }}><X size={18} /></button>
        </div>

        {/* Status bar */}
        <div style={{ background: v.status==='running'?'#f0fdf4':v.status==='idle'?'#fffbeb':'#f8fafc', border:`1px solid ${v.status==='running'?'#bbf7d0':v.status==='idle'?'#fde68a':'#e2e8f0'}`, borderRadius:10, padding:'12px 16px', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'space-between' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div className={`status-dot ${v.status}`} style={{ width:10, height:10 }} />
            <span style={{ fontWeight:700, fontSize:14, color: STATUS_COLOR[v.status]||'#94a3b8' }}>{v.status.charAt(0).toUpperCase()+v.status.slice(1)}</span>
            {v.status==='running' && <span style={{ fontSize:12, color:'#64748b' }}>@ {v.location}</span>}
          </div>
          <span style={{ fontFamily:'JetBrains Mono,monospace', fontWeight:700, fontSize:16 }}>{v.speed} km/h</span>
        </div>

        {/* Live Telemetry */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:18 }}>
          {[
            { l:'Mileage',   v:v.mileage?.toFixed(1)+' km/L', warn: v.mileage < 4.5 },
            { l:'Idle Time', v:v.idlePct+'%',                  warn: v.idlePct > 20 },
            { l:'Health',    v:v.health+'/100',                 warn: v.health < 60  },
            { l:'Fuel Level',v:Math.round(v.fuel)+'%',          warn: v.fuel < 20    },
            { l:'FASTag Bal',v:'₹'+v.fastagBal?.toLocaleString('en-IN'), warn: v.fastagBal < 500 },
            { l:'Odometer',  v:v.odometer?.toLocaleString('en-IN')+' km', warn:false },
          ].map(m => (
            <div key={m.l} style={{ background: m.warn?'#fef2f2':'#f8fafc', borderRadius:8, padding:'9px 10px', textAlign:'center', border: m.warn?'1px solid #fecaca':'none' }}>
              <div style={{ fontFamily:'JetBrains Mono,monospace', fontWeight:700, fontSize:13, color: m.warn?'#dc2626':'#0f172a' }}>{m.v}</div>
              <div style={{ fontSize:10, color:'#94a3b8', marginTop:2 }}>{m.l}</div>
            </div>
          ))}
        </div>

        {/* Compliance Tracker */}
        <div style={{ background:'#f8fafc', borderRadius:10, padding:'12px 14px', marginBottom:16 }}>
          <div style={{ fontWeight:700, fontSize:13, marginBottom:10 }}>📋 Compliance Tracker</div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {[
              { l:'Insurance', d:v.insurance }, { l:'Permit', d:v.permit },
              { l:'PUC', d:v.puc }, { l:`Service (${v.service}d)`, d:null },
            ].map(c => (
              <div key={c.l} style={{ background: c.d && days(c.d)<30?'#fef2f2':c.d&&days(c.d)<60?'#fffbeb':'white', border:`1px solid ${c.d&&days(c.d)<30?'#fecaca':c.d&&days(c.d)<60?'#fde68a':'#e2e8f0'}`, borderRadius:6, padding:'5px 10px', fontSize:11 }}>
                <span style={{ fontWeight:600, color:'#475569' }}>{c.l}: </span>
                {c.d ? <span style={{ fontWeight:700, color: daysColor(days(c.d)) }}>{c.d} ({days(c.d)}d)</span>
                     : <span style={{ fontWeight:700, color: v.service<15?'#dc2626':'#16a34a' }}>In {v.service}d</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Driver */}
        {v.driver && v.driver !== '—' && (
          <div style={{ background:'#f8fafc', borderRadius:10, padding:'12px 14px', marginBottom:16 }}>
            <div style={{ fontWeight:700, fontSize:13, marginBottom:8 }}>👤 Assigned Driver</div>
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              <div style={{ width:38,height:38,borderRadius:'50%',background:'linear-gradient(135deg,#1d4ed8,#7c3aed)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:14,color:'white',flexShrink:0 }}>
                {v.driver.split(' ').map(w=>w[0]).join('').slice(0,2)}
              </div>
              <div>
                <div style={{ fontWeight:700, fontSize:13 }}>{v.driver}</div>
                <div style={{ fontSize:11, color:'#64748b' }}>Last fill-up: {new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short'})}</div>
              </div>
            </div>
          </div>
        )}

        <div style={{ display:'flex', gap:8 }}>
          <button className="btn btn-primary" style={{ flex:1 }}>🔧 Schedule Service</button>
          <button className="btn btn-secondary" style={{ flex:1 }}>📍 Track Live</button>
        </div>
      </div>
    </div>
  );
};

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);

  // Initial fetch
  useEffect(() => {
    getVehicles()
      .then(vs => { setVehicles(vs); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // Real-time telemetry via WebSocket
  useWebSocket({
    snapshot: (d) => { if (d.vehicles) setVehicles(d.vehicles); },
    telemetry: (d) => {
      if (!d.vehicles) return;
      setVehicles(d.vehicles);
      // Update drawer if open
      setSelected(sel => sel ? d.vehicles.find(v => v.id === sel.id) || sel : null);
    },
    vehicle_added: (v) => setVehicles(prev => [...prev, v]),
    vehicle_updated: (v) => setVehicles(prev => prev.map(x => x.id === v.id ? v : x)),
  });

  const filtered = vehicles.filter(v => {
    if (filter !== 'all' && v.status !== filter) return false;
    const q = search.toLowerCase();
    return !q || v.plate.toLowerCase().includes(q) || v.driver?.toLowerCase().includes(q) ||
           v.model?.toLowerCase().includes(q) || v.location?.toLowerCase().includes(q);
  });

  const counts = { all: vehicles.length, running: vehicles.filter(v=>v.status==='running').length, idle: vehicles.filter(v=>v.status==='idle').length, offline: vehicles.filter(v=>v.status==='offline').length };

  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:200, gap:12 }}>
      <div style={{ width:28, height:28, border:'3px solid #e2e8f0', borderTopColor:'#1d4ed8', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
      <span style={{ color:'#64748b', fontSize:13 }}>Loading fleet from backend…</span>
    </div>
  );

  return (
    <div className="fade-enter">
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:16 }}>
        <div>
          <h1 style={{ fontSize:20, fontWeight:700 }}>Fleet Vehicles</h1>
          <p style={{ fontSize:13, color:'#64748b', marginTop:2 }}>Manage and monitor all vehicles — live data from backend</p>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          <button className="btn btn-secondary"><Download size={14} /> Export</button>
          <button className="btn btn-primary"><Plus size={14} /> Add Vehicle</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid" style={{ gridTemplateColumns:'repeat(4,1fr)', marginBottom:16 }}>
        <div className="kpi-card blue"><div className="kpi-label">Total Fleet</div><div className="kpi-value">{counts.all} <span style={{fontSize:13,color:'#94a3b8'}}>vehicles</span></div></div>
        <div className="kpi-card green"><div className="kpi-label">Running Now</div><div className="kpi-value" style={{color:'#16a34a'}}>{counts.running}</div><div className="kpi-trend"><div className="sync-pulse"/><span style={{fontSize:12,color:'#22c55e',marginLeft:4}}>Live</span></div></div>
        <div className="kpi-card amber"><div className="kpi-label">Idle / Stopped</div><div className="kpi-value">{counts.idle}</div></div>
        <div className="kpi-card red"><div className="kpi-label">Offline / Issues</div><div className="kpi-value" style={{color:counts.offline>0?'#dc2626':'#16a34a'}}>{counts.offline}</div><div className="kpi-trend"><span className={counts.offline>0?'text-danger':'text-success'}>{counts.offline>0?'Needs attention':'All connected'}</span></div></div>
      </div>

      {/* Filter */}
      <div className="filter-bar">
        <div className="search-input">
          <Filter size={13} style={{color:'#94a3b8',flexShrink:0}} />
          <input placeholder="Search plate, driver, model, location…" value={search} onChange={e=>setSearch(e.target.value)} />
          {search && <X size={13} style={{cursor:'pointer',color:'#94a3b8',flexShrink:0}} onClick={()=>setSearch('')} />}
        </div>
        {Object.entries({all:'All',running:'Running',idle:'Idle',offline:'Offline'}).map(([k,l])=>(
          <button key={k} className={`btn btn-sm ${filter===k?'btn-primary':'btn-secondary'}`} onClick={()=>setFilter(k)}>{l} ({counts[k]})</button>
        ))}
      </div>

      {/* Table */}
      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr>
              <th>Reg. Plate / Model</th><th>Status / Location</th><th>Speed</th>
              <th>Fuel</th><th>Mileage</th><th>Idle</th><th>FASTag</th><th>Health</th>
            </tr></thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id} onClick={()=>setSelected(v)} style={{cursor:'pointer'}}>
                  <td>
                    <div className="mono" style={{fontWeight:700,color:'#1d4ed8',fontSize:13}}>{v.plate}</div>
                    <div style={{fontSize:11,color:'#64748b'}}>{v.make} {v.model} · {v.year}</div>
                  </td>
                  <td>
                    <div style={{display:'flex',alignItems:'center',gap:6}}>
                      <div className={`status-dot ${v.status}`} />
                      <span style={{fontWeight:600,fontSize:12,color:STATUS_COLOR[v.status]||'#94a3b8'}}>{v.status.charAt(0).toUpperCase()+v.status.slice(1)}</span>
                    </div>
                    <div style={{fontSize:11,color:'#94a3b8',marginTop:2}}>{v.location}</div>
                  </td>
                  <td><span className="mono" style={{fontWeight:700,color:v.speed>80?'#dc2626':'#0f172a'}}>{v.speed}</span><span style={{fontSize:10,color:'#94a3b8'}}> km/h</span></td>
                  <td style={{minWidth:90}}>
                    <div style={{display:'flex',alignItems:'center',gap:6}}>
                      <div className="progress-bar" style={{flex:1}}><div className="progress-bar-fill" style={{width:v.fuel+'%',background:v.fuel<20?'#ef4444':v.fuel<40?'#f59e0b':'#22c55e',transition:'width 2s'}}/></div>
                      <span className="mono" style={{fontSize:11,width:28}}>{Math.round(v.fuel)}%</span>
                    </div>
                  </td>
                  <td><span className="mono" style={{color:v.mileage<4.5?'#dc2626':'#16a34a',fontWeight:700}}>{v.mileage?.toFixed(1)}</span><span style={{fontSize:10,color:'#94a3b8'}}> km/L</span></td>
                  <td><span style={{fontWeight:700,color:v.idlePct>20?'#dc2626':'#0f172a'}}>{v.idlePct}%</span></td>
                  <td><span className="mono" style={{fontWeight:600,fontSize:12,color:v.fastagBal<500?'#dc2626':'#0f172a'}}>₹{v.fastagBal?.toLocaleString('en-IN')}</span></td>
                  <td>
                    <div style={{display:'flex',alignItems:'center',gap:6,minWidth:70}}>
                      <div className="progress-bar" style={{flex:1}}><div className="progress-bar-fill" style={{width:v.health+'%',background:v.health>=75?'#22c55e':v.health>=50?'#f59e0b':'#ef4444',transition:'width 2s'}}/></div>
                      <span className="mono" style={{fontSize:11,width:24}}>{v.health}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selected && <VehicleDrawer vehicle={selected} onClose={()=>setSelected(null)} />}
    </div>
  );
};

export default Vehicles;
