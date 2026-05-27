import React from 'react';
import { Milestone, Sparkles, Droplets, Filter, Zap, ShieldAlert, Flame, Globe } from 'lucide-react';

export const CITY_COORDINATES: Record<string, [number, number]> = {
  "Delhi": [
    28.6139,
    77.209
  ],
  "Rajkot": [
    22.3039,
    70.8022
  ],
  "Surat": [
    21.1702,
    72.8311
  ],
  "Ahmedabad": [
    23.0225,
    72.5714
  ],
  "Pune": [
    18.5204,
    73.8567
  ],
  "Connaught Place": [
    28.6315,
    77.2167
  ],
  "ITO": [
    28.6276,
    77.2411
  ],
  "Karol Bagh": [
    28.651,
    77.1903
  ],
  "Kalavad Road": [
    22.2904,
    70.7749
  ],
  "University Road": [
    22.2982,
    70.7766
  ],
  "150ft Ring Road": [
    22.2858,
    70.7816
  ]
};

export const ALL_DEPARTMENTS: Record<string, any[]> = {
  delhi: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Delhi Worker 1', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-1', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Delhi Worker 2', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-2', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Delhi Worker 3', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-3', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Delhi Worker 4', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-4', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Delhi Worker 5', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-5', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Delhi Worker 6', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-6', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Delhi Worker 7', title: 'CFO', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-7', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  rajkot: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Rajkot Worker 1', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-1', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Rajkot Worker 2', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-2', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Rajkot Worker 3', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-3', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Rajkot Worker 4', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-4', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Rajkot Worker 5', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-5', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Rajkot Worker 6', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-6', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Rajkot Worker 7', title: 'CFO', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-7', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  surat: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Surat Worker 1', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=surat-hod-1', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Surat Worker 2', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=surat-hod-2', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Surat Worker 3', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=surat-hod-3', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Surat Worker 4', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=surat-hod-4', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Surat Worker 5', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=surat-hod-5', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Surat Worker 6', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=surat-hod-6', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Surat Worker 7', title: 'CFO', avatar: 'https://i.pravatar.cc/150?u=surat-hod-7', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  ahmedabad: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Ahmedabad Worker 1', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-1', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Ahmedabad Worker 2', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-2', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Ahmedabad Worker 3', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-3', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Ahmedabad Worker 4', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-4', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Ahmedabad Worker 5', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-5', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Ahmedabad Worker 6', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-6', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Ahmedabad Worker 7', title: 'CFO', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-7', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  pune: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Pune Worker 1', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=pune-hod-1', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Pune Worker 2', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=pune-hod-2', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Pune Worker 3', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=pune-hod-3', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Pune Worker 4', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=pune-hod-4', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Pune Worker 5', title: 'Commissioner', avatar: 'https://i.pravatar.cc/150?u=pune-hod-5', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Pune Worker 6', title: 'Director', avatar: 'https://i.pravatar.cc/150?u=pune-hod-6', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Pune Worker 7', title: 'CFO', avatar: 'https://i.pravatar.cc/150?u=pune-hod-7', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
};


export const getDeptIcon = (deptId: string, size = 16) => {
  switch (deptId) {
    case 'pwd': case 'rmc_roads': return <Milestone size={size} className="text-blue-400" />;
    case 'health_sanitation': case 'rmc_solid_waste': return <Sparkles size={size} className="text-teal-400" />;
    case 'water_works': case 'rmc_water': return <Droplets size={size} className="text-sky-400" />;
    case 'drainage': case 'rmc_drainage': return <Filter size={size} className="text-amber-400" />;
    case 'electricity': case 'pgvcl': return <Zap size={size} className="text-yellow-400" />;
    case 'encroachment': return <ShieldAlert size={size} className="text-rose-455" />;
    case 'fire_safety': return <Flame size={size} className="text-red-500 animate-pulse" />;
    default: return <Globe size={size} className="text-slate-400" />;
  }
};

