// ============================================================
// DravYantra — Client-side demo fallback store
// Used automatically when backend (localhost:3001) is unreachable,
// such as on static GitHub Pages deployments.
// ============================================================

let vehicles = [
  { id: 'VH-001', plate: 'MH 14 CX 5543', make: 'Tata', model: 'Prima 5530', year: 2022, type: 'HCV', driver: 'Ramesh Kumar', driverId: 'DRV-1002', status: 'running', speed: 48, fuel: 68, mileage: 4.1, idlePct: 25, health: 58, fastagBal: 1450, odometer: 48320, lat: 18.5196, lng: 73.8554, location: 'NH-48, Khopoli', nh: 'NH-48', insurance: '2026-08-12', permit: '2026-12-31', puc: '2026-07-01', service: 9 },
  { id: 'VH-002', plate: 'DL 1G BC 8891', make: 'BharatBenz', model: '2823', year: 2021, type: 'HCV', driver: 'Gurpreet Singh', driverId: 'DRV-1004', status: 'running', speed: 82, fuel: 72, mileage: 5.6, idlePct: 12, health: 76, fastagBal: 8200, odometer: 82140, lat: 27.9881, lng: 76.4321, location: 'Delhi-Jaipur NH-48', nh: 'NH-48', insurance: '2027-01-15', permit: '2026-11-30', puc: '2026-09-15', service: 34 },
  { id: 'VH-003', plate: 'GJ 12 EZ 9012', make: 'Ashok Leyland', model: '2820', year: 2020, type: 'MCV', driver: 'Abdul Ansari', driverId: 'DRV-1005', status: 'idle', speed: 0, fuel: 54, mileage: 4.3, idlePct: 47, health: 62, fastagBal: 340, odometer: 61880, lat: 23.0225, lng: 72.5714, location: 'Gandhidham Port Gate', nh: 'NH-27', insurance: '2026-05-20', permit: '2026-06-30', puc: '2026-04-30', service: 7 },
  { id: 'VH-004', plate: 'KA 01 MR 7732', make: 'Tata', model: 'Ultra 1918', year: 2023, type: 'MCV', driver: 'Suresh Patil', driverId: 'DRV-1003', status: 'running', speed: 44, fuel: 81, mileage: 5.1, idlePct: 14, health: 84, fastagBal: 4500, odometer: 29440, lat: 12.8391, lng: 77.6671, location: 'Bangalore Hub, Whitefield', nh: 'NH-275', insurance: '2027-03-22', permit: '2027-01-31', puc: '2026-11-10', service: 62 },
  { id: 'VH-005', plate: 'MH 43 BP 2114', make: 'Tata', model: 'Prima 4028', year: 2020, type: 'HCV', driver: 'Rajendra Prasad', driverId: 'DRV-1006', status: 'running', speed: 36, fuel: 35, mileage: 3.9, idlePct: 27, health: 41, fastagBal: 150, odometer: 94210, lat: 19.8762, lng: 73.8567, location: 'Igatpuri, NH-3', nh: 'NH-3', insurance: '2027-03-10', permit: '2026-08-31', puc: '2026-05-15', service: 3 },
  { id: 'VH-006', plate: 'TN 04 TT 6612', make: 'Tata', model: 'Prima 4028', year: 2022, type: 'HCV', driver: 'Muthu Swami', driverId: 'DRV-1001', status: 'running', speed: 71, fuel: 48, mileage: 5.7, idlePct: 10, health: 88, fastagBal: 6800, odometer: 37910, lat: 13.0827, lng: 80.2707, location: 'Chennai Port Trust', nh: 'NH-44', insurance: '2027-06-30', permit: '2027-04-30', puc: '2026-10-20', service: 48 },
  { id: 'VH-007', plate: 'RJ 14 GA 7741', make: 'Eicher', model: 'Pro 6031', year: 2021, type: 'MCV', driver: 'Vijay Sharma', driverId: 'DRV-1007', status: 'running', speed: 55, fuel: 60, mileage: 5.0, idlePct: 18, health: 70, fastagBal: 2200, odometer: 44120, lat: 26.9124, lng: 75.7873, location: 'Jaipur Sitapura RIICO', nh: 'NH-48', insurance: '2027-08-05', permit: '2027-02-28', puc: '2026-12-01', service: 21 },
  { id: 'VH-008', plate: 'UP 16 AD 4455', make: 'BharatBenz', model: '3143', year: 2023, type: 'HCV', driver: '—', driverId: null, status: 'offline', speed: 0, fuel: 92, mileage: 5.5, idlePct: 0, health: 95, fastagBal: 3100, odometer: 12300, lat: 28.6139, lng: 77.2090, location: 'Noida Depot', nh: '—', insurance: '2028-02-14', permit: '2027-12-31', puc: '2027-06-20', service: 180 },
];

