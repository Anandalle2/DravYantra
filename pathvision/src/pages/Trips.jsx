import React, { useState, useEffect } from 'react';
import { Plus, X, Filter } from 'lucide-react';
import { getTrips, createTrip, updateTrip } from '../api/client';
import { useWebSocket } from '../hooks/useWebSocket';

const STATUS_STYLE = {
  in_progress: { bg:'#eff6ff', color:'#2563eb', border:'#bfdbfe', label:'In Progress' },
  completed:   { bg:'#f0fdf4', color:'#16a34a', border:'#bbf7d0', label:'Completed'   },
  delayed:     { bg:'#fef2f2', color:'#dc2626', border:'#fecaca', label:'Delayed'      },
  scheduled:   { bg:'#f5f3ff', color:'#7c3aed', border:'#ddd6fe', label:'Scheduled'   },
};

const NewTripModal = ({ vehicles, drivers, onClose, onCreate }) => {
  const [form, setForm] = useState({ plate:'', vehicleId:'', driverId:'', driver:'', from:'', to:'', load:'', waybill:'', client:'', startTime:'' });
  const [loading, setLoading] = useState(false);

  const set = (k,v) => setForm(f=>({...f,[k]:v}));

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try { await onCreate(form); onClose(); } catch(_) { setLoading(false); }
  };

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(15,23,42,0.5)',zIndex:500,display:'flex',alignItems:'center',justifyContent:'center',padding:24}}>
      <div style={{background:'white',borderRadius:14,padding:24,width:'min(540px,100%)',maxHeight:'90vh',overflowY:'auto',boxShadow:'0 24px 64px rgba(0,0,0,0.2)'}}>
        <div style={{display:'flex',justifyContent:'space-between',marginBottom:20}}>
          <h3 style={{fontSize:17,fontWeight:700}}>Create New Trip</h3>
          <button className="btn-icon btn" onClick={onClose}><X size={16}/></button>
        </div>
        <form onSubmit={submit}>
          <div className="field-row">
            <div className="field"><label>Vehicle Plate</label>
              <select className="field" value={form.vehicleId} onChange={e=>{const v=vehicles.find(x=>x.id===e.target.value); set('vehicleId',e.target.value); if(v){set('plate',v.plate); set('driver',v.driver||''); set('driverId',v.driverId||'');}}}>
                <option value="">Select vehicle…</option>
                {vehicles.map(v=><option key={v.id} value={v.id}>{v.plate} — {v.make} {v.model}</option>)}
              </select>
            </div>
            <div className="field"><label>Driver</label>
              <select className="field" value={form.driverId} onChange={e=>{const d=drivers.find(x=>x.id===e.target.value); set('driverId',e.target.value); if(d)set('driver',d.name);}}>
                <option value="">Select driver…</option>
                {drivers.filter(d=>d.status!=='leave').map(d=><option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
          </div>
          <div className="field-row">
            <div className="field"><label>Origin</label><input placeholder="From location" value={form.from} onChange={e=>set('from',e.target.value)} required /></div>
            <div className="field"><label>Destination</label><input placeholder="To location" value={form.to} onChange={e=>set('to',e.target.value)} required /></div>
          </div>
          <div className="field-row">
            <div className="field"><label>Load / Cargo</label><input placeholder="Cargo description + weight" value={form.load} onChange={e=>set('load',e.target.value)} /></div>
            <div className="field"><label>Client Name</label><input placeholder="Client / Consignee" value={form.client} onChange={e=>set('client',e.target.value)} /></div>
          </div>
          <div className="field-row">
            <div className="field"><label>e-Way Bill No.</label><input placeholder="EWB-XXXXXXXXXX" value={form.waybill} onChange={e=>set('waybill',e.target.value)} /></div>
            <div className="field"><label>Planned Start</label><input type="datetime-local" value={form.startTime} onChange={e=>set('startTime',e.target.value)} /></div>
          </div>
          <div style={{display:'flex',gap:10,marginTop:8}}>
            <button type="button" className="btn btn-secondary" style={{flex:1}} onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" style={{flex:1}} disabled={loading}>{loading?'Creating…':'🚛 Create Trip'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const Trips = () => {
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    Promise.all([
      getTrips(),
      fetch('http://localhost:3001/api/vehicles').then(r=>r.json()),
      fetch('http://localhost:3001/api/drivers').then(r=>r.json()),
    ]).then(([ts,vs,ds]) => {
      setTrips(ts); setVehicles(vs); setDrivers(ds); setLoading(false);
    }).catch(()=>setLoading(false));
  }, []);

  useWebSocket({
    telemetry: (d) => { if (d.trips) setTrips(d.trips); },
    trip_created: (t) => setTrips(prev=>[t,...prev]),
    trip_updated: (t) => setTrips(prev=>prev.map(x=>x.id===t.id?t:x)),
  });

  const handleCreate = async (form) => {
    const t = await createTrip(form);
    setTrips(prev=>[t,...prev]);
  };

  const handleComplete = async (id, e) => {
    e.stopPropagation();
    const updated = await updateTrip(id, { status:'completed', progress:100, endTime: new Date().toISOString().slice(0,16).replace('T',' ') });
    setTrips(prev=>prev.map(t=>t.id===id?updated:t));
  };

  const filtered = trips.filter(t => filter==='all' || t.status===filter);
  const counts = { all:trips.length, in_progress:trips.filter(t=>t.status==='in_progress').length, delayed:trips.filter(t=>t.status==='delayed').length, scheduled:trips.filter(t=>t.status==='scheduled').length, completed:trips.filter(t=>t.status==='completed').length };

  if (loading) return (<div style={{display:'flex',alignItems:'center',justifyContent:'center',height:200,gap:12}}><div style={{width:28,height:28,border:'3px solid #e2e8f0',borderTopColor:'#1d4ed8',borderRadius:'50%',animation:'spin 0.8s linear infinite'}}/><span style={{color:'#64748b',fontSize:13}}>Loading trips from backend…</span></div>);

  return (
    <div className="fade-enter">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16}}>
        <div><h1 style={{fontSize:20,fontWeight:700}}>Trip Management</h1><p style={{fontSize:13,color:'#64748b',marginTop:2}}>Live progress updates via WebSocket · e-Way Bill tracking</p></div>
        <button className="btn btn-primary" onClick={()=>setShowModal(true)}><Plus size={14}/>New Trip</button>
      </div>

      {/* KPI Row */}
      <div className="kpi-grid" style={{gridTemplateColumns:'repeat(4,1fr)',marginBottom:16}}>
        <div className="kpi-card blue"><div className="kpi-label">In Progress</div><div className="kpi-value" style={{color:'#2563eb'}}>{counts.in_progress}</div><div className="kpi-trend"><div className="sync-pulse"/><span style={{fontSize:12,color:'#22c55e',marginLeft:4}}>Live progress</span></div></div>
        <div className="kpi-card red"><div className="kpi-label">Delayed</div><div className="kpi-value" style={{color:counts.delayed>0?'#dc2626':'#16a34a'}}>{counts.delayed}</div></div>
        <div className="kpi-card purple"><div className="kpi-label">Scheduled</div><div className="kpi-value" style={{color:'#7c3aed'}}>{counts.scheduled}</div></div>
        <div className="kpi-card green"><div className="kpi-label">Completed (Today)</div><div className="kpi-value" style={{color:'#16a34a'}}>{counts.completed}</div></div>
      </div>

      {/* Filters */}
      <div className="filter-bar">
        {Object.entries({all:'All',in_progress:'In Progress',delayed:'Delayed',scheduled:'Scheduled',completed:'Completed'}).map(([k,l])=>(
          <button key={k} className={`btn btn-sm ${filter===k?'btn-primary':'btn-secondary'}`} onClick={()=>setFilter(k)}>{l} ({counts[k]||0})</button>
        ))}
      </div>

      {/* Trip Cards */}
      <div style={{display:'flex',flexDirection:'column',gap:10}}>
        {filtered.map(t=>{
          const ss=STATUS_STYLE[t.status]||STATUS_STYLE.scheduled;
          return (
            <div key={t.id} className="card" style={{padding:16}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',gap:12,flexWrap:'wrap'}}>
                <div style={{flex:1,minWidth:200}}>
                  <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',marginBottom:4}}>
                    <span className="mono" style={{fontWeight:800,color:'#1d4ed8',fontSize:13}}>{t.plate}</span>
                    <span style={{fontSize:12,color:'#64748b'}}>· {t.driver}</span>
                    <span className="badge" style={{fontSize:10,background:ss.bg,color:ss.color,border:`1px solid ${ss.border}`}}>{ss.label}</span>
                    {t.delay>0&&<span className="badge danger" style={{fontSize:10}}>+{t.delay}m delay</span>}
                  </div>
                  <div style={{fontSize:13,fontWeight:600,color:'#0f172a'}}>
                    📍 {t.from} → {t.to}
                  </div>
                  <div style={{fontSize:11,color:'#64748b',marginTop:3}}>
                    {t.load} · {t.dist}km · {t.client} · {t.waybill&&t.waybill!=='Pending'?<span style={{color:'#7c3aed',fontFamily:'JetBrains Mono,monospace'}}>{t.waybill}</span>:<span style={{color:'#94a3b8'}}>No e-Way Bill</span>}
                  </div>
                </div>
                <div style={{textAlign:'right',flexShrink:0}}>
                  <div style={{fontSize:12,color:'#64748b',marginBottom:6}}>{t.id}</div>
                  {t.status==='in_progress'&&<button className="btn btn-sm btn-success" onClick={(e)=>handleComplete(t.id,e)}>Mark Complete</button>}
                </div>
              </div>
              {(t.status==='in_progress'||t.status==='delayed')&&(
                <div style={{marginTop:12}}>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:4}}>
                    <span style={{fontSize:11,color:'#64748b'}}>Trip Progress</span>
                    <span style={{fontSize:11,fontFamily:'JetBrains Mono,monospace',fontWeight:700}}>{t.progress?.toFixed(1)}%</span>
                  </div>
                  <div className="progress-bar" style={{height:8}}>
                    <div className="progress-bar-fill" style={{width:t.progress+'%',background:t.status==='delayed'?'#ef4444':'#1d4ed8',transition:'width 2s'}}/>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showModal && <NewTripModal vehicles={vehicles} drivers={drivers} onClose={()=>setShowModal(false)} onCreate={handleCreate} />}
    </div>
  );
};

export default Trips;
