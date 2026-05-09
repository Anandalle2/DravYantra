// =====================================================================
// DravYantra Fleet Intelligence — Main Express + WebSocket Server
// Port: 3001
// =====================================================================

const express    = require('express');
const cors       = require('cors');
const http       = require('http');
const { WebSocketServer } = require('ws');
const { v4: uuidv4 } = require('uuid');

// ---------- In-memory store (clone seed data so it's mutable) ----------
const seed = require('./data/seed');
let vehicles   = seed.VEHICLES.map(v => ({ ...v }));
let drivers    = seed.DRIVERS.map(d => ({ ...d }));
let trips      = seed.TRIPS.map(t => ({ ...t }));
let fuelLogs   = [...seed.FUEL_LOGS];
let alerts     = [...seed.ALERTS];
let dieselRates= [...seed.DIESEL_RATES];

// ---------- Express setup ----------
const app    = express();
const server = http.createServer(app);
const wss    = new WebSocketServer({ server });

app.use(cors({ origin: '*' }));
app.use(express.json());

// ---------- Helper: broadcast to all WS clients ----------
function broadcast(data) {
  const msg = JSON.stringify(data);
  wss.clients.forEach(c => { if (c.readyState === 1) c.send(msg); });
}

// =====================================================================
// REST API ROUTES
// =====================================================================

