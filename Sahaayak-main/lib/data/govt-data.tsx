import React from 'react';
import {
  Milestone, Sparkles, Droplets, Filter, Zap,
  ShieldAlert, Flame, Globe
} from 'lucide-react';

// 🗺️ Shared City Coordinates used across alerts, dashboard, and map pages
export const CITY_COORDINATES: Record<string, [number, number]> = {
  Delhi: [28.6139, 77.2090],
  'Connaught Place': [28.6315, 77.2167],
  ITO: [28.6276, 77.2411],
  'Karol Bagh': [28.6510, 77.1903],
  Rajkot: [22.3039, 70.8022],
  'Kalavad Road': [22.2904, 70.7749],
  'University Road': [22.2982, 70.7766],
  '150ft Ring Road': [22.2858, 70.7816]
};

// 🏢 Municipal Department Configurations
export const ALL_DEPARTMENTS: Record<string, any[]> = {
  delhi: [
    { id: 'pwd', name: 'PWD Roads', worker: 'Rajesh Kumar', title: 'Senior PWD Director', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-001', defaultLatency: '1.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'health_sanitation', name: 'Sanitation', worker: 'Anil Mehta', title: 'Chief Sanitation Commissioner', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-002', defaultLatency: '2.5 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'water_works', name: 'Water Works', worker: 'Sanjay Dave', title: 'Senior Water Works Director', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-003', defaultLatency: '1.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'drainage', name: 'Sewerage & Drainage', worker: 'Bablu Prasad', title: 'Super Sewerage Superintendent', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-004', defaultLatency: '3.1 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'electricity', name: 'Power & Grid', worker: 'Suresh Solanki', title: 'Grid Chief Commissioner', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-005', defaultLatency: '0.9 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'encroachment', name: 'Encroachment', worker: 'Bharat Gohil', title: 'Senior Encroachment Director', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-006', defaultLatency: '4.0 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'fire_safety', name: 'Fire Safety', worker: 'Deva Solanki', title: 'Chief Fire Officer (CFO)', avatar: 'https://i.pravatar.cc/150?u=demo-govt-worker-007', defaultLatency: '0.2 hours', health: 'STABLE', statusColor: 'bg-emerald-500' }
  ],
  rajkot: [
    { id: 'rmc_roads', name: 'RMC Roads Dept', worker: 'Haresh Bhai', title: 'Roads Commissioner', avatar: 'https://i.pravatar.cc/150?u=rajkot-1', defaultLatency: '1.5 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'rmc_solid_waste', name: 'Solid Waste Management', worker: 'Jignesh Patel', title: 'Head of SWM', avatar: 'https://i.pravatar.cc/150?u=rajkot-2', defaultLatency: '2.1 hours', health: 'HIGH LOAD', statusColor: 'bg-amber-500' },
    { id: 'rmc_water', name: 'Water Distribution', worker: 'Kanti Bhai', title: 'Water Valve Director', avatar: 'https://i.pravatar.cc/150?u=rajkot-3', defaultLatency: '0.8 hours', health: 'STABLE', statusColor: 'bg-emerald-500' },
    { id: 'rmc_drainage', name: 'Underground Drainage', worker: 'Mansukh Rabari', title: 'Drainage Chief', avatar: 'https://i.pravatar.cc/150?u=rajkot-4', defaultLatency: '4.5 hours', health: 'CRITICAL', statusColor: 'bg-rose-500' },
    { id: 'pgvcl', name: 'PGVCL Power', worker: 'Nitin Jadeja', title: 'Zonal Engineer', avatar: 'https://i.pravatar.cc/150?u=rajkot-5', defaultLatency: '1.1 hours', health: 'STABLE', statusColor: 'bg-emerald-500' }
  ]
};

// 🎨 Department Icon Resolver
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

// 👥 Field Technicians per Department
export const ALL_DEPARTMENT_EMPLOYEES: Record<string, Record<string, any[]>> = {
  delhi: {
    pwd: [
      { id: 'emp-pwd-1', name: 'Jayesh Rathod', title: 'Asphalt Maintenance Lead', avatar: 'https://i.pravatar.cc/150?u=emp-pwd-1', defaultStatus: 'DISPATCHED', completionRate: '92%', phone: '+91 94280 12345', expertise: ['Pothole Repair', 'Asphalt Laying', 'Road Maintenance'] },
      { id: 'emp-pwd-2', name: 'Amrit Parmar', title: 'Road Maintenance Assistant', avatar: 'https://i.pravatar.cc/150?u=emp-pwd-2', defaultStatus: 'STANDBY', completionRate: '88%', phone: '+91 94280 67890', expertise: ['Debris Clearing', 'Signage Repair'] },
      { id: 'emp-pwd-3', name: 'Sandeep Sharma', title: 'Heavy Machinery Operator', avatar: 'https://i.pravatar.cc/150?u=emp-pwd-3', defaultStatus: 'STANDBY', completionRate: '95%', phone: '+91 94280 11111', expertise: ['Bulldozer Operation', 'Excavation', 'Tree Removal'] },
    ],
    health_sanitation: [
      { id: 'emp-san-1', name: 'Ramesh Koli', title: 'Ward 7 Sanitation Inspector', avatar: 'https://i.pravatar.cc/150?u=emp-san-1', defaultStatus: 'DISPATCHED', completionRate: '85%', phone: '+91 94281 12345', expertise: ['Waste Management', 'Dengue Fogging'] },
      { id: 'emp-san-2', name: 'Vinod Gupta', title: 'Bio-Hazard Specialist', avatar: 'https://i.pravatar.cc/150?u=emp-san-2', defaultStatus: 'STANDBY', completionRate: '90%', phone: '+91 94281 67890', expertise: ['Chemical Spill Cleanup', 'Bio-Hazard Disposal'] },
      { id: 'emp-san-3', name: 'Kavita Singh', title: 'Public Health Coordinator', avatar: 'https://i.pravatar.cc/150?u=emp-san-3', defaultStatus: 'STANDBY', completionRate: '93%', phone: '+91 94281 22222', expertise: ['Disease Control', 'Sanitation Audits'] },
    ],
    water_works: [
      { id: 'emp-water-1', name: 'Tushar Trivedi', title: 'Pipeline Field Assistant', avatar: 'https://i.pravatar.cc/150?u=emp-water-1', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 94282 12345', expertise: ['Pipe Leakage', 'Valve Maintenance'] },
      { id: 'emp-water-2', name: 'Mohit Desai', title: 'Pumping Station Engineer', avatar: 'https://i.pravatar.cc/150?u=emp-water-2', defaultStatus: 'STANDBY', completionRate: '94%', phone: '+91 94282 67890', expertise: ['High-Pressure Pumps', 'Water Pressure Routing'] },
      { id: 'emp-water-3', name: 'Priya Verma', title: 'Water Quality Tester', avatar: 'https://i.pravatar.cc/150?u=emp-water-3', defaultStatus: 'STANDBY', completionRate: '97%', phone: '+91 94282 33333', expertise: ['Contamination Check', 'Chlorination'] },
    ],
    drainage: [
      { id: 'emp-drain-1', name: 'Sohan Prasad', title: 'Sewer Jetting Operator', avatar: 'https://i.pravatar.cc/150?u=emp-drain-1', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 94283 12345', expertise: ['Sewer Blockage', 'Jetting Machine'] },
      { id: 'emp-drain-2', name: 'Lalit Kumar', title: 'Drainage Inspector', avatar: 'https://i.pravatar.cc/150?u=emp-drain-2', defaultStatus: 'STANDBY', completionRate: '82%', phone: '+91 94283 67890', expertise: ['Stormwater Drains', 'Waterlogging'] },
      { id: 'emp-drain-3', name: 'Deepak Joshi', title: 'Underground Mapping Technician', avatar: 'https://i.pravatar.cc/150?u=emp-drain-3', defaultStatus: 'STANDBY', completionRate: '91%', phone: '+91 94283 44444', expertise: ['GPR Scanning', 'Sewer Leak Detection'] },
    ],
    electricity: [
      { id: 'emp-elec-1', name: 'Vijay Parmar', title: 'High Voltage Lineman', avatar: 'https://i.pravatar.cc/150?u=emp-elec-1', defaultStatus: 'DISPATCHED', completionRate: '96%', phone: '+91 94284 12345', expertise: ['Power Failure', 'Transformer Repair'] },
      { id: 'emp-elec-2', name: 'Amit Chawla', title: 'Streetlight Technician', avatar: 'https://i.pravatar.cc/150?u=emp-elec-2', defaultStatus: 'STANDBY', completionRate: '88%', phone: '+91 94284 67890', expertise: ['Streetlight Repair', 'Pole Replacement'] },
      { id: 'emp-elec-3', name: 'Ravi Prakash', title: 'Grid Monitoring Specialist', avatar: 'https://i.pravatar.cc/150?u=emp-elec-3', defaultStatus: 'STANDBY', completionRate: '99%', phone: '+91 94284 55555', expertise: ['Substation Routing', 'Load Balancing'] },
    ],
    encroachment: [
      { id: 'emp-enc-1', name: 'Ketan Chawda', title: 'Field Demolition Officer', avatar: 'https://i.pravatar.cc/150?u=emp-enc-1', defaultStatus: 'DISPATCHED', completionRate: '90%', phone: '+91 94285 12345', expertise: ['Illegal Structures', 'Demolition'] },
      { id: 'emp-enc-2', name: 'Sunil Dutt', title: 'Eviction Coordinator', avatar: 'https://i.pravatar.cc/150?u=emp-enc-2', defaultStatus: 'STANDBY', completionRate: '85%', phone: '+91 94285 67890', expertise: ['Crowd Control', 'Eviction Notices'] },
      { id: 'emp-enc-3', name: 'Vikram Singh', title: 'Zoning Inspector', avatar: 'https://i.pravatar.cc/150?u=emp-enc-3', defaultStatus: 'STANDBY', completionRate: '92%', phone: '+91 94285 66666', expertise: ['Commercial Zoning', 'Illegal Dumps'] },
    ],
    fire_safety: [
      { id: 'emp-fire-1', name: 'Arjan Kher', title: 'Senior Fire Rescue Lead', avatar: 'https://i.pravatar.cc/150?u=emp-fire-1', defaultStatus: 'STANDBY', completionRate: '98%', phone: '+91 94286 12345', expertise: ['Building Fire', 'Search and Rescue'] },
      { id: 'emp-fire-2', name: 'Mahesh Reddy', title: 'Chemical Fire Specialist', avatar: 'https://i.pravatar.cc/150?u=emp-fire-2', defaultStatus: 'STANDBY', completionRate: '95%', phone: '+91 94286 67890', expertise: ['Industrial Fire', 'Foam Extinguishing'] },
      { id: 'emp-fire-3', name: 'Rahul Bose', title: 'Paramedic Firefighter', avatar: 'https://i.pravatar.cc/150?u=emp-fire-3', defaultStatus: 'DISPATCHED', completionRate: '94%', phone: '+91 94286 77777', expertise: ['First Aid', 'Burn Treatment'] },
    ]
  },
  rajkot: {
    rmc_roads: [
      { id: 'emp-raj-roads-1', name: 'Bhupendra Chauhan', title: 'Patchwork Lead', avatar: 'https://i.pravatar.cc/150?u=raj-r-1', defaultStatus: 'DISPATCHED', completionRate: '89%', phone: '+91 90000 11111', expertise: ['Pothole Patching', 'Asphalt'] },
      { id: 'emp-raj-roads-2', name: 'Kamlesh Vadher', title: 'Road Surveyor', avatar: 'https://i.pravatar.cc/150?u=raj-r-2', defaultStatus: 'STANDBY', completionRate: '84%', phone: '+91 90000 11112', expertise: ['Damage Assessment', 'Traffic Re-routing'] },
      { id: 'emp-raj-roads-3', name: 'Dinesh Rathod', title: 'Signage Technician', avatar: 'https://i.pravatar.cc/150?u=raj-r-3', defaultStatus: 'STANDBY', completionRate: '96%', phone: '+91 90000 11113', expertise: ['Traffic Lights', 'Road Signs'] }
    ],
    rmc_solid_waste: [
      { id: 'emp-raj-swm-1', name: 'Mukesh Chudasama', title: 'Garbage Collection Driver', avatar: 'https://i.pravatar.cc/150?u=raj-s-1', defaultStatus: 'STANDBY', completionRate: '81%', phone: '+91 90000 22222', expertise: ['Dumpster Collection', 'Route Navigation'] },
      { id: 'emp-raj-swm-2', name: 'Nilesh Vaghela', title: 'Landfill Manager', avatar: 'https://i.pravatar.cc/150?u=raj-s-2', defaultStatus: 'DISPATCHED', completionRate: '88%', phone: '+91 90000 22223', expertise: ['Waste Sorting', 'Incineration'] },
      { id: 'emp-raj-swm-3', name: 'Ashok Parmar', title: 'Recycling Coordinator', avatar: 'https://i.pravatar.cc/150?u=raj-s-3', defaultStatus: 'STANDBY', completionRate: '91%', phone: '+91 90000 22224', expertise: ['Plastic Waste', 'E-Waste'] }
    ],
    rmc_water: [
      { id: 'emp-raj-water-1', name: 'Bharat Makwana', title: 'Aji Dam Operator', avatar: 'https://i.pravatar.cc/150?u=raj-w-1', defaultStatus: 'DISPATCHED', completionRate: '95%', phone: '+91 90000 33333', expertise: ['Dam Gates', 'Water Supply Valves'] },
      { id: 'emp-raj-water-2', name: 'Paresh Joshi', title: 'Residential Pipeline Tech', avatar: 'https://i.pravatar.cc/150?u=raj-w-2', defaultStatus: 'STANDBY', completionRate: '90%', phone: '+91 90000 33334', expertise: ['Residential Leaks', 'Meter Checking'] },
      { id: 'emp-raj-water-3', name: 'Harish Dave', title: 'Reservoir Maintenance', avatar: 'https://i.pravatar.cc/150?u=raj-w-3', defaultStatus: 'STANDBY', completionRate: '89%', phone: '+91 90000 33335', expertise: ['Filtration Systems', 'Algae Control'] }
    ],
    rmc_drainage: [
      { id: 'emp-raj-drain-1', name: 'Ritesh Vala', title: 'Sewer Inspector', avatar: 'https://i.pravatar.cc/150?u=raj-d-1', defaultStatus: 'STANDBY', completionRate: '82%', phone: '+91 90000 44444', expertise: ['Sewer Overflows', 'Manhole Inspection'] },
      { id: 'emp-raj-drain-2', name: 'Chetan Zala', title: 'Pump Station Tech', avatar: 'https://i.pravatar.cc/150?u=raj-d-2', defaultStatus: 'DISPATCHED', completionRate: '87%', phone: '+91 90000 44445', expertise: ['Drainage Pumps', 'Flooding Control'] },
      { id: 'emp-raj-drain-3', name: 'Mitesh Patel', title: 'Gutter Cleaning Crew Lead', avatar: 'https://i.pravatar.cc/150?u=raj-d-3', defaultStatus: 'STANDBY', completionRate: '93%', phone: '+91 90000 44446', expertise: ['Open Gutters', 'Debris Clearing'] }
    ],
    pgvcl: [
      { id: 'emp-raj-pgvcl-1', name: 'Arvind Vaghela', title: 'Feeder Technician', avatar: 'https://i.pravatar.cc/150?u=raj-p-1', defaultStatus: 'DISPATCHED', completionRate: '97%', phone: '+91 90000 55555', expertise: ['Grid Faults', 'Transformer Blowouts'] },
      { id: 'emp-raj-pgvcl-2', name: 'Sanjay Chudasama', title: 'Meter Reader & Tech', avatar: 'https://i.pravatar.cc/150?u=raj-p-2', defaultStatus: 'STANDBY', completionRate: '86%', phone: '+91 90000 55556', expertise: ['Short Circuits', 'Residential Outages'] },
      { id: 'emp-raj-pgvcl-3', name: 'Rajesh Solanki', title: 'Substation Engineer', avatar: 'https://i.pravatar.cc/150?u=raj-p-3', defaultStatus: 'STANDBY', completionRate: '99%', phone: '+91 90000 55557', expertise: ['Substation Load', 'High Tension Lines'] }
    ]
  }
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
