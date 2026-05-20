import React from 'react';
import {
  Milestone, Sparkles, Droplets, Filter, Zap,
  ShieldAlert, Flame, Globe
} from 'lucide-react';

// 🗺️ Shared City Coordinates used across alerts, dashboard, and map pages
export const CITY_COORDINATES: Record<string, [number, number]> = {
  Ahmedabad: [23.0225, 72.5714],
  Rajkot: [22.3039, 70.8022],
  Surat: [21.1702, 72.8311],
  Vadodara: [22.3072, 73.1812],
  Gandhinagar: [23.2156, 72.6369]
};

// 🏢 Municipal Department Configurations (unified superset)
export const DEPARTMENTS = [
  { id: 'pwd', name: 'PWD Roads', worker: 'Rajesh Kumar', title: 'Senior PWD Director', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-001', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  { id: 'health_sanitation', name: 'Sanitation', worker: 'Anil Mehta', title: 'Chief Sanitation Commissioner', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-002', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
  { id: 'water_works', name: 'Water Works', worker: 'Sanjay Dave', title: 'Senior Water Works Director', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-003', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Bablu Prasad', title: 'Super Sewerage Superintendent', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-004', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
  { id: 'electricity', name: 'Power & Grid', worker: 'Suresh Solanki', title: 'Grid Chief Commissioner', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-005', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  { id: 'encroachment', name: 'Encroachment', worker: 'Bharat Gohil', title: 'Senior Encroachment Director', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-006', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  { id: 'fire_safety', name: 'Fire Safety', worker: 'Deva Solanki', title: 'Chief Fire Officer (CFO)', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-007', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' }
];

// 🎨 Department Icon Resolver
export const getDeptIcon = (deptId: string, size = 16) => {
  switch (deptId) {
    case 'pwd': return <Milestone size={size} className="text-blue-400" />;
    case 'health_sanitation': return <Sparkles size={size} className="text-teal-400" />;
    case 'water_works': return <Droplets size={size} className="text-sky-400" />;
    case 'drainage': return <Filter size={size} className="text-amber-400" />;
    case 'electricity': return <Zap size={size} className="text-yellow-400" />;
    case 'encroachment': return <ShieldAlert size={size} className="text-rose-455" />;
    case 'fire_safety': return <Flame size={size} className="text-red-500 animate-pulse" />;
    default: return <Globe size={size} className="text-slate-400" />;
  }
};

// 👥 Field Technicians per Department
export const DEPARTMENT_EMPLOYEES: Record<string, Array<{ id: string; name: string; title: string; avatar: string; defaultStatus: string; completionRate: string; phone: string }>> = {
  pwd: [
    { id: 'emp-pwd-1', name: 'Jayesh Rathod', title: 'Asphalt Maintenance Lead', avatar: 'https://i.pravatar.cc/150?u=emp-pwd-1', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 94280 12345' },
    { id: 'emp-pwd-2', name: 'Amrit Parmar', title: 'Road Maintenance Assistant', avatar: 'https://i.pravatar.cc/150?u=emp-pwd-2', defaultStatus: 'STANDBY', completionRate: '88%', phone: '+91 94280 67890' },
    { id: 'emp-pwd-3', name: 'Karsan Bhai', title: 'Senior Pothole Technician', avatar: 'https://i.pravatar.cc/150?u=emp-pwd-3', defaultStatus: 'ON LEAVE', completionRate: '95%', phone: '+91 94280 54321' }
  ],
  health_sanitation: [
    { id: 'emp-san-1', name: 'Ramesh Koli', title: 'Ward 7 Sanitation Inspector', avatar: 'https://i.pravatar.cc/150?u=emp-san-1', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 94281 12345' },
    { id: 'emp-san-2', name: 'Hasmukh Vora', title: 'Solid Waste Supervisor', avatar: 'https://i.pravatar.cc/150?u=emp-san-2', defaultStatus: 'STANDBY', completionRate: '90%', phone: '+91 94281 67890' },
    { id: 'emp-san-3', name: 'Naran Vaghasia', title: 'Bio-Medical Waste Specialist', avatar: 'https://i.pravatar.cc/150?u=emp-san-3', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 94281 54321' }
  ],
  water_works: [
    { id: 'emp-water-1', name: 'Tushar Trivedi', title: 'Pipeline Field Assistant', avatar: 'https://i.pravatar.cc/150?u=emp-water-1', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 94282 12345' },
    { id: 'emp-water-2', name: 'Mansukh Koli', title: 'Pump Station Valve Operator', avatar: 'https://i.pravatar.cc/150?u=emp-water-2', defaultStatus: 'STANDBY', completionRate: '93%', phone: '+91 94282 67890' }
  ],
  drainage: [
    { id: 'emp-drain-1', name: 'Sohan Prasad', title: 'Sewer Jetting Operator', avatar: 'https://i.pravatar.cc/150?u=emp-drain-1', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 94283 12345' },
    { id: 'emp-drain-2', name: 'Manu Rabari', title: 'Drainage Network Inspector', avatar: 'https://i.pravatar.cc/150?u=emp-drain-2', defaultStatus: 'STANDBY', completionRate: '91%', phone: '+91 94283 67890' }
  ],
  electricity: [
    { id: 'emp-elec-1', name: 'Vijay Parmar', title: 'High Voltage Lineman', avatar: 'https://i.pravatar.cc/150?u=emp-elec-1', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 94284 12345' },
    { id: 'emp-elec-2', name: 'Haresh Solanki', title: 'Substation Technician', avatar: 'https://i.pravatar.cc/150?u=emp-elec-2', defaultStatus: 'STANDBY', completionRate: '88%', phone: '+91 94284 67890' }
  ],
  encroachment: [
    { id: 'emp-enc-1', name: 'Ketan Chawda', title: 'Field Demolition Officer', avatar: 'https://i.pravatar.cc/150?u=emp-enc-1', defaultStatus: 'DISPATCHED', completionRate: '90%', phone: '+91 94285 12345' },
    { id: 'emp-enc-2', name: 'Kanti Bhai', title: 'Estate Encroachment Surveyor', avatar: 'https://i.pravatar.cc/150?u=emp-enc-2', defaultStatus: 'STANDBY', completionRate: '85%', phone: '+91 94285 67890' }
  ],
  fire_safety: [
    { id: 'emp-fire-1', name: 'Arjan Kher', title: 'Senior Fire Rescue Lead', avatar: 'https://i.pravatar.cc/150?u=emp-fire-1', defaultStatus: 'STANDBY', completionRate: '98%', phone: '+91 94286 12345' },
    { id: 'emp-fire-2', name: 'Pravin Solanki', title: 'Emergency Rescue Driver', avatar: 'https://i.pravatar.cc/150?u=emp-fire-2', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 94286 67890' }
  ]
};

// 📋 Existing Government Schemes (used by Scheme Gap Analysis page)
export const EXISTING_SCHEMES: Record<string, { name: string; description: string; coverage: string }> = {
  roads_potholes: { name: 'PM Gram Sadak Yojana (PMGSY)', description: 'Rural road connectivity', coverage: 'Rural areas only — urban potholes uncovered' },
  drainage_sewerage: { name: 'AMRUT 2.0', description: 'Atal Mission for Urban Transformation', coverage: 'Major cities only — peripheral wards under-serviced' },
  water_supply: { name: 'Jal Jeevan Mission', description: 'Tap water to all households', coverage: 'Last-mile delivery gaps in dense urban slums' },
  electricity_streetlights: { name: 'Saubhagya Yojana', description: 'Household electrification', coverage: 'Household-focused — public streetlight maintenance gap' },
  garbage_sanitation: { name: 'Swachh Bharat Mission 2.0', description: 'Solid waste management', coverage: 'Processing infrastructure shortfall in smaller wards' },
  food: { name: 'PM Garib Kalyan Ann Yojana', description: 'Free food grain distribution', coverage: 'Post-disaster rapid food kits not tailored' },
  medical: { name: 'Ayushman Bharat / Tele-MANAS', description: 'Health insurance + tele-mental health', coverage: 'High wait times; vernacular counselling deficit' },
  shelter: { name: 'PM Awas Yojana (Urban)', description: 'Affordable housing', coverage: 'Construction delays; temporary shelter gap during disasters' },
  encroachment: { name: 'Smart Cities Mission', description: 'Urban modernization & enforcement', coverage: 'Enforcement varies by municipal capacity' },
  fire_safety: { name: 'National Disaster Response Fund', description: 'Emergency disaster allocation', coverage: 'Reactive only — no proactive fire safety audits' },
  disaster_relief: { name: 'SDRF / NDRF', description: 'State & National disaster response', coverage: 'Post-disaster microloans not tailored for rapid reconstruction' },
  mental_health: { name: 'Tele MANAS', description: 'Tele mental health assistance', coverage: 'High wait times locally; vernacular support deficit' },
};