// ── HEALTH ────────────────────────────────────────────────────────────
app.get('/api/health', (_, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

// ── DASHBOARD KPIs ────────────────────────────────────────────────────
app.get('/api/dashboard', (_, res) => {
  const running  = vehicles.filter(v => v.status === 'running').length;
  const avgMil   = +(vehicles.reduce((s, v) => s + v.mileage, 0) / vehicles.length).toFixed(2);
  const avgIdle  = +(vehicles.reduce((s, v) => s + v.idlePct, 0) / vehicles.length).toFixed(1);
  const avgHealth= Math.round(vehicles.reduce((s, v) => s + v.health, 0) / vehicles.length);
  const fuelSpend= fuelLogs.reduce((s, f) => s + f.total, 0);
  const pilferage= fuelLogs.filter(f => f.flag === 'suspect').reduce((s, f) => s + Math.round(f.litres * 0.15 * 92), 0);
  const activeAlerts = alerts.filter(a => !a.acked).length;
  const activeDrivers= drivers.filter(d => d.status === 'on_duty').length;
  const avgScore = Math.round(drivers.reduce((s, d) => s + d.score, 0) / drivers.length);
  const totalTrips = trips.length;
  const completedTrips = trips.filter(t => t.status === 'completed').length;

  res.json({
    fleet: { total: vehicles.length, running, idle: vehicles.filter(v=>v.status==='idle').length, offline: vehicles.filter(v=>v.status==='offline').length },
    kpis: { fuelSpend, pilferage, avgMileage: avgMil, avgIdle, avgHealth, activeAlerts, savings: Math.round(pilferage * 0.6) },
    drivers: { total: drivers.length, active: activeDrivers, onLeave: drivers.filter(d=>d.onLeave).length, avgScore },
    trips: { total: totalTrips, completed: completedTrips, active: trips.filter(t=>t.status==='in_progress').length, delayed: trips.filter(t=>t.status==='delayed').length },
    diesel: dieselRates,
    ts: new Date().toISOString(),
  });
});

// ── VEHICLES ──────────────────────────────────────────────────────────
app.get('/api/vehicles', (_, res) => res.json(vehicles));
app.get('/api/vehicles/:id', (req, res) => {
  const v = vehicles.find(v => v.id === req.params.id);
  if (!v) return res.status(404).json({ error: 'Not found' });
  res.json(v);
});
app.post('/api/vehicles', (req, res) => {
  const v = { id: 'VH-' + Date.now(), ...req.body, status: 'offline', speed: 0, fuel: 100, mileage: 5.0, idlePct: 0, health: 90, fastagBal: 1000, odometer: 0 };
  vehicles.push(v);
  broadcast({ event: 'vehicle_added', data: v });
  res.status(201).json(v);
});
app.patch('/api/vehicles/:id', (req, res) => {
  const i = vehicles.findIndex(v => v.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  vehicles[i] = { ...vehicles[i], ...req.body };
  broadcast({ event: 'vehicle_updated', data: vehicles[i] });
  res.json(vehicles[i]);
});

// ── DRIVERS ──────────────────────────────────────────────────────────
app.get('/api/drivers', (_, res) => res.json(drivers));
app.get('/api/drivers/:id', (req, res) => {
  const d = drivers.find(d => d.id === req.params.id);
  if (!d) return res.status(404).json({ error: 'Not found' });
  res.json(d);
});
app.post('/api/drivers', (req, res) => {
  const d = { id: 'DRV-' + Date.now(), ...req.body, status: 'off_duty', score: 75, trips: 0, harsh: 0, overSpeed: 0, rating: 4.0, onLeave: false };
  drivers.push(d);
  broadcast({ event: 'driver_added', data: d });
  res.status(201).json(d);
});
app.patch('/api/drivers/:id', (req, res) => {
  const i = drivers.findIndex(d => d.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  drivers[i] = { ...drivers[i], ...req.body };
  res.json(drivers[i]);
});

// ── TRIPS ──────────────────────────────────────────────────────────
app.get('/api/trips', (_, res) => res.json(trips));
app.get('/api/trips/:id', (req, res) => {
  const t = trips.find(t => t.id === req.params.id);
  if (!t) return res.status(404).json({ error: 'Not found' });
  res.json(t);
});
app.post('/api/trips', (req, res) => {
  const t = {
    id: 'TRP-' + Date.now(),
    ...req.body,
    status: 'scheduled', progress: 0, delay: 0, fuel: 75, tollPaid: 0,
    startTime: req.body.startTime || new Date().toISOString().slice(0,16).replace('T',' '),
    endTime: null,
    dist: req.body.dist || Math.floor(Math.random() * 400 + 80),
  };
  trips.push(t);
  broadcast({ event: 'trip_created', data: t });
  res.status(201).json(t);
});
app.patch('/api/trips/:id', (req, res) => {
  const i = trips.findIndex(t => t.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  trips[i] = { ...trips[i], ...req.body };
  broadcast({ event: 'trip_updated', data: trips[i] });
  res.json(trips[i]);
});

// ── FUEL ──────────────────────────────────────────────────────────
app.get('/api/fuel', (_, res) => res.json(fuelLogs));
app.get('/api/fuel/rates', (_, res) => res.json(dieselRates));
app.post('/api/fuel', (req, res) => {
  const entry = { id: uuidv4(), date: new Date().toISOString().slice(0,10), flag: null, ...req.body };
  fuelLogs.unshift(entry);
  broadcast({ event: 'fuel_logged', data: entry });
  res.status(201).json(entry);
});
app.patch('/api/fuel/:id', (req, res) => {
  const i = fuelLogs.findIndex(f => f.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: 'Not found' });
  fuelLogs[i] = { ...fuelLogs[i], ...req.body };
  res.json(fuelLogs[i]);
});

// ── ALERTS ──────────────────────────────────────────────────────────
app.get('/api/alerts', (_, res) => res.json(alerts.sort((a,b)=>new Date(b.time)-new Date(a.time))));
app.get('/api/alerts/active', (_, res) => res.json(alerts.filter(a => !a.acked).sort((a,b)=>new Date(b.time)-new Date(a.time))));
app.patch('/api/alerts/:id/ack', (req, res) => {
  const a = alerts.find(a => a.id === req.params.id);
  if (!a) return res.status(404).json({ error: 'Not found' });
  a.acked = true;
  broadcast({ event: 'alert_acked', data: a });
  res.json(a);
});
app.delete('/api/alerts/:id', (req, res) => {
  alerts = alerts.filter(a => a.id !== req.params.id);
  res.json({ ok: true });
});

// ── ANALYTICS ──────────────────────────────────────────────────────────
app.get('/api/analytics/fuel', (_, res) => {
  const daily = [
    { d:'01',spend:81200,loss:5600,budget:95000}, { d:'02',spend:79300,loss:5100,budget:95000},
    { d:'03',spend:89400,loss:6200,budget:95000}, { d:'04',spend:102340,loss:7100,budget:95000},
    { d:'05',spend:87600,loss:5800,budget:95000}, { d:'06',spend:98120,loss:6700,budget:95000},
    { d:'07',spend:91340,loss:6100,budget:95000}, { d:'08',spend:105820,loss:7400,budget:95000},
    { d:'09',spend:72430,loss:4900,budget:95000},
  ];
  const total = fuelLogs.reduce((s,f)=>s+f.total, 0);
  const loss  = fuelLogs.filter(f=>f.flag==='suspect').reduce((s,f)=>s+Math.round(f.litres*0.15*92),0);
  res.json({ daily, total, loss, savings: Math.round(loss*0.6), co2: +(total*0.00255).toFixed(1) });
});

app.get('/api/analytics/drivers', (_, res) => {
  const scores = drivers.map(d => ({ n: d.name.split(' ')[0], name: d.name, score: d.score })).sort((a,b)=>b.score-a.score);
  res.json({ scores });
});

// ── COMPLIANCE ──────────────────────────────────────────────────────────
app.get('/api/compliance', (_, res) => {
  const now = new Date();
  const items = vehicles.map(v => {
    const days = (field) => field ? Math.ceil((new Date(field) - now) / 86400000) : 999;
    return {
      vehicleId: v.id, plate: v.plate, driver: v.driver,
      insurance: { date: v.insurance, days: days(v.insurance) },
      permit:    { date: v.permit,    days: days(v.permit)    },
      puc:       { date: v.puc,       days: days(v.puc)       },
      service:   { nextIn: v.service },
    };
  });
  res.json(items);
});

// ── AUTH ──────────────────────────────────────────────────────────
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (email === 'admin@dravyantra.com' && password === 'Fleet@2026') {
    return res.json({ ok: true, token: 'DY_DEMO_TOKEN_' + Date.now(), user: { name: 'Sanjay Kumar', email, role: 'Fleet Manager' } });
  }
  res.status(401).json({ ok: false, error: 'Invalid credentials' });
});

// =====================================================================
// WEBSOCKET — Real-Time Telemetry Engine
// =====================================================================

wss.on('connection', ws => {
  // Send snapshot immediately on connect
  ws.send(JSON.stringify({ event: 'snapshot', data: { vehicles, alerts: alerts.filter(a=>!a.acked) } }));

  ws.on('message', msg => {
    try {
      const { action, payload } = JSON.parse(msg);
      if (action === 'ack_alert') {
        const a = alerts.find(a => a.id === payload.id);
        if (a) { a.acked = true; broadcast({ event: 'alert_acked', data: a }); }
      }
    } catch (_) {}
  });
});

// ── Telemetry simulation loop (every 3 seconds) ──────────────────────
const ALERT_TEMPLATES = [
  (v) => ({ severity:'high',    type:'overspeed',  msg:`Over-speed ${v.speed} km/h (limit 80) on ${v.nh||'highway'}`, vehicleId: v.id, plate: v.plate, driver: v.driver }),
  (v) => ({ severity:'medium',  type:'idle',       msg:`Idle engine — ${v.location} (${Math.floor(Math.random()*20+10)} min)`, vehicleId: v.id, plate: v.plate, driver: v.driver }),
  (v) => ({ severity:'critical',type:'fuel_drop',  msg:`Fuel drop ${(Math.random()*3+1).toFixed(1)}L in 10 min — ${v.location}`, vehicleId: v.id, plate: v.plate, driver: v.driver }),
  (v) => ({ severity:'low',     type:'harsh_brake',msg:`Harsh braking event — ${v.driver} on ${v.nh||'highway'}`, vehicleId: v.id, plate: v.plate, driver: v.driver }),
];

setInterval(() => {
  // Update vehicle telemetry
  vehicles = vehicles.map(v => {
    if (v.status === 'offline' || v.status === 'idle') return v;
    const newSpeed   = Math.max(0, Math.min(100, Math.round(v.speed + (Math.random() * 12 - 6))));
    const newFuel    = Math.max(5, +(v.fuel - Math.random() * 0.08).toFixed(2));
    const newMileage = +(v.mileage + (Math.random() * 0.04 - 0.02)).toFixed(2);
    const newHealth  = Math.max(10, Math.min(100, Math.round(v.health + (Math.random() - 0.5))));
    // Minor GPS drift
    const newLat = +(v.lat + (Math.random() * 0.002 - 0.001)).toFixed(5);
    const newLng = +(v.lng + (Math.random() * 0.002 - 0.001)).toFixed(5);
    return { ...v, speed: newSpeed, fuel: newFuel, mileage: newMileage, health: newHealth, lat: newLat, lng: newLng, odometer: +(v.odometer + newSpeed * 3 / 3600).toFixed(1) };
  });

  // Update trip progress
  trips = trips.map(t => {
    if (t.status !== 'in_progress') return t;
    return { ...t, progress: Math.min(100, +(t.progress + Math.random() * 0.15).toFixed(1)) };
  });

  // Occasionally spawn a new alert (1.5% chance per cycle)
  if (Math.random() < 0.015) {
    const runningVehicles = vehicles.filter(v => v.status === 'running');
    if (runningVehicles.length > 0) {
      const v = runningVehicles[Math.floor(Math.random() * runningVehicles.length)];
      const tpl = ALERT_TEMPLATES[Math.floor(Math.random() * ALERT_TEMPLATES.length)];
      const newAlert = { id: uuidv4(), ...tpl(v), time: new Date().toISOString(), acked: false };
      alerts.unshift(newAlert);
      if (alerts.length > 200) alerts = alerts.slice(0, 200); // cap
      broadcast({ event: 'new_alert', data: newAlert });
    }
  }

  // Broadcast telemetry to all WS clients
  broadcast({ event: 'telemetry', data: { vehicles, trips } });

}, 3000);

// ── Diesel rate fluctuation (every 60 seconds) ────────────────────────
setInterval(() => {
  dieselRates = dieselRates.map(r => ({
    ...r,
    change: +(Math.random() * 0.4 - 0.2).toFixed(2),
    rate:   +(r.rate + (Math.random() * 0.06 - 0.03)).toFixed(2),
  }));
  broadcast({ event: 'diesel_rates', data: dieselRates });
}, 60000);

// =====================================================================
const PORT = process.env.PORT || 3001;
server.listen(PORT, () => console.log(`✅ DravYantra backend running on http://localhost:${PORT}`));