let drivers = [
  { id: 'DRV-1001', name: 'Muthu Swami', phone: '+91 94430 12345', age: 38, exp: 12, lic: 'TN0620140012345', licExp: '2028-06-30', blood: 'B+', vehicleId: 'VH-006', plate: 'TN 04 TT 6612', status: 'on_duty', score: 88, mileage: 5.7, idle: 10, trips: 142, harsh: 2, overSpeed: 1, deviation: 0, fuelEff: 94, rating: 4.8, home: 'Chennai', onLeave: false },
  { id: 'DRV-1002', name: 'Ramesh Kumar', phone: '+91 98765 43210', age: 42, exp: 16, lic: 'MH0520100067890', licExp: '2027-05-15', blood: 'O+', vehicleId: 'VH-001', plate: 'MH 14 CX 5543', status: 'on_duty', score: 85, mileage: 4.1, idle: 12, trips: 198, harsh: 5, overSpeed: 3, deviation: 1, fuelEff: 89, rating: 4.6, home: 'Pune', onLeave: false },
  { id: 'DRV-1003', name: 'Suresh Patil', phone: '+91 99834 56789', age: 35, exp: 9, lic: 'KA0920150045678', licExp: '2026-09-22', blood: 'A+', vehicleId: 'VH-004', plate: 'KA 01 MR 7732', status: 'on_duty', score: 78, mileage: 5.1, idle: 14, trips: 87, harsh: 7, overSpeed: 5, deviation: 2, fuelEff: 82, rating: 4.2, home: 'Bangalore', onLeave: false },
  { id: 'DRV-1004', name: 'Gurpreet Singh', phone: '+91 98184 11223', age: 44, exp: 18, lic: 'DL0420090023456', licExp: '2027-04-01', blood: 'AB+', vehicleId: 'VH-002', plate: 'DL 1G BC 8891', status: 'on_duty', score: 58, mileage: 5.6, idle: 23, trips: 210, harsh: 18, overSpeed: 12, deviation: 4, fuelEff: 68, rating: 3.6, home: 'Delhi', onLeave: false },
  { id: 'DRV-1005', name: 'Abdul Ansari', phone: '+91 97854 32109', age: 39, exp: 11, lic: 'GJ0720130034567', licExp: '2026-07-18', blood: 'O-', vehicleId: 'VH-003', plate: 'GJ 12 EZ 9012', status: 'idle', score: 62, mileage: 4.3, idle: 47, trips: 124, harsh: 12, overSpeed: 8, deviation: 6, fuelEff: 72, rating: 3.8, home: 'Ahmedabad', onLeave: false },
  { id: 'DRV-1006', name: 'Rajendra Prasad', phone: '+91 96740 87654', age: 47, exp: 21, lic: 'MH4320050056789', licExp: '2027-03-10', blood: 'A-', vehicleId: 'VH-005', plate: 'MH 43 BP 2114', status: 'on_duty', score: 45, mileage: 3.9, idle: 27, trips: 312, harsh: 29, overSpeed: 24, deviation: 8, fuelEff: 58, rating: 3.1, home: 'Nashik', onLeave: false },
  { id: 'DRV-1007', name: 'Vijay Sharma', phone: '+91 95521 65432', age: 33, exp: 7, lic: 'RJ1420190078901', licExp: '2029-12-20', blood: 'B-', vehicleId: 'VH-007', plate: 'RJ 14 GA 7741', status: 'on_duty', score: 70, mileage: 5.0, idle: 18, trips: 56, harsh: 9, overSpeed: 6, deviation: 3, fuelEff: 75, rating: 4.0, home: 'Jaipur', onLeave: false },
  { id: 'DRV-1008', name: 'Krishnamurthy T', phone: '+91 88012 34567', age: 51, exp: 25, lic: 'TN0320010023456', licExp: '2027-08-15', blood: 'O+', vehicleId: null, plate: '—', status: 'leave', score: 81, mileage: 5.3, idle: 15, trips: 387, harsh: 4, overSpeed: 2, deviation: 1, fuelEff: 88, rating: 4.5, home: 'Coimbatore', onLeave: true },
];

