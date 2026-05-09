import React, { useState, useEffect } from 'react';
import { Plus, X, Flag } from 'lucide-react';
import { getFuelLogs, getDieselRates, createFuelLog } from '../api/client';
import { useWebSocket } from '../hooks/useWebSocket';

const INR = n => '₹' + Number(n).toLocaleString('en-IN');

const AddFuelModal = ({ vehicles, onClose, onCreate }) => {
  const [form, setForm] = useState({ vehicleId:'', plate:'', driver:'', location:'', litres:'', pricePerL:'', odo:'', notes:'' });
  const [loading, setLoading] = useState(false);
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const total = form.litres && form.pricePerL ? (parseFloat(form.litres)*parseFloat(form.pricePerL)).toFixed(2) : 0;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onCreate({ ...form, litres:+form.litres, pricePerL:+form.pricePerL, total:+total, odo:+form.odo });
      onClose();
    } catch(_) { setLoading(false); }
  };

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(15,23,42,0.5)',zIndex:500,display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
      <div style={{background:'white',borderRadius:14,padding:24,width:'min(480px,100%)',maxHeight:'90vh',overflowY:'auto',boxShadow:'0 24px 64px rgba(0,0,0,0.2)'}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:20}}>
          <h3 style={{fontSize:17,fontWeight:700}}>⛽ Log Fuel Fill-Up</h3>
          <button className="btn-icon btn" onClick={onClose}><X size={16}/></button>
        </div>
        <form onSubmit={submit}>
          <div className="field"><label>Vehicle</label>
            <select style={{width:'100%',padding:'9px 12px',border:'1px solid #e2e8f0',borderRadius:6,fontFamily:'inherit',fontSize:13}} value={form.vehicleId} onChange={e=>{const v=vehicles.find(x=>x.id===e.target.value);set('vehicleId',e.target.value);if(v){set('plate',v.plate);set('driver',v.driver||'');}}}>
              <option value="">Select vehicle…</option>
              {vehicles.map(v=><option key={v.id} value={v.id}>{v.plate} — {v.make} {v.model}</option>)}
            </select>
          </div>
          <div className="field-row">
            <div className="field"><label>Litres Filled</label><input type="number" placeholder="0" min="1" max="500" value={form.litres} onChange={e=>set('litres',e.target.value)} required /></div>
            <div className="field"><label>Price / Litre (₹)</label><input type="number" step="0.01" placeholder="92.00" value={form.pricePerL} onChange={e=>set('pricePerL',e.target.value)} required /></div>
          </div>
          {total>0&&<div style={{background:'#f0fdf4',border:'1px solid #bbf7d0',borderRadius:8,padding:'10px 14px',marginBottom:14}}><span style={{fontWeight:700,color:'#16a34a',fontSize:14}}>Total: {INR(total)}</span></div>}
          <div className="field"><label>Fill-Up Location</label><input placeholder="Pump name, City / NH" value={form.location} onChange={e=>set('location',e.target.value)} /></div>
          <div className="field"><label>Odometer Reading (km)</label><input type="number" placeholder="Current odometer" value={form.odo} onChange={e=>set('odo',e.target.value)} /></div>
          <div className="field"><label>Notes (optional)</label><textarea placeholder="Any observations…" rows={2} value={form.notes} onChange={e=>set('notes',e.target.value)} style={{width:'100%',padding:'9px 12px',border:'1px solid #e2e8f0',borderRadius:6,fontFamily:'inherit',fontSize:13}} /></div>
          <div style={{display:'flex',gap:10}}>
            <button type="button" className="btn btn-secondary" style={{flex:1}} onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{flex:1}} disabled={loading}>{loading?'Saving…':'💾 Log Fill-Up'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const FuelManagement = () => {
  const [logs, setLogs] = useState([]);
  const [rates, setRates] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterSuspect, setFilterSuspect] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    Promise.all([
      getFuelLogs(),
      getDieselRates(),
      fetch('http://localhost:3001/api/vehicles').then(r=>r.json()),
    ]).then(([ls,rs,vs]) => {
      setLogs(ls); setRates(rs); setVehicles(vs); setLoading(false);
    }).catch(()=>setLoading(false));
  }, []);

  useWebSocket({
    fuel_logged: (l) => setLogs(prev=>[l,...prev]),
    diesel_rates: (r) => setRates(r),
  });

  const handleCreate = async (form) => {
    const log = await createFuelLog(form);
    setLogs(prev=>[log,...prev]);
  };

  const totalSpend = logs.reduce((s,l)=>s+l.total,0);
  const totalLitres = logs.reduce((s,l)=>s+l.litres,0);
  const suspectCount = logs.filter(l=>l.flag==='suspect').length;
  const suspectLoss = logs.filter(l=>l.flag==='suspect').reduce((s,l)=>s+Math.round(l.litres*0.15*92),0);

  const filtered = filterSuspect ? logs.filter(l=>l.flag==='suspect') : logs;

  if (loading) return (<div style={{display:'flex',alignItems:'center',justifyContent:'center',height:200,gap:12}}><div style={{width:28,height:28,border:'3px solid #e2e8f0',borderTopColor:'#1d4ed8',borderRadius:'50%',animation:'spin 0.8s linear infinite'}}/><span style={{color:'#64748b',fontSize:13}}>Loading fuel data from backend…</span></div>);

  return (
    <div className="fade-enter">
      {/* Diesel Rate Banner */}
      <div style={{background:'linear-gradient(90deg,#0f172a,#1e293b)',borderRadius:12,padding:'12px 16px',marginBottom:16,display:'flex',alignItems:'center',gap:16,flexWrap:'wrap'}}>
        <div style={{color:'#f8fafc',fontSize:12,fontWeight:700,flexShrink:0}}>⛽ LIVE DIESEL RATES</div>
        {rates.map(r=>(
          <div key={r.city} style={{display:'flex',gap:8,alignItems:'center'}}>
            <span style={{color:'#94a3b8',fontSize:12}}>{r.city}</span>
            <span style={{fontFamily:'JetBrains Mono,monospace',fontWeight:700,fontSize:13,color:'white'}}>₹{r.rate.toFixed(2)}</span>
            <span style={{fontSize:11,color:r.change>=0?'#f87171':'#4ade80'}}>{r.change>=0?'+':''}{r.change.toFixed(2)}</span>
          </div>
        ))}
        <span style={{marginLeft:'auto',fontSize:10,color:'#475569'}}>Updates every 60s</span>
      </div>

      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16}}>
        <div><h1 style={{fontSize:20,fontWeight:700}}>Fuel Management</h1><p style={{fontSize:13,color:'#64748b',marginTop:2}}>Anomaly detection · Pilferage alerts · Real fill-up logs</p></div>
        <button className="btn btn-primary" onClick={()=>setShowModal(true)}><Plus size={14}/>Log Fill-Up</button>
      </div>

      {/* KPIs */}
      <div className="kpi-grid" style={{gridTemplateColumns:'repeat(4,1fr)',marginBottom:16}}>
        <div className="kpi-card blue"><div className="kpi-label">Total Spend (Logged)</div><div className="kpi-value">{INR(totalSpend)}</div></div>
        <div className="kpi-card blue"><div className="kpi-label">Total Litres</div><div className="kpi-value" style={{fontFamily:'JetBrains Mono,monospace'}}>{totalLitres.toLocaleString('en-IN')}L</div></div>
        <div className="kpi-card red"><div className="kpi-label">Suspect Fill-Ups</div><div className="kpi-value" style={{color:suspectCount>0?'#dc2626':'#16a34a'}}>{suspectCount}</div><div className="kpi-trend"><span style={{color:'#dc2626',fontSize:12}}>Est. loss {INR(suspectLoss)}</span></div></div>
        <div className="kpi-card green"><div className="kpi-label">Avg. Price / Litre</div><div className="kpi-value" style={{fontFamily:'JetBrains Mono,monospace'}}>{totalLitres?INR(totalSpend/totalLitres):'—'}</div></div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        <button className={`btn btn-sm ${!filterSuspect?'btn-primary':'btn-secondary'}`} onClick={()=>setFilterSuspect(false)}>All Logs ({logs.length})</button>
        <button className={`btn btn-sm ${filterSuspect?'btn-danger':'btn-secondary'}`} onClick={()=>setFilterSuspect(true)}><Flag size={12}/>Suspect Only ({suspectCount})</button>
      </div>

      {/* Logs Table */}
      <div className="card">
        <div className="table-wrap">
          <table className="data-table">
            <thead><tr><th>Date/Time</th><th>Vehicle</th><th>Driver</th><th>Litres</th><th>Rate</th><th>Total</th><th>Location</th><th>Odometer</th><th>Status</th></tr></thead>
            <tbody>
              {filtered.map(l=>(
                <tr key={l.id} style={{background:l.flag==='suspect'?'#fef2f250':''}}>
                  <td><div className="mono" style={{fontSize:12}}>{l.date}</div><div style={{fontSize:10,color:'#94a3b8'}}>{l.time}</div></td>
                  <td><span className="mono" style={{fontWeight:700,color:'#1d4ed8',fontSize:12}}>{l.plate}</span></td>
                  <td style={{fontSize:12}}>{l.driver}</td>
                  <td><span className="mono" style={{fontWeight:700}}>{l.litres}L</span></td>
                  <td><span className="mono">₹{l.pricePerL?.toFixed(2)}</span></td>
                  <td><span className="mono" style={{fontWeight:700}}>₹{l.total?.toLocaleString('en-IN')}</span></td>
                  <td style={{fontSize:11,color:'#64748b',maxWidth:140}}>{l.location}</td>
                  <td><span className="mono" style={{fontSize:11}}>{l.odo?.toLocaleString('en-IN')} km</span></td>
                  <td>{l.flag==='suspect'?<span className="badge danger"><Flag size={10}/>Suspect</span>:<span className="badge success">✓ OK</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && <AddFuelModal vehicles={vehicles} onClose={()=>setShowModal(false)} onCreate={handleCreate} />}
    </div>
  );
};

export default FuelManagement;
