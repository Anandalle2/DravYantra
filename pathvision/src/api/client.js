// ============================================================
// DravYantra API Client — Axios base instance
// Uses real backend when reachable, falls back seamlessly to
// demoData on static deployments (e.g. GitHub Pages).
// ============================================================
import axios from 'axios';
import {
  demoDashboard, demoVehicles, demoVehicle, demoCreateVehicle, demoUpdateVehicle,
  demoDrivers, demoDriver, demoCreateDriver, demoUpdateDriver,
  demoTrips, demoTrip, demoCreateTrip, demoUpdateTrip,
  demoFuelLogs, demoDieselRates, demoCreateFuelLog, demoUpdateFuelLog,
  demoAlerts, demoActiveAlerts, demoAckAlert, demoDeleteAlert,
  demoFuelAnalytics, demoDriverAnalytics, demoCompliance,
} from './demoData';

const BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: BASE,
  timeout: 2500,
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token if stored
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('dy_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

const withFallback = (req, fallback) => req().then(r => r.data).catch(() => fallback());

// ── Auth ────────────────────────────────────────────────────
export const login = (email, password) =>
  api.post('/auth/login', { email, password }).then(r => {
    if (r.data.ok) localStorage.setItem('dy_token', r.data.token);
    return r.data;
  });

export const logout = () => { localStorage.removeItem('dy_token'); };

// ── Dashboard ───────────────────────────────────────────────
export const getDashboard       = ()        => withFallback(() => api.get('/dashboard'), demoDashboard);

// ── Vehicles ────────────────────────────────────────────────
export const getVehicles        = ()        => withFallback(() => api.get('/vehicles'), demoVehicles);
export const getVehicle         = (id)      => withFallback(() => api.get(`/vehicles/${id}`), () => demoVehicle(id));
export const createVehicle      = (body)    => withFallback(() => api.post('/vehicles', body), () => demoCreateVehicle(body));
export const updateVehicle      = (id, body)=> withFallback(() => api.patch(`/vehicles/${id}`, body), () => demoUpdateVehicle(id, body));

// ── Drivers ─────────────────────────────────────────────────
export const getDrivers         = ()        => withFallback(() => api.get('/drivers'), demoDrivers);
export const getDriver          = (id)      => withFallback(() => api.get(`/drivers/${id}`), () => demoDriver(id));
export const createDriver       = (body)    => withFallback(() => api.post('/drivers', body), () => demoCreateDriver(body));
export const updateDriver       = (id, body)=> withFallback(() => api.patch(`/drivers/${id}`, body), () => demoUpdateDriver(id, body));

// ── Trips ───────────────────────────────────────────────────
export const getTrips           = ()        => withFallback(() => api.get('/trips'), demoTrips);
export const getTrip            = (id)      => withFallback(() => api.get(`/trips/${id}`), () => demoTrip(id));
export const createTrip         = (body)    => withFallback(() => api.post('/trips', body), () => demoCreateTrip(body));
export const updateTrip         = (id, body)=> withFallback(() => api.patch(`/trips/${id}`, body), () => demoUpdateTrip(id, body));

// ── Fuel ────────────────────────────────────────────────────
export const getFuelLogs        = ()        => withFallback(() => api.get('/fuel'), demoFuelLogs);
export const getDieselRates     = ()        => withFallback(() => api.get('/fuel/rates'), demoDieselRates);
export const createFuelLog      = (body)    => withFallback(() => api.post('/fuel', body), () => demoCreateFuelLog(body));
export const updateFuelLog      = (id, body)=> withFallback(() => api.patch(`/fuel/${id}`, body), () => demoUpdateFuelLog(id, body));

// ── Alerts ──────────────────────────────────────────────────
export const getAlerts          = ()        => withFallback(() => api.get('/alerts'), demoAlerts);
export const getActiveAlerts    = ()        => withFallback(() => api.get('/alerts/active'), demoActiveAlerts);
export const ackAlert           = (id)      => withFallback(() => api.patch(`/alerts/${id}/ack`), () => demoAckAlert(id));
export const deleteAlert        = (id)      => withFallback(() => api.delete(`/alerts/${id}`), () => demoDeleteAlert(id));

// ── Analytics ───────────────────────────────────────────────
export const getFuelAnalytics   = ()        => withFallback(() => api.get('/analytics/fuel'), demoFuelAnalytics);
export const getDriverAnalytics = ()        => withFallback(() => api.get('/analytics/drivers'), demoDriverAnalytics);

// ── Compliance ──────────────────────────────────────────────
export const getCompliance      = ()        => withFallback(() => api.get('/compliance'), demoCompliance);