let trips = [
  { id: 'TRP-2024', vehicleId: 'VH-006', plate: 'TN 04 TT 6612', driverId: 'DRV-1001', driver: 'Muthu Swami', from: 'Chennai Port Trust', to: 'Bangalore Hub', nh: 'NH-44', dist: 348, estHrs: 6.5, startTime: '2026-04-10 08:30', endTime: null, status: 'in_progress', load: 'Electronics (18T)', waybill: 'EWB-4123456789', client: 'Samsung India', waypoints: ['Krishnagiri', 'Hosur'], progress: 62, delay: 0, fuel: 48, tollPaid: 2 },
  { id: 'TRP-2023', vehicleId: 'VH-002', plate: 'DL 1G BC 8891', driverId: 'DRV-1004', driver: 'Gurpreet Singh', from: 'Delhi Mundka ICD', to: 'Jaipur Sitapura RIICO', nh: 'NH-48', dist: 282, estHrs: 5.0, startTime: '2026-04-10 06:00', endTime: null, status: 'in_progress', load: 'Garments (14T)', waybill: 'EWB-5234567890', client: 'Myntra', waypoints: ['Dharuhera', 'Behror'], progress: 81, delay: 0, fuel: 72, tollPaid: 3 },
  { id: 'TRP-2022', vehicleId: 'VH-001', plate: 'MH 14 CX 5543', driverId: 'DRV-1002', driver: 'Ramesh Kumar', from: 'JNPT Nhava Sheva', to: 'Pune Chakan Industrial', nh: 'NH-48', dist: 92, estHrs: 2.5, startTime: '2026-04-10 04:00', endTime: null, status: 'delayed', load: 'Auto Parts (22T)', waybill: 'EWB-6345678901', client: 'Tata Motors', waypoints: ['Khopoli'], progress: 38, delay: 47, fuel: 68, tollPaid: 2 },
  { id: 'TRP-2021', vehicleId: 'VH-004', plate: 'KA 01 MR 7732', driverId: 'DRV-1003', driver: 'Suresh Patil', from: 'Bangalore Hub', to: 'Mysuru Hebbal KIADB', nh: 'NH-275', dist: 153, estHrs: 3.2, startTime: '2026-04-10 09:00', endTime: '2026-04-10 12:45', status: 'completed', load: 'FMCG (12T)', waybill: 'EWB-7456789012', client: 'HUL', waypoints: ['Mandya'], progress: 100, delay: 0, fuel: 81, tollPaid: 2 },
  { id: 'TRP-2020', vehicleId: 'VH-003', plate: 'GJ 12 EZ 9012', driverId: 'DRV-1005', driver: 'Abdul Ansari', from: 'Ahmedabad Aslali', to: 'Gandhidham Port', nh: 'NH-27', dist: 312, estHrs: 5.5, startTime: '2026-04-10 03:00', endTime: '2026-04-10 10:48', status: 'completed', load: 'Chemicals (20T)', waybill: 'EWB-8567890123', client: 'Reliance Industries', waypoints: ['Viramgam', 'Morbi'], progress: 100, delay: 32, fuel: 54, tollPaid: 4 },
  { id: 'TRP-2019', vehicleId: 'VH-007', plate: 'RJ 14 GA 7741', driverId: 'DRV-1007', driver: 'Vijay Sharma', from: 'Jaipur Sitapura', to: 'Udaipur Industrial', nh: 'NH-48', dist: 398, estHrs: 7.0, startTime: '2026-04-11 05:00', endTime: null, status: 'scheduled', load: 'Steel (24T)', waybill: 'Pending', client: 'JSW Steel', waypoints: ['Ajmer', 'Chittorgarh'], progress: 0, delay: 0, fuel: 60, tollPaid: 0 },
  { id: 'TRP-2018', vehicleId: 'VH-005', plate: 'MH 43 BP 2114', driverId: 'DRV-1006', driver: 'Rajendra Prasad', from: 'Mumbai APMC Navi Mumbai', to: 'Pune Camp', nh: 'Exp', dist: 148, estHrs: 3.0, startTime: '2026-04-10 11:00', endTime: null, status: 'in_progress', load: 'Pharma (8T)', waybill: 'EWB-9678901234', client: 'Sun Pharma', waypoints: ['Lonavala'], progress: 29, delay: 0, fuel: 35, tollPaid: 1 },
];