export const ALL_DEPARTMENT_EMPLOYEES: Record<string, Record<string, any[]>> = {
  delhi: {
    pwd: [
      { id: 'emp-delhi-pwd-1', name: 'Delhi Vol 1', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-1', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-pwd-2', name: 'Delhi Vol 2', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-2', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-pwd-3', name: 'Delhi Vol 3', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-3', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-delhi-health_sanitation-1', name: 'Delhi Vol 4', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-4', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-health_sanitation-2', name: 'Delhi Vol 5', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-5', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-health_sanitation-3', name: 'Delhi Vol 6', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-6', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-delhi-water_works-1', name: 'Delhi Vol 7', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-7', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-water_works-2', name: 'Delhi Vol 8', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-8', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-water_works-3', name: 'Delhi Vol 9', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-9', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-delhi-drainage-1', name: 'Delhi Vol 10', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-10', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-drainage-2', name: 'Delhi Vol 11', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-11', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-drainage-3', name: 'Delhi Vol 12', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-12', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-delhi-electricity-1', name: 'Delhi Vol 13', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-13', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-electricity-2', name: 'Delhi Vol 14', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-14', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-electricity-3', name: 'Delhi Vol 15', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-15', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-delhi-encroachment-1', name: 'Delhi Vol 16', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-16', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-encroachment-2', name: 'Delhi Vol 17', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-17', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-delhi-fire_safety-1', name: 'Delhi Vol 18', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-18', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-delhi-fire_safety-2', name: 'Delhi Vol 19', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-19', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
  },
  rajkot: {
    pwd: [
      { id: 'emp-rajkot-pwd-1', name: 'Rajkot Vol 20', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-20', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-pwd-2', name: 'Rajkot Vol 21', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-21', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-pwd-3', name: 'Rajkot Vol 22', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-22', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-rajkot-health_sanitation-1', name: 'Rajkot Vol 23', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-23', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-health_sanitation-2', name: 'Rajkot Vol 24', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-24', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-health_sanitation-3', name: 'Rajkot Vol 25', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-25', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-rajkot-water_works-1', name: 'Rajkot Vol 26', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-26', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-water_works-2', name: 'Rajkot Vol 27', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-27', defaultStatus: 'DISPATCHED', completionRate: '83%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-water_works-3', name: 'Rajkot Vol 28', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-28', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-rajkot-drainage-1', name: 'Rajkot Vol 29', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-29', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-drainage-2', name: 'Rajkot Vol 30', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-30', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-drainage-3', name: 'Rajkot Vol 31', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-31', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-rajkot-electricity-1', name: 'Rajkot Vol 32', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-32', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-electricity-2', name: 'Rajkot Vol 33', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-33', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-electricity-3', name: 'Rajkot Vol 34', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-34', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-rajkot-encroachment-1', name: 'Rajkot Vol 35', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-35', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-encroachment-2', name: 'Rajkot Vol 36', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-36', defaultStatus: 'DISPATCHED', completionRate: '98%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-rajkot-fire_safety-1', name: 'Rajkot Vol 37', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-37', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-rajkot-fire_safety-2', name: 'Rajkot Vol 38', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-38', defaultStatus: 'DISPATCHED', completionRate: '98%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
  },
  surat: {
    pwd: [
      { id: 'emp-surat-pwd-1', name: 'Surat Vol 39', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-39', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-pwd-2', name: 'Surat Vol 40', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-40', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-pwd-3', name: 'Surat Vol 41', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-41', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-surat-health_sanitation-1', name: 'Surat Vol 42', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-42', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-health_sanitation-2', name: 'Surat Vol 43', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-43', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-health_sanitation-3', name: 'Surat Vol 44', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-44', defaultStatus: 'DISPATCHED', completionRate: '84%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-surat-water_works-1', name: 'Surat Vol 45', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-45', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-water_works-2', name: 'Surat Vol 46', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-46', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-water_works-3', name: 'Surat Vol 47', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-47', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-surat-drainage-1', name: 'Surat Vol 48', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-48', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-drainage-2', name: 'Surat Vol 49', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-49', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-drainage-3', name: 'Surat Vol 50', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-50', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-surat-electricity-1', name: 'Surat Vol 51', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-51', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-electricity-2', name: 'Surat Vol 52', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-52', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-electricity-3', name: 'Surat Vol 53', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-53', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-surat-encroachment-1', name: 'Surat Vol 54', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-54', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-encroachment-2', name: 'Surat Vol 55', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-55', defaultStatus: 'DISPATCHED', completionRate: '83%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-surat-fire_safety-1', name: 'Surat Vol 56', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-56', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-surat-fire_safety-2', name: 'Surat Vol 57', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-57', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
  },
  ahmedabad: {
    pwd: [
      { id: 'emp-ahmedabad-pwd-1', name: 'Ahmedabad Vol 58', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-58', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-pwd-2', name: 'Ahmedabad Vol 59', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-59', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-pwd-3', name: 'Ahmedabad Vol 60', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-60', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-ahmedabad-health_sanitation-1', name: 'Ahmedabad Vol 61', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-61', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-health_sanitation-2', name: 'Ahmedabad Vol 62', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-62', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-health_sanitation-3', name: 'Ahmedabad Vol 63', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-63', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-ahmedabad-water_works-1', name: 'Ahmedabad Vol 64', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-64', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-water_works-2', name: 'Ahmedabad Vol 65', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-65', defaultStatus: 'DISPATCHED', completionRate: '83%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-water_works-3', name: 'Ahmedabad Vol 66', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-66', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-ahmedabad-drainage-1', name: 'Ahmedabad Vol 67', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-67', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-drainage-2', name: 'Ahmedabad Vol 68', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-68', defaultStatus: 'DISPATCHED', completionRate: '98%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-drainage-3', name: 'Ahmedabad Vol 69', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-69', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-ahmedabad-electricity-1', name: 'Ahmedabad Vol 70', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-70', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-electricity-2', name: 'Ahmedabad Vol 71', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-71', defaultStatus: 'DISPATCHED', completionRate: '98%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-electricity-3', name: 'Ahmedabad Vol 72', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-72', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-ahmedabad-encroachment-1', name: 'Ahmedabad Vol 73', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-73', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-encroachment-2', name: 'Ahmedabad Vol 74', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-74', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-ahmedabad-fire_safety-1', name: 'Ahmedabad Vol 75', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-75', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-ahmedabad-fire_safety-2', name: 'Ahmedabad Vol 76', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-76', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
  },
  pune: {
    pwd: [
      { id: 'emp-pune-pwd-1', name: 'Pune Vol 77', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-77', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-pwd-2', name: 'Pune Vol 78', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-78', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-pwd-3', name: 'Pune Vol 79', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-79', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-pune-health_sanitation-1', name: 'Pune Vol 80', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-80', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-health_sanitation-2', name: 'Pune Vol 81', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-81', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-health_sanitation-3', name: 'Pune Vol 82', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-82', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-pune-water_works-1', name: 'Pune Vol 83', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-83', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-water_works-2', name: 'Pune Vol 84', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-84', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-water_works-3', name: 'Pune Vol 85', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-85', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-pune-drainage-1', name: 'Pune Vol 86', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-86', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-drainage-2', name: 'Pune Vol 87', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-87', defaultStatus: 'DISPATCHED', completionRate: '90%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-drainage-3', name: 'Pune Vol 88', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-88', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-pune-electricity-1', name: 'Pune Vol 89', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-89', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-electricity-2', name: 'Pune Vol 90', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-90', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-electricity-3', name: 'Pune Vol 91', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-91', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-pune-encroachment-1', name: 'Pune Vol 92', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-92', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-encroachment-2', name: 'Pune Vol 93', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-93', defaultStatus: 'DISPATCHED', completionRate: '83%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-pune-fire_safety-1', name: 'Pune Vol 94', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-94', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 90000 00000', expertise: ['General'] },
      { id: 'emp-pune-fire_safety-2', name: 'Pune Vol 95', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-95', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 90000 00000', expertise: ['General'] },
    ],
  },
};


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
