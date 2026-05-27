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
    { id: 'pwd', name: 'PWD Roads', worker: 'Siddharth Malhotra', title: 'Senior PWD Director', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-pwd', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Kamlesh Vadher', title: 'Chief Sanitation Commissioner', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-san', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Dinesh Rathod', title: 'Senior Water Works Director', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-wat', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Mitesh Patel', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-dra', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Deepika Padukone', title: 'Grid Chief Commissioner', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-ele', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Mukesh Chudasama', title: 'Senior Encroachment Director', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-enc', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Nilesh Vaghela', title: 'Chief Fire Officer (CFO)', avatar: 'https://i.pravatar.cc/150?u=delhi-hod-fir', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  rajkot: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Vicky Kaushal', title: 'Senior PWD Director', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-pwd', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Mansukh Rabari', title: 'Chief Sanitation Commissioner', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-san', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Suresh Solanki', title: 'Senior Water Works Director', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-wat', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Vikrant Massey', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-dra', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Arvind Vaghela', title: 'Grid Chief Commissioner', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-ele', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Disha Patani', title: 'Senior Encroachment Director', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-enc', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Radhika Apte', title: 'Chief Fire Officer (CFO)', avatar: 'https://i.pravatar.cc/150?u=rajkot-hod-fir', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  surat: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Kanti Bhai', title: 'Senior PWD Director', avatar: 'https://i.pravatar.cc/150?u=surat-hod-pwd', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Vijay Parmar', title: 'Chief Sanitation Commissioner', avatar: 'https://i.pravatar.cc/150?u=surat-hod-san', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Konkona Sen', title: 'Senior Water Works Director', avatar: 'https://i.pravatar.cc/150?u=surat-hod-wat', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Anupam Kher', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=surat-hod-dra', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Dhanush', title: 'Grid Chief Commissioner', avatar: 'https://i.pravatar.cc/150?u=surat-hod-ele', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Chetan Zala', title: 'Senior Encroachment Director', avatar: 'https://i.pravatar.cc/150?u=surat-hod-enc', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Taapsee Pannu', title: 'Chief Fire Officer (CFO)', avatar: 'https://i.pravatar.cc/150?u=surat-hod-fir', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  ahmedabad: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Nagarjuna', title: 'Senior PWD Director', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-pwd', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Fahadh Faasil', title: 'Chief Sanitation Commissioner', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-san', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Richa Chadha', title: 'Senior Water Works Director', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-wat', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Kavita Singh', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-dra', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Dulquer Salmaan', title: 'Grid Chief Commissioner', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-ele', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Rajesh Kumar', title: 'Senior Encroachment Director', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-enc', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Prakash Jha', title: 'Chief Fire Officer (CFO)', avatar: 'https://i.pravatar.cc/150?u=ahmedabad-hod-fir', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
  ],
  pune: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Sunil Dutt', title: 'Senior PWD Director', avatar: 'https://i.pravatar.cc/150?u=pune-hod-pwd', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Kriti Sanon', title: 'Chief Sanitation Commissioner', avatar: 'https://i.pravatar.cc/150?u=pune-hod-san', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Pankaj Tripathi', title: 'Senior Water Works Director', avatar: 'https://i.pravatar.cc/150?u=pune-hod-wat', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Naseeruddin Shah', title: 'Superintendent', avatar: 'https://i.pravatar.cc/150?u=pune-hod-dra', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Lalit Kumar', title: 'Grid Chief Commissioner', avatar: 'https://i.pravatar.cc/150?u=pune-hod-ele', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Sanjay Chudasama', title: 'Senior Encroachment Director', avatar: 'https://i.pravatar.cc/150?u=pune-hod-enc', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Mohanlal', title: 'Chief Fire Officer (CFO)', avatar: 'https://i.pravatar.cc/150?u=pune-hod-fir', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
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
      { id: 'emp-delhi-pwd-1', name: 'Ashok Parmar', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-1', defaultStatus: 'DISPATCHED', completionRate: '90%', phone: '+91 6843996479', expertise: ['General'] },
      { id: 'emp-delhi-pwd-2', name: 'Varun Dhawan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-2', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 9135382516', expertise: ['General'] },
      { id: 'emp-delhi-pwd-3', name: 'Sushant Singh', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-3', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 1111255577', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-delhi-health_sanitation-1', name: 'Alia Bhatt', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-4', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 6354201619', expertise: ['General'] },
      { id: 'emp-delhi-health_sanitation-2', name: 'Shahrukh Khan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-5', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 7029435242', expertise: ['General'] },
      { id: 'emp-delhi-health_sanitation-3', name: 'Rajat Sharma', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-6', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 9792628915', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-delhi-water_works-1', name: 'Bharat Makwana', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-7', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 2328561525', expertise: ['General'] },
      { id: 'emp-delhi-water_works-2', name: 'Pooja Hegde', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-8', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 5521095725', expertise: ['General'] },
      { id: 'emp-delhi-water_works-3', name: 'Amitabh Bachan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-9', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 7809538514', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-delhi-drainage-1', name: 'Ketan Chawda', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-10', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 9526116795', expertise: ['General'] },
      { id: 'emp-delhi-drainage-2', name: 'Priya Verma', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-11', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 1204466042', expertise: ['General'] },
      { id: 'emp-delhi-drainage-3', name: 'Shakti Kapoor', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-12', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 6068458286', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-delhi-electricity-1', name: 'Yash', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-13', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 5739861806', expertise: ['General'] },
      { id: 'emp-delhi-electricity-2', name: 'Priyanka Chopra', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-14', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 4207699395', expertise: ['General'] },
      { id: 'emp-delhi-electricity-3', name: 'Paresh Joshi', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-15', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 4326363905', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-delhi-encroachment-1', name: 'Sivakarthikeyan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-16', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 6393655595', expertise: ['General'] },
      { id: 'emp-delhi-encroachment-2', name: 'Kiara Advani', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-17', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 5647291958', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-delhi-fire_safety-1', name: 'Sudeep', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-18', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 3599471182', expertise: ['General'] },
      { id: 'emp-delhi-fire_safety-2', name: 'Harish Dave', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-19', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 6331424453', expertise: ['General'] },
    ],
  },
  rajkot: {
    pwd: [
      { id: 'emp-rajkot-pwd-1', name: 'Ali Fazal', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-20', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 1462115551', expertise: ['General'] },
      { id: 'emp-rajkot-pwd-2', name: 'Bhumi Pednekar', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-21', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 3765705175', expertise: ['General'] },
      { id: 'emp-rajkot-pwd-3', name: 'Jhanvi Kapoor', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-22', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 6586210215', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-rajkot-health_sanitation-1', name: 'Tushar Trivedi', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-23', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 6360828452', expertise: ['General'] },
      { id: 'emp-rajkot-health_sanitation-2', name: 'Ankita Lokhande', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-24', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 2279377754', expertise: ['General'] },
      { id: 'emp-rajkot-health_sanitation-3', name: 'Siddharth Rao', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-25', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 7695366400', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-rajkot-water_works-1', name: 'Vikram', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-26', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 8290334079', expertise: ['General'] },
      { id: 'emp-rajkot-water_works-2', name: 'Paresh Rawal', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-27', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 4964890657', expertise: ['General'] },
      { id: 'emp-rajkot-water_works-3', name: 'Rasika Dugal', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-28', defaultStatus: 'DISPATCHED', completionRate: '91%', phone: '+91 9187214800', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-rajkot-drainage-1', name: 'Shweta Tripathi', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-29', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 5890485210', expertise: ['General'] },
      { id: 'emp-rajkot-drainage-2', name: 'Ayushmann Khurrana', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-30', defaultStatus: 'DISPATCHED', completionRate: '98%', phone: '+91 3358524484', expertise: ['General'] },
      { id: 'emp-rajkot-drainage-3', name: 'Gulshan Grover', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-31', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 7751326331', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-rajkot-electricity-1', name: 'Sanjay Dave', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-32', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 6320629582', expertise: ['General'] },
      { id: 'emp-rajkot-electricity-2', name: 'Prem Chopra', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-33', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 4580850458', expertise: ['General'] },
      { id: 'emp-rajkot-electricity-3', name: 'Ishaan Khatter', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-34', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 9187263633', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-rajkot-encroachment-1', name: 'Kulbhushan Kharbanda', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-35', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 2231047918', expertise: ['General'] },
      { id: 'emp-rajkot-encroachment-2', name: 'Bhupendra Chauhan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-36', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 5413954447', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-rajkot-fire_safety-1', name: 'Mahesh Reddy', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-37', defaultStatus: 'DISPATCHED', completionRate: '90%', phone: '+91 7122664926', expertise: ['General'] },
      { id: 'emp-rajkot-fire_safety-2', name: 'Ritesh Vala', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-38', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 4313536242', expertise: ['General'] },
    ],
  },
  surat: {
    pwd: [
      { id: 'emp-surat-pwd-1', name: 'Vijay Sethupathi', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-39', defaultStatus: 'DISPATCHED', completionRate: '83%', phone: '+91 3488342371', expertise: ['General'] },
      { id: 'emp-surat-pwd-2', name: 'Om Puri', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-40', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 3436835295', expertise: ['General'] },
      { id: 'emp-surat-pwd-3', name: 'Nitin Jadeja', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-41', defaultStatus: 'DISPATCHED', completionRate: '83%', phone: '+91 5659466877', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-surat-health_sanitation-1', name: 'Nivin Pauly', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-42', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 2432156288', expertise: ['General'] },
      { id: 'emp-surat-health_sanitation-2', name: 'Ranjeet', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-43', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 2496251755', expertise: ['General'] },
      { id: 'emp-surat-health_sanitation-3', name: 'Pran', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-44', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 5044453889', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-surat-water_works-1', name: 'Ranveer Singh', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-45', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 4408136507', expertise: ['General'] },
      { id: 'emp-surat-water_works-2', name: 'Amrit Parmar', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-46', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 1041643146', expertise: ['General'] },
      { id: 'emp-surat-water_works-3', name: 'Darshan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-47', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 3471959558', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-surat-drainage-1', name: 'Vijay', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-48', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 3696688360', expertise: ['General'] },
      { id: 'emp-surat-drainage-2', name: 'Amrish Puri', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-49', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 7189099844', expertise: ['General'] },
      { id: 'emp-surat-drainage-3', name: 'Tiger Shroff', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-50', defaultStatus: 'DISPATCHED', completionRate: '83%', phone: '+91 5513485080', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-surat-electricity-1', name: 'Bablu Prasad', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-51', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 2928803176', expertise: ['General'] },
      { id: 'emp-surat-electricity-2', name: 'Puneeth Rajkumar', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-52', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 3009152490', expertise: ['General'] },
      { id: 'emp-surat-electricity-3', name: 'Katrina Kaif', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-53', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 9621756224', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-surat-encroachment-1', name: 'Vinod Gupta', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-54', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 6018372413', expertise: ['General'] },
      { id: 'emp-surat-encroachment-2', name: 'Ravi Prakash', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-55', defaultStatus: 'DISPATCHED', completionRate: '98%', phone: '+91 5111449933', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-surat-fire_safety-1', name: 'Simbu', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-56', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 4603475365', expertise: ['General'] },
      { id: 'emp-surat-fire_safety-2', name: 'Prithviraj', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-57', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 7767475485', expertise: ['General'] },
    ],
  },
  ahmedabad: {
    pwd: [
      { id: 'emp-ahmedabad-pwd-1', name: 'Sandeep Sharma', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-58', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 9595260560', expertise: ['General'] },
      { id: 'emp-ahmedabad-pwd-2', name: 'Ajit', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-59', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 3929800546', expertise: ['General'] },
      { id: 'emp-ahmedabad-pwd-3', name: 'Mohit Desai', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-60', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 3153320085', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-ahmedabad-health_sanitation-1', name: 'Shraddha Kapoor', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-61', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 9577481871', expertise: ['General'] },
      { id: 'emp-ahmedabad-health_sanitation-2', name: 'Shatrughan Sinha', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-62', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 3446218260', expertise: ['General'] },
      { id: 'emp-ahmedabad-health_sanitation-3', name: 'Divyendu Sharma', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-63', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 8136416926', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-ahmedabad-water_works-1', name: 'Boman Irani', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-64', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 2888598111', expertise: ['General'] },
      { id: 'emp-ahmedabad-water_works-2', name: 'Sara Ali Khan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-65', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 7725573472', expertise: ['General'] },
      { id: 'emp-ahmedabad-water_works-3', name: 'Rajinikanth', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-66', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 4796217178', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-ahmedabad-drainage-1', name: 'Vikram Singh', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-67', defaultStatus: 'DISPATCHED', completionRate: '99%', phone: '+91 8608938009', expertise: ['General'] },
      { id: 'emp-ahmedabad-drainage-2', name: 'Deepak Joshi', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-68', defaultStatus: 'DISPATCHED', completionRate: '84%', phone: '+91 7872804543', expertise: ['General'] },
      { id: 'emp-ahmedabad-drainage-3', name: 'Ranbir Kapoor', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-69', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 9699715788', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-ahmedabad-electricity-1', name: 'Suriya', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-70', defaultStatus: 'DISPATCHED', completionRate: '80%', phone: '+91 9884023480', expertise: ['General'] },
      { id: 'emp-ahmedabad-electricity-2', name: 'Kader Khan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-71', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 1209910940', expertise: ['General'] },
      { id: 'emp-ahmedabad-electricity-3', name: 'Nawazuddin Siddiqui', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-72', defaultStatus: 'DISPATCHED', completionRate: '93%', phone: '+91 6999674574', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-ahmedabad-encroachment-1', name: 'Kamal Haasan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-73', defaultStatus: 'DISPATCHED', completionRate: '81%', phone: '+91 9393774946', expertise: ['General'] },
      { id: 'emp-ahmedabad-encroachment-2', name: 'Deva Solanki', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-74', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 4422478501', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-ahmedabad-fire_safety-1', name: 'Jignesh Patel', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-75', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 4473837422', expertise: ['General'] },
      { id: 'emp-ahmedabad-fire_safety-2', name: 'Amit Chawla', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-76', defaultStatus: 'DISPATCHED', completionRate: '84%', phone: '+91 8357151810', expertise: ['General'] },
    ],
  },
  pune: {
    pwd: [
      { id: 'emp-pune-pwd-1', name: 'Riya Sen', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-77', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 4408871432', expertise: ['General'] },
      { id: 'emp-pune-pwd-2', name: 'Sohan Prasad', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-78', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 1378999951', expertise: ['General'] },
      { id: 'emp-pune-pwd-3', name: 'Kartik Aaryan', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-79', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 7554509256', expertise: ['General'] },
    ],
    health_sanitation: [
      { id: 'emp-pune-health_sanitation-1', name: 'Vikas Dubey', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-80', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 2716035329', expertise: ['General'] },
      { id: 'emp-pune-health_sanitation-2', name: 'Mammootty', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-81', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 2786534008', expertise: ['General'] },
      { id: 'emp-pune-health_sanitation-3', name: 'Haresh Bhai', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-82', defaultStatus: 'DISPATCHED', completionRate: '86%', phone: '+91 1686506496', expertise: ['General'] },
    ],
    water_works: [
      { id: 'emp-pune-water_works-1', name: 'Rajesh Solanki', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-83', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 4214445117', expertise: ['General'] },
      { id: 'emp-pune-water_works-2', name: 'Arjan Kher', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-84', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 4106231187', expertise: ['General'] },
      { id: 'emp-pune-water_works-3', name: 'Ramesh Koli', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-85', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 1688149510', expertise: ['General'] },
    ],
    drainage: [
      { id: 'emp-pune-drainage-1', name: 'Nishant Tiwari', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-86', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 5843064456', expertise: ['General'] },
      { id: 'emp-pune-drainage-2', name: 'Rajkummar Rao', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-87', defaultStatus: 'DISPATCHED', completionRate: '90%', phone: '+91 1394235373', expertise: ['General'] },
      { id: 'emp-pune-drainage-3', name: 'Balakrishna', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-88', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 2050204665', expertise: ['General'] },
    ],
    electricity: [
      { id: 'emp-pune-electricity-1', name: 'Bharat Gohil', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-89', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 1909716668', expertise: ['General'] },
      { id: 'emp-pune-electricity-2', name: 'Upendra', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-90', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 9811826171', expertise: ['General'] },
      { id: 'emp-pune-electricity-3', name: 'Gaurav Sen', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-91', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 2907135007', expertise: ['General'] },
    ],
    encroachment: [
      { id: 'emp-pune-encroachment-1', name: 'Chiranjeevi', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-92', defaultStatus: 'DISPATCHED', completionRate: '90%', phone: '+91 1917615026', expertise: ['General'] },
      { id: 'emp-pune-encroachment-2', name: 'Tovino Thomas', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-93', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 3374396082', expertise: ['General'] },
    ],
    fire_safety: [
      { id: 'emp-pune-fire_safety-1', name: 'Jayesh Rathod', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-94', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 2052109959', expertise: ['General'] },
      { id: 'emp-pune-fire_safety-2', name: 'Venkatesh', title: 'Field Volunteer', avatar: 'https://i.pravatar.cc/150?u=emp-95', defaultStatus: 'DISPATCHED', completionRate: '82%', phone: '+91 1670693962', expertise: ['General'] },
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