let fuelLogs = [
  { id: 'fl-1', vehicleId: 'VH-002', plate: 'DL 1G BC 8891', driver: 'Gurpreet Singh', date: '2026-04-10', time: '07:40', location: 'HP Petrol Pump, NH-48', litres: 180, pricePerL: 92.5, total: 16650, level: 72, prevLevel: 14, odo: 82050, flag: null, notes: '' },
  { id: 'fl-2', vehicleId: 'VH-001', plate: 'MH 14 CX 5543', driver: 'Ramesh Kumar', date: '2026-04-10', time: '04:15', location: 'IOC Bunker, Khopoli', litres: 95, pricePerL: 91.8, total: 8721, level: 68, prevLevel: 28, odo: 48200, flag: 'suspect', notes: 'Night fill without trip start' },
  { id: 'fl-3', vehicleId: 'VH-006', plate: 'TN 04 TT 6612', driver: 'Muthu Swami', date: '2026-04-09', time: '18:30', location: 'BPCL Pump, Chennai', litres: 210, pricePerL: 92.1, total: 19341, level: 92, prevLevel: 30, odo: 37800, flag: null, notes: '' },
  { id: 'fl-4', vehicleId: 'VH-003', plate: 'GJ 12 EZ 9012', driver: 'Abdul Ansari', date: '2026-04-09', time: '06:00', location: 'ESSAR Pump, Morbi', litres: 150, pricePerL: 91.5, total: 13725, level: 54, prevLevel: 10, odo: 61700, flag: null, notes: '' },
  { id: 'fl-5', vehicleId: 'VH-005', plate: 'MH 43 BP 2114', driver: 'Rajendra Prasad', date: '2026-04-09', time: '10:00', location: 'HP Petrol Pump, Nashik', litres: 120, pricePerL: 91.8, total: 11016, level: 60, prevLevel: 15, odo: 94100, flag: 'suspect', notes: 'Large fill – verify quantity' },
];

