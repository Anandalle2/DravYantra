import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { getAlerts, ackAlert, deleteAlert } from '../api/client';
import { useWebSocket } from '../hooks/useWebSocket';

const SEV = { critical:'#dc2626', high:'#d97706', medium:'#2563eb', low:'#16a34a' };
const SEV_BG = { critical:'#fef2f2', high:'#fffbeb', medium:'#eff6ff', low:'#f0fdf4' };
const SEV_BORDER = { critical:'#fecaca', high:'#fde68a', medium:'#bfdbfe', low:'#bbf7d0' };

const ALERT_ICONS = { fuel_drop:'💧', eway_bill:'📋', overspeed:'🚨', fastag_low:'💳', idle:'💤', puc_expiry:'📄', harsh_brake:'⚡', default:'🔔' };

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sev, setSev] = useState('all');
  const [acked, setAcked] = useState(false);

  useEffect(() => {
    getAlerts()
      .then(a => { setAlerts(a); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useWebSocket({
    snapshot: (d) => { if (d.alerts) setAlerts(prev => { const ids=new Set(prev.map(a=>a.id)); const newOnes=d.alerts.filter(a=>!ids.has(a.id)); return [...newOnes,...prev]; }); },
    new_alert: (a) => setAlerts(prev => [a, ...prev]),
    alert_acked: (a) => setAlerts(prev => prev.map(x => x.id===a.id ? a : x)),
  });

  const doAck = async (id, e) => {
    e.stopPropagation();
    try { await ackAlert(id); setAlerts(prev => prev.map(a => a.id===id ? {...a,acked:true} : a)); } catch(_) {}
  };
  const doDelete = async (id, e) => {
    e.stopPropagation();
    try { await deleteAlert(id); setAlerts(prev => prev.filter(a => a.id!==id)); } catch(_) {}
  };

  const filtered = alerts.filter(a => {
    if (!acked && a.acked) return false;
    if (acked && !a.acked) return false;
    return sev === 'all' || a.severity === sev;
  });

  const counts = { all: alerts.length, critical: alerts.filter(a=>a.severity==='critical'&&!a.acked).length, high: alerts.filter(a=>a.severity==='high'&&!a.acked).length, medium: alerts.filter(a=>a.severity==='medium'&&!a.acked).length, low: alerts.filter(a=>a.severity==='low'&&!a.acked).length };

  if (loading) return (<div style={{display:'flex',alignItems:'center',justifyContent:'center',height:200,gap:12}}><div style={{width:28,height:28,border:'3px solid #e2e8f0',borderTopColor:'#1d4ed8',borderRadius:'50%',animation:'spin 0.8s linear infinite'}}/><span style={{color:'#64748b',fontSize:13}}>Loading alerts from backend…</span></div>);

  return (
    <div className="fade-enter">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16}}>
        <div><h1 style={{fontSize:20,fontWeight:700}}>Alerts</h1><p style={{fontSize:13,color:'#64748b',marginTop:2}}>Live alerts from WebSocket — new events arrive automatically</p></div>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <div style={{fontSize:12,color:'#22c55e',display:'flex',alignItems:'center',gap:5,fontWeight:600,background:'#f0fdf4',padding:'5px 10px',borderRadius:8,border:'1px solid #bbf7d0'}}><div className="sync-pulse" />Live Feed</div>
          <button className="btn btn-secondary" onClick={()=>alerts.filter(a=>!a.acked).forEach(a=>doAck(a.id,{stopPropagation:()=>{}}))}>Ack All</button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="kpi-grid" style={{gridTemplateColumns:'repeat(4,1fr)',marginBottom:16}}>
        {[['Critical',counts.critical,'red'],['High',counts.high,'amber'],['Medium',counts.medium,'blue'],['Low/Info',counts.low,'green']].map(([l,c,col])=>(
          <div key={l} className={`kpi-card ${col}`} style={{cursor:'pointer'}} onClick={()=>{setSev(l.toLowerCase().replace('/info',''));setAcked(false);}}>
            <div className="kpi-label">{l} Priority</div>
            <div className="kpi-value" style={{color:col==='red'?'#dc2626':col==='amber'?'#d97706':col==='blue'?'#2563eb':'#16a34a'}}>{c}</div>
            <div className="kpi-trend"><span style={{fontSize:12,color:'#94a3b8'}}>unacknowledged</span></div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="filter-bar">
        {Object.entries({all:'All',critical:'Critical',high:'High',medium:'Medium',low:'Low'}).map(([k,l])=>(
          <button key={k} className={`btn btn-sm ${sev===k?'btn-primary':'btn-secondary'}`} onClick={()=>setSev(k)}>{l}{k!=='all'&&counts[k]>0?` (${counts[k]})`:''}</button>
        ))}
        <div style={{marginLeft:'auto',display:'flex',gap:8}}>
          <button className={`btn btn-sm ${!acked?'btn-primary':'btn-secondary'}`} onClick={()=>setAcked(false)}>Active</button>
          <button className={`btn btn-sm ${acked?'btn-primary':'btn-secondary'}`} onClick={()=>setAcked(true)}>Acknowledged</button>
        </div>
      </div>

      {/* Alert List */}
      <div className="card">
        {filtered.length === 0 && (
          <div style={{padding:40,textAlign:'center',color:'#94a3b8',fontSize:14}}>{acked?'No acknowledged alerts.':'All clear — no active alerts ✅'}</div>
        )}
        {filtered.map(a => (
          <div key={a.id} style={{padding:'12px 16px',borderBottom:'1px solid #f1f5f9',display:'flex',gap:12,alignItems:'flex-start',background:a.acked?'white':SEV_BG[a.severity]||'#f8fafc',animation:'slideIn 0.25s ease'}}>
            <div style={{width:6,minHeight:48,background:SEV[a.severity]||'#94a3b8',borderRadius:3,flexShrink:0}} />
            <div style={{width:38,height:38,background:SEV_BG[a.severity]||'#f8fafc',border:`1px solid ${SEV_BORDER[a.severity]||'#e2e8f0'}`,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,fontSize:18}}>
              {ALERT_ICONS[a.type]||ALERT_ICONS.default}
            </div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}}>
                <span className="mono" style={{fontWeight:800,color:'#1d4ed8',fontSize:13}}>{a.plate}</span>
                {a.driver&&<span style={{fontSize:12,color:'#64748b'}}>· {a.driver}</span>}
                <span className="badge" style={{fontSize:10,background:SEV[a.severity]+'18',color:SEV[a.severity],border:`1px solid ${SEV[a.severity]}33`}}>{a.severity}</span>
                {a.acked&&<span className="badge success" style={{fontSize:10}}>✓ Acked</span>}
              </div>
              <div style={{fontSize:13,color:'#1e293b',marginTop:4,fontWeight:500}}>{a.msg}</div>
              <div style={{fontSize:11,color:'#94a3b8',marginTop:3}}>{new Date(a.time).toLocaleString('en-IN',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</div>
            </div>
            <div style={{display:'flex',gap:6,flexShrink:0}}>
              {!a.acked && <button className="btn btn-sm btn-success" onClick={(e)=>doAck(a.id,e)}>✓ Ack</button>}
              <button className="btn btn-sm btn-danger" onClick={(e)=>doDelete(a.id,e)}>Dismiss</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alerts;
