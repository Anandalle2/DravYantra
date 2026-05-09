// ============================================================
// DravYantra API Client — Axios base instance
// All requests go to http://localhost:3001/api
// ============================================================
import axios from 'axios';

const BASE = 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: BASE,
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token if stored
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('dy_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// ── Auth ────────────────────────────────────────────────────
export const login = (email, password) =>
  api.post('/auth/login', { email, password }).then(r => {
    if (r.data.ok) localStorage.setItem('dy_token', r.data.token);
    return r.data;
  });

export const logout = () => { localStorage.removeItem('dy_token'); };

// ── Dashboard ───────────────────────────────────────────────
export const getDashboard = () => api.get('/dashboard').then(r => r.data);

// ── Vehicles ────────────────────────────────────────────────
export const getVehicles       = ()        => api.get('/vehicles').then(r => r.data);
export const getVehicle        = (id)      => api.get(`/vehicles/${id}`).then(r => r.data);
export const createVehicle     = (body)    => api.post('/vehicles', body).then(r => r.data);
export const updateVehicle     = (id, body)=> api.patch(`/vehicles/${id}`, body).then(r => r.data);

// ── Drivers ─────────────────────────────────────────────────
export const getDrivers        = ()        => api.get('/drivers').then(r => r.data);
export const getDriver         = (id)      => api.get(`/drivers/${id}`).then(r => r.data);
export const createDriver      = (body)    => api.post('/drivers', body).then(r => r.data);
export const updateDriver      = (id, body)=> api.patch(`/drivers/${id}`, body).then(r => r.data);

// ── Trips ───────────────────────────────────────────────────
export const getTrips          = ()        => api.get('/trips').then(r => r.data);
export const getTrip           = (id)      => api.get(`/trips/${id}`).then(r => r.data);
export const createTrip        = (body)    => api.post('/trips', body).then(r => r.data);
export const updateTrip        = (id, body)=> api.patch(`/trips/${id}`, body).then(r => r.data);

// ── Fuel ────────────────────────────────────────────────────
export const getFuelLogs       = ()        => api.get('/fuel').then(r => r.data);
export const getDieselRates    = ()        => api.get('/fuel/rates').then(r => r.data);
export const createFuelLog     = (body)    => api.post('/fuel', body).then(r => r.data);
export const updateFuelLog     = (id, body)=> api.patch(`/fuel/${id}`, body).then(r => r.data);

// ── Alerts ──────────────────────────────────────────────────
export const getAlerts         = ()        => api.get('/alerts').then(r => r.data);
export const getActiveAlerts   = ()        => api.get('/alerts/active').then(r => r.data);
export const ackAlert          = (id)      => api.patch(`/alerts/${id}/ack`).then(r => r.data);
export const deleteAlert       = (id)      => api.delete(`/alerts/${id}`).then(r => r.data);

// ── Analytics ───────────────────────────────────────────────
export const getFuelAnalytics  = ()        => api.get('/analytics/fuel').then(r => r.data);
export const getDriverAnalytics= ()        => api.get('/analytics/drivers').then(r => r.data);

// ── Compliance ──────────────────────────────────────────────
export const getCompliance     = ()        => api.get('/compliance').then(r => r.data);