let alerts = [
  { id: 'al-1', severity: 'critical', type: 'fuel_drop', vehicleId: 'VH-001', plate: 'MH 14 CX 5543', driver: 'Ramesh Kumar', msg: 'Fuel drop 3L in 12 min — idling near Khopoli', time: new Date(Date.now() - 1 * 60000).toISOString(), acked: false },
  { id: 'al-2', severity: 'high', type: 'eway_bill', vehicleId: 'VH-003', plate: 'GJ 12 EZ 9012', driver: 'Abdul Ansari', msg: 'e-Way Bill EWB-8567890123 expires in 3h 18m', time: new Date(Date.now() - 5 * 60000).toISOString(), acked: false },
  { id: 'al-3', severity: 'high', type: 'overspeed', vehicleId: 'VH-005', plate: 'MH 43 BP 2114', driver: 'Rajendra Prasad', msg: 'Over-speed 92 km/h (limit 80) on NH-48', time: new Date(Date.now() - 8 * 60000).toISOString(), acked: false },
  { id: 'al-4', severity: 'medium', type: 'fastag_low', vehicleId: 'VH-003', plate: 'GJ 12 EZ 9012', driver: 'Abdul Ansari', msg: 'FASTag balance ₹340 — below ₹500 threshold', time: new Date(Date.now() - 12 * 60000).toISOString(), acked: false },
  { id: 'al-5', severity: 'medium', type: 'idle', vehicleId: 'VH-005', plate: 'MH 43 BP 2114', driver: 'Rajendra Prasad', msg: 'Idle 27 min — Igatpuri NH-3 (engine on, no movement)', time: new Date(Date.now() - 18 * 60000).toISOString(), acked: true },
  { id: 'al-6', severity: 'low', type: 'puc_expiry', vehicleId: 'VH-003', plate: 'GJ 12 EZ 9012', driver: null, msg: 'PUC certificate expires in 20 days', time: new Date(Date.now() - 30 * 60000).toISOString(), acked: true },
  { id: 'al-7', severity: 'low', type: 'harsh_brake', vehicleId: 'VH-002', plate: 'DL 1G BC 8891', driver: 'Gurpreet Singh', msg: 'Harsh braking event near Jaipur bypass', time: new Date(Date.now() - 45 * 60000).toISOString(), acked: true },
];

const dieselRates = [
  { city: 'Mumbai', rate: 92.15, change: 0.08 },
  { city: 'Delhi', rate: 87.62, change: -0.05 },
  { city: 'Chennai', rate: 92.47, change: 0.12 },
  { city: 'Bangalore', rate: 89.71, change: 0.03 },
  { city: 'Ahmedabad', rate: 92.38, change: -0.02 },
];

export const demoDashboard = () => {
  const running = vehicles.filter(v => v.status === 'running').length;
  const avgMil = +(vehicles.reduce((s, v) => s + v.mileage, 0) / vehicles.length).toFixed(2);
  const avgIdle = +(vehicles.reduce((s, v) => s + v.idlePct, 0) / vehicles.length).toFixed(1);
  const avgHealth = Math.round(vehicles.reduce((s, v) => s + v.health, 0) / vehicles.length);
  const fuelSpend = fuelLogs.reduce((s, f) => s + f.total, 0);
  const pilferage = fuelLogs.filter(f => f.flag === 'suspect').reduce((s, f) => s + Math.round(f.litres * 0.15 * 92), 0);
  const activeAlerts = alerts.filter(a => !a.acked).length;
  const activeDrivers = drivers.filter(d => d.status === 'on_duty').length;
  const avgScore = Math.round(drivers.reduce((s, d) => s + d.score, 0) / drivers.length);
  return {
    fleet: { total: vehicles.length, running, idle: vehicles.filter(v => v.status === 'idle').length, offline: vehicles.filter(v => v.status === 'offline').length },
    kpis: { fuelSpend, pilferage, avgMileage: avgMil, avgIdle, avgHealth, activeAlerts, savings: Math.round(pilferage * 0.6) },
    drivers: { total: drivers.length, active: activeDrivers, onLeave: drivers.filter(d => d.onLeave).length, avgScore },
    trips: { total: trips.length, completed: trips.filter(t => t.status === 'completed').length, active: trips.filter(t => t.status === 'in_progress').length, delayed: trips.filter(t => t.status === 'delayed').length },
    diesel: dieselRates,
    ts: new Date().toISOString(),
  };
};

export const demoVehicles = () => [...vehicles];
export const demoVehicle = (id) => vehicles.find(v => v.id === id) || null;
export const demoCreateVehicle = (body) => {
  const v = { id: 'VH-' + Date.now(), ...body, status: 'offline', speed: 0, fuel: 100, mileage: 5.0, idlePct: 0, health: 90, fastagBal: 1000, odometer: 0 };
  vehicles = [...vehicles, v];
  return v;
};
export const demoUpdateVehicle = (id, body) => {
  vehicles = vehicles.map(v => v.id === id ? { ...v, ...body } : v);
  return vehicles.find(v => v.id === id);
};

