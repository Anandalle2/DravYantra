import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Truck, Users, BarChart2, FileText, Settings, Map, Fuel, AlertTriangle, LogOut, Navigation } from 'lucide-react';

const NAV = [
  { section: 'OVERVIEW', items: [
    { name: 'Dashboard',       icon: LayoutDashboard, badge: null },
  ]},
  { section: 'FLEET', items: [
    { name: 'Live Tracking',   icon: Map,            badge: 'LIVE' },
    { name: 'Vehicles',        icon: Truck,          badge: null   },
    { name: 'Drivers',         icon: Users,          badge: null   },
    { name: 'Trips',           icon: Navigation,     badge: null   },
  ]},
  { section: 'FUEL & COMPLIANCE', items: [
    { name: 'Fuel Management', icon: Fuel,           badge: null   },
    { name: 'Alerts',          icon: AlertTriangle,  badge: 3      },
    { name: 'Analytics',       icon: BarChart2,      badge: null   },
    { name: 'Reports',         icon: FileText,       badge: null   },
  ]},
  { section: 'SYSTEM', items: [
    { name: 'Settings',        icon: Settings,       badge: null   },
  ]},
];

const Sidebar = ({ currentTab, setCurrentTab, onLogout, mobileOpen }) => {
  const [syncSecs, setSyncSecs] = useState(0);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const tick = setInterval(() => {
      setTime(new Date());
      setSyncSecs(p => {
        const limit = 15 + Math.floor(Math.random() * 10);
        return p >= limit ? 0 : p + 1;
      });
    }, 1000);
    return () => clearInterval(tick);
  }, []);

  const syncLabel = syncSecs === 0 ? 'Syncing…' : syncSecs < 5 ? 'Just synced' : `${syncSecs}s ago`;

  return (
    <aside className={`sidebar${mobileOpen ? ' mobile-open' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <img
          src={`${import.meta.env.BASE_URL}logo.png`}
          alt="DravYantra Logo"
          style={{
            height: 40, width: 'auto',
            objectFit: 'contain',
            display: 'block',
            borderRadius: 8,
          }}
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div className="sidebar-brand-text" style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.2px', lineHeight: 1.2 }}>DravYantra</span>
          <span style={{ fontSize: 10, color: '#64748b', marginTop: 1 }}>Fleet Intelligence</span>
        </div>
      </div>

      {/* Navigation */}
      {NAV.map(group => (
        <div className="sidebar-section" key={group.section}>
          <div className="sidebar-section-label">{group.section}</div>
          {group.items.map(({ name, icon: Icon, badge }) => (
            <div
              key={name}
              className={`nav-item ${currentTab === name ? 'active' : ''}`}
              onClick={() => setCurrentTab(name)}
              role="button"
              aria-label={name}
            >
              <Icon size={17} style={{ flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{name}</span>
              {badge !== null && typeof badge === 'number' && (
                <span className="nav-badge">{badge}</span>
              )}
              {badge === 'LIVE' && (
                <span style={{
                  fontSize: 9, fontWeight: 700, background: '#ef4444', color: 'white',
                  padding: '2px 5px', borderRadius: 4, letterSpacing: '0.5px', flexShrink: 0,
                }}>LIVE</span>
              )}
            </div>
          ))}
        </div>
      ))}

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sync-pill mb-2">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="sync-pulse" />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8' }}>Data Sync</div>
              <div style={{ fontSize: 10, color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>{syncLabel}</div>
            </div>
            <div style={{ fontSize: 10, color: '#475569', fontFamily: 'JetBrains Mono, monospace', textAlign: 'right', flexShrink: 0 }}>
              {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
            </div>
          </div>
        </div>

        <div className="user-pill" onClick={onLogout} title="Sign Out">
          <div className="user-avatar">SK</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Sanjay Kumar
            </div>
            <div style={{ fontSize: 11, color: '#64748b' }}>Fleet Manager</div>
          </div>
          <LogOut size={14} style={{ color: '#475569', flexShrink: 0 }} />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
