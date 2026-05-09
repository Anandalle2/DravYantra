import React, { useState, useEffect, useRef } from 'react';
import { Bell, Search, Calendar, ChevronRight, X, Menu } from 'lucide-react';

const NOTIFICATIONS = [
  { id: 1, type: 'danger',  icon: '⚠️', title: 'Fuel Drop Detected',    body: 'MH 14 CX 5543 – 3L drop near Pune Viman Nagar',       time: '2 min ago',  unread: true  },
  { id: 2, type: 'warning', icon: '📋', title: 'e-Way Bill Expiring',    body: 'GJ 12 EZ 9012 – Bill expires in 4 hours',             time: '15 min ago', unread: true  },
  { id: 3, type: 'danger',  icon: '🚨', title: 'Harsh Braking Event',    body: 'Gurpreet Singh – DL 1G BC 8891 near Jaipur',          time: '32 min ago', unread: true  },
  { id: 4, type: 'warning', icon: '💳', title: 'Low FASTag Balance',     body: 'MH 43 BP 2114 – Balance ₹150 (threshold ₹500)',       time: '1 hr ago',   unread: false },
  { id: 5, type: 'info',    icon: '✅', title: 'Trip Completed',          body: 'Muthu Swami – Chennai Port to Bangalore Hub',          time: '2 hr ago',   unread: false },
];

const TopBar = ({ currentTab, onMenuClick }) => {
  const [showNotif, setShowNotif] = useState(false);
  const [notifs, setNotifs] = useState(NOTIFICATIONS);
  const [now, setNow] = useState(new Date());
  const panelRef = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handle = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) setShowNotif(false);
    };
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  const unread = notifs.filter(n => n.unread).length;
  const markAllRead = () => setNotifs(notifs.map(n => ({ ...n, unread: false })));
  const dismiss = (id) => setNotifs(notifs.filter(n => n.id !== id));

  const fmtDate = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const fmtTime = (d) => d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });

  return (
    <div className="topbar">
      <div className="topbar-left">
        {/* Hamburger for mobile */}
        <button className="topbar-hamburger" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={22} />
        </button>

        <div className="page-breadcrumb">
          <span className="breadcrumb-root" style={{ display: 'none' }}>DravYantra</span>
          <ChevronRight size={14} className="breadcrumb-sep" style={{ color: '#94a3b8', display: 'none' }} />
          <span className="breadcrumb-current" style={{ fontSize: 15, fontWeight: 700 }}>{currentTab}</span>
        </div>

        <div className="topbar-search">
          <Search size={14} style={{ color: '#94a3b8', flexShrink: 0 }} />
          <input placeholder="Search vehicles, drivers, trips…" />
        </div>
      </div>

      <div className="topbar-right">
        <div className="date-badge">
          <Calendar size={13} />
          <span>{fmtDate(now)}</span>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#64748b', minWidth: 68, display: 'inline-block', textAlign: 'right' }}>
            {fmtTime(now)}
          </span>
        </div>

        <div style={{ position: 'relative' }} ref={panelRef}>
          <button
            className="topbar-icon-btn"
            onClick={() => setShowNotif(v => !v)}
            style={{ background: showNotif ? '#eff6ff' : undefined }}
            aria-label="Notifications"
          >
            <Bell size={16} />
            {unread > 0 && <span className="notif-dot" />}
          </button>

          {showNotif && (
            <div className="notif-panel">
              <div className="notif-panel-header">
                <div>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>Notifications</span>
                  {unread > 0 && <span className="badge danger" style={{ marginLeft: 8, fontSize: 10 }}>{unread} New</span>}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-sm btn-secondary" onClick={markAllRead}>Mark all read</button>
                  <button className="btn-icon btn" style={{ border: 'none', background: 'none' }} onClick={() => setShowNotif(false)}><X size={14} /></button>
                </div>
              </div>
              {notifs.length === 0 && (
                <div style={{ padding: 24, textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>You're all caught up! ✅</div>
              )}
              {notifs.map(n => (
                <div
                  className="notif-item"
                  key={n.id}
                  style={{ background: n.unread ? '#fafafa' : undefined }}
                >
                  <div className="notif-icon" style={{ background: n.type === 'danger' ? '#fef2f2' : n.type === 'warning' ? '#fffbeb' : '#eff6ff' }}>
                    <span style={{ fontSize: 16 }}>{n.icon}</span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontWeight: 600, fontSize: 13 }}>{n.title}</span>
                      {n.unread && <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#ef4444', flexShrink: 0 }} />}
                    </div>
                    <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{n.body}</div>
                    <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4 }}>{n.time}</div>
                  </div>
                  <button
                    onClick={e => { e.stopPropagation(); dismiss(n.id); }}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 4, flexShrink: 0 }}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopBar;