export const demoDrivers = () => [...drivers];
export const demoDriver = (id) => drivers.find(d => d.id === id) || null;
export const demoCreateDriver = (body) => {
  const d = { id: 'DRV-' + Date.now(), ...body, status: 'off_duty', score: 75, trips: 0, harsh: 0, overSpeed: 0, rating: 4.0, onLeave: false };
  drivers = [...drivers, d];
  return d;
};
export const demoUpdateDriver = (id, body) => {
  drivers = drivers.map(d => d.id === id ? { ...d, ...body } : d);
  return drivers.find(d => d.id === id);
};

export const demoTrips = () => [...trips];
export const demoTrip = (id) => trips.find(t => t.id === id) || null;
export const demoCreateTrip = (body) => {
  const t = { id: 'TRP-' + Date.now(), ...body, status: 'scheduled', progress: 0, delay: 0, fuel: 75, tollPaid: 0, startTime: body.startTime || new Date().toISOString().slice(0, 16).replace('T', ' '), endTime: null, dist: body.dist || 240 };
  trips = [t, ...trips];
  return t;
};
export const demoUpdateTrip = (id, body) => {
  trips = trips.map(t => t.id === id ? { ...t, ...body } : t);
  return trips.find(t => t.id === id);
};

export const demoFuelLogs = () => [...fuelLogs];
export const demoDieselRates = () => [...dieselRates];
export const demoCreateFuelLog = (body) => {
  const entry = { id: 'fl-' + Date.now(), date: new Date().toISOString().slice(0, 10), flag: null, ...body };
  fuelLogs = [entry, ...fuelLogs];
  return entry;
};
export const demoUpdateFuelLog = (id, body) => {
  fuelLogs = fuelLogs.map(f => f.id === id ? { ...f, ...body } : f);
  return fuelLogs.find(f => f.id === id);
};

export const demoAlerts = () => [...alerts].sort((a, b) => new Date(b.time) - new Date(a.time));
export const demoActiveAlerts = () => alerts.filter(a => !a.acked).sort((a, b) => new Date(b.time) - new Date(a.time));
export const demoAckAlert = (id) => {
  alerts = alerts.map(a => a.id === id ? { ...a, acked: true } : a);
  return alerts.find(a => a.id === id);
};
export const demoDeleteAlert = (id) => {
  alerts = alerts.filter(a => a.id !== id);
  return { ok: true };
};

export const demoFuelAnalytics = () => {
  const daily = [
    { d: '01', spend: 81200, loss: 5600, budget: 95000 }, { d: '02', spend: 79300, loss: 5100, budget: 95000 },
    { d: '03', spend: 89400, loss: 6200, budget: 95000 }, { d: '04', spend: 102340, loss: 7100, budget: 95000 },
    { d: '05', spend: 87600, loss: 5800, budget: 95000 }, { d: '06', spend: 98120, loss: 6700, budget: 95000 },
    { d: '07', spend: 91340, loss: 6100, budget: 95000 }, { d: '08', spend: 105820, loss: 7400, budget: 95000 },
    { d: '09', spend: 72430, loss: 4900, budget: 95000 },
  ];
  const total = fuelLogs.reduce((s, f) => s + f.total, 0);
  const loss = fuelLogs.filter(f => f.flag === 'suspect').reduce((s, f) => s + Math.round(f.litres * 0.15 * 92), 0);
  return { daily, total, loss, savings: Math.round(loss * 0.6), co2: +(total * 0.00255).toFixed(1) };
};

export const demoDriverAnalytics = () => ({
  scores: drivers.map(d => ({ n: d.name.split(' ')[0], name: d.name, score: d.score })).sort((a, b) => b.score - a.score),
});

export const demoCompliance = () => {
  const now = new Date();
  const days = (field) => field ? Math.ceil((new Date(field) - now) / 86400000) : 999;
  return vehicles.map(v => ({
    vehicleId: v.id, plate: v.plate, driver: v.driver,
    insurance: { date: v.insurance, days: days(v.insurance) },
    permit: { date: v.permit, days: days(v.permit) },
    puc: { date: v.puc, days: days(v.puc) },
    service: { nextIn: v.service },
  }));
};
