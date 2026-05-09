import React, { useState, useEffect, useCallback } from 'react';
import { LayoutDashboard, Map, Truck, Users, Fuel, AlertTriangle, BarChart2, FileText, Settings as SettingsIcon } from 'lucide-react';
import LoginPage from './pages/LoginPage';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import LiveTracking from './pages/LiveTracking';
import Vehicles from './pages/Vehicles';
import Drivers from './pages/Drivers';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import FuelManagement from './pages/FuelManagement';
import AlertsPage from './pages/Alerts';
import Trips from './pages/Trips';
import './index.css';

const Placeholder = ({ name }) => (
  <div className="fade-enter" style={{ padding: 24 }}>
    <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{name}</h1>
    <p style={{ color: '#64748b', fontSize: 13 }}>This module is under active development.</p>
  </div>
);

const PAGE_MAP = {
  'Dashboard':       Dashboard,
  'Live Tracking':   LiveTracking,
  'Vehicles':        Vehicles,
  'Drivers':         Drivers,
  'Trips':           Trips,
  'Fuel Management': FuelManagement,
  'Alerts':          AlertsPage,
  'Analytics':       Analytics,
  'Reports':         Reports,
  'Settings':        Settings,
};

// Bottom mobile nav tabs (most-used)
const BOTTOM_NAV = [
  { name: 'Dashboard',       icon: LayoutDashboard },
  { name: 'Live Tracking',   icon: Map },
  { name: 'Vehicles',        icon: Truck },
  { name: 'Fuel Management', icon: Fuel },
  { name: 'Alerts',          icon: AlertTriangle },
];

export default function App() {
  const [auth, setAuth] = useState(false);
  const [tab, setTab] = useState('Dashboard');
  const [toast, setToast] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false); // sidebar open on mobile

  // Close sidebar when tab changes on mobile
  const handleTabChange = useCallback((name) => {
    setTab(name);
    setMobileOpen(false);
  }, []);

  // Close sidebar on outside click / escape
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setMobileOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Close sidebar when screen resizes back to desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)');
    const handle = (e) => { if (e.matches) setMobileOpen(false); };
    mq.addEventListener('change', handle);
    return () => mq.removeEventListener('change', handle);
  }, []);

  // Global button toast (excludes submit buttons)
  useEffect(() => {
    const handler = (e) => {
      const btn = e.target.closest('button.btn');
      if (!btn || btn.type === 'submit') return;
      const txt = btn.innerText.trim();
      if (!txt || txt === '✕' || txt === 'X' || txt === 'Ack' || txt.length < 3) return;
      if (btn.closest('.notif-panel') || btn.closest('form')) return;
      setToast(`⚡ ${txt.slice(0, 60)}`);
      setTimeout(() => setToast(null), 2500);
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  if (!auth) return <LoginPage onLogin={() => setAuth(true)} />;

  const PageComponent = PAGE_MAP[tab] || (() => <Placeholder name={tab} />);

  return (
    <div className="app-root">
      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar */}
      <Sidebar
        currentTab={tab}
        setCurrentTab={handleTabChange}
        onLogout={() => setAuth(false)}
        mobileOpen={mobileOpen}
      />

      {/* Main area */}
      <div className="main-area">
        <TopBar
          currentTab={tab}
          onMenuClick={() => setMobileOpen(v => !v)}
        />
        <div className="page-content fade-enter" key={tab}>
          <PageComponent />
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav" role="navigation" aria-label="Mobile navigation">
        {BOTTOM_NAV.map(({ name, icon: Icon }) => (
          <div
            key={name}
            className={`mobile-nav-item ${tab === name ? 'active' : ''}`}
            onClick={() => handleTabChange(name)}
            role="button"
            aria-label={name}
          >
            <Icon size={20} />
            <span>{name.split(' ')[0]}</span>
          </div>
        ))}
      </nav>

      {/* Toast */}
      {toast && (
        <div className="toast">
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', flexShrink: 0 }} />
          {toast}
        </div>
      )}
    </div>
  );
}
