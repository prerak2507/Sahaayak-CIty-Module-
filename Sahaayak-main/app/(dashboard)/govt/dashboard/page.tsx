'use client';
import React, { useState, useEffect } from 'react';
import { 
  Building2, Users, FileBarChart, ShieldCheck, 
  AlertTriangle, Map as MapIcon, ArrowRight, Zap,
  Radio, Settings, ShieldAlert, Cpu, Check,
  UserCheck, Shield, ChevronDown, ChevronRight, X, RefreshCw, Send, MapPin,
  Activity, Wifi, Bell, Terminal, Sliders, Search, Volume2, Sparkles, Globe, Columns3,
  Milestone, Droplets, Filter, Flame
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db } from '@/lib/firebase/config';
import { collection, onSnapshot, doc, updateDoc, setDoc } from 'firebase/firestore';
import { useAuthStore } from '@/stores/authStore';
import dynamic from 'next/dynamic';
import { CITY_COORDINATES, DEPARTMENTS, getDeptIcon, DEPARTMENT_EMPLOYEES } from '@/lib/data/govt-data';

const MapContainer = dynamic(() => import('react-leaflet').then(mod => mod.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import('react-leaflet').then(mod => mod.TileLayer), { ssr: false });

// DEPARTMENTS, DEPARTMENT_EMPLOYEES, getDeptIcon, CITY_COORDINATES imported from @/lib/data/govt-data

export const initialCityData = {
  Ahmedabad: [
    { id: 'w1', name: 'Ward 1 Satellite', open: 4, red: 1, amber: 1, green: 2, sla: 94, top: 'Streetlight outage near Sarkhej-Gandhinagar Highway' },
    { id: 'w2', name: 'Ward 2 Bodakdev', open: 11, red: 5, amber: 4, green: 2, sla: 61, top: 'Sewage overflow on 100 Feet Road — 3 days unresolved' },
    { id: 'w3', name: 'Ward 3 Maninagar', open: 7, red: 2, amber: 3, green: 2, sla: 78, top: 'Pothole cluster near railway crossing — reported 9 times' },
    { id: 'w4', name: 'Ward 4 Naroda', open: 14, red: 8, amber: 4, green: 2, sla: 43, top: 'Illegal dumping near industrial area — satellite flagged' },
    { id: 'w5', name: 'Ward 5 Vejalpur', open: 3, red: 0, amber: 1, green: 2, sla: 97, top: 'Park maintenance request — benches broken' },
    { id: 'w6', name: 'Ward 6 Prahladnagar', open: 8, red: 4, amber: 3, green: 1, sla: 72, top: 'Drain blockage before monsoon — flood risk detected' }
  ],
  Rajkot: [
    { id: 'r1', name: 'Ward A Mavdi', open: 3, red: 0, amber: 1, green: 2, sla: 96, top: 'Water pressure drop near Mavdi Circle main valve' },
    { id: 'r2', name: 'Ward B Amin Marg', open: 9, red: 4, amber: 3, green: 2, sla: 68, top: 'Drainage blockage behind crystal mall complex' },
    { id: 'r3', name: 'Ward C Kalavad Road', open: 6, red: 2, amber: 2, green: 2, sla: 84, top: 'Streetlight cluster failure near Kotecha Chowk' },
    { id: 'r4', name: 'Ward D Yagnik Road', open: 12, red: 6, amber: 4, green: 2, sla: 50, top: 'Pothole cluster reported near Imperial palace hotel' },
    { id: 'r5', name: 'Ward E Kotecha', open: 2, red: 0, amber: 0, green: 2, sla: 98, top: 'Garbage bins replacement request near girls high school' },
    { id: 'r6', name: 'Ward F Nana Mava', open: 5, red: 1, amber: 2, green: 2, sla: 88, top: 'Illegal debris dumping reported on Nana Mava bypass' }
  ],
  Surat: [
    { id: 's1', name: 'Ward 1 Adajan', open: 5, red: 1, amber: 2, green: 2, sla: 92, top: 'Minor gas pipe check near Star Bazaar crossroads' },
    { id: 's2', name: 'Ward 2 Vesu', open: 10, red: 5, amber: 3, green: 2, sla: 65, top: 'Garbage dump near public garden main entrance' },
    { id: 's3', name: 'Ward 3 Varachha', open: 8, red: 3, amber: 3, green: 2, sla: 75, top: 'Asphalt crumbling near Varachha railway bypass' },
    { id: 's4', name: 'Ward 4 Katargam', open: 13, red: 7, amber: 4, green: 2, sla: 48, top: 'Water pipeline leakage reported in cluster GIDC' },
    { id: 's5', name: 'Ward 5 Athwa', open: 3, red: 0, amber: 1, green: 2, sla: 97, top: 'Park maintenance and benches broken' },
    { id: 's6', name: 'Ward 6 Dindoli', open: 6, red: 2, amber: 2, green: 2, sla: 80, top: 'Drain blockage near low lying residential sectors' }
  ],
  Vadodara: [
    { id: 'v1', name: 'Ward A Alkapuri', open: 4, red: 1, amber: 1, green: 2, sla: 93, top: 'Streetlight outage near Sayajiganj underpass' },
    { id: 'v2', name: 'Ward B Sayajiganj', open: 11, red: 5, amber: 4, green: 2, sla: 60, top: 'Sewage overflow on main road — 2 days unresolved' },
    { id: 'v3', name: 'Ward C Akota', open: 7, red: 2, amber: 3, green: 2, sla: 81, top: 'Potholes cluster near Akota Bridge access loop' },
    { id: 'v4', name: 'Ward D Gotri', open: 12, red: 7, amber: 3, green: 2, sla: 52, top: 'Illegal debris dump near new corporate towers' },
    { id: 'v5', name: 'Ward E Fatehgunj', open: 2, red: 0, amber: 1, green: 1, sla: 98, top: 'Garbage bin overflow near university gate' },
    { id: 'v6', name: 'Ward F Makarpura', open: 8, red: 3, amber: 3, green: 2, sla: 73, top: 'Pipeline leakage in Makarpura GIDC Sector 3' }
  ],
  Gandhinagar: [
    { id: 'g1', name: 'Sector 21 Node', open: 3, red: 0, amber: 1, green: 2, sla: 97, top: 'Minor water pipe seepage near Sector 21 market' },
    { id: 'g2', name: 'Sector 11 Node', open: 8, red: 3, amber: 3, green: 2, sla: 74, top: 'Drainage line check near Sachivalaya Gate 4' },
    { id: 'g3', name: 'Sector 7 Node', open: 5, red: 1, amber: 2, green: 2, sla: 89, top: 'Streetlight flickering complaints near sector park' },
    { id: 'g4', name: 'Sector 24 Node', open: 10, red: 5, amber: 3, green: 2, sla: 62, top: 'Road surface patch repairs needed on Sector 24 access' },
    { id: 'g5', name: 'Sector 30 Node', open: 2, red: 0, amber: 0, green: 2, sla: 99, top: 'Minor foliage cleanup requested near Sector 30' },
    { id: 'g6', name: 'Sector 2 Node', open: 4, red: 1, amber: 2, green: 1, sla: 91, top: 'Garbage dump clearance near community hall entrance' }
  ]
};

const wardIssues: Record<string, Array<{ id: string; title: string; category: string; severity: 'high' | 'medium' | 'low'; time: string; status: string }>> = {
  'Ward 1 Satellite': [
    { id: 'iss-s1', title: 'Streetlight outage near Sarkhej-Gandhinagar Highway', category: 'Streetlights', severity: 'medium', time: '14 hours open', status: 'In Progress' },
    { id: 'iss-s2', title: 'Pothole on secondary bypass road', category: 'Roads', severity: 'low', time: '2 days open', status: 'Open' },
    { id: 'iss-s3', title: 'Garbage dump near public school entrance', category: 'Waste Management', severity: 'high', time: '6 hours open', status: 'Dispatched' }
  ],
  'Ward 2 Bodakdev': [
    { id: 'iss-b1', title: 'Sewage overflow on 100 Feet Road — 3 days unresolved', category: 'Drains', severity: 'high', time: '3 days open', status: 'Open' },
    { id: 'iss-b2', title: 'Major leakage in main water feed pipeline', category: 'Water Supply', severity: 'high', time: '24 hours open', status: 'In Progress' },
    { id: 'iss-b3', title: 'Streetlight feeder line short circuit on SG Road', category: 'Streetlights', severity: 'medium', time: '5 days open', status: 'Open' },
    { id: 'iss-b4', title: 'Encroachment of illegal commercial stalls on footpath', category: 'Roads', severity: 'high', time: '4 days open', status: 'Open' }
  ],
  'Ward 3 Maninagar': [
    { id: 'iss-m1', title: 'Pothole cluster near railway crossing — reported 9 times', category: 'Roads', severity: 'high', time: '6 days open', status: 'Open' },
    { id: 'iss-m2', title: 'Drain overflow causing street muddy water build-up', category: 'Drains', severity: 'medium', time: '18 hours open', status: 'Dispatched' }
  ],
  'Ward 4 Naroda': [
    { id: 'iss-n1', title: 'Illegal dumping near industrial area — satellite flagged', category: 'Waste Management', severity: 'high', time: '4 days open', status: 'Open' },
    { id: 'iss-n2', title: 'Water contamination supply issues in residential block B', category: 'Water Supply', severity: 'high', time: '3 days open', status: 'Open' },
    { id: 'iss-n3', title: 'Drain backup near GIDC industrial estate gates', category: 'Drains', severity: 'medium', time: '2 days open', status: 'In Progress' }
  ],
  'Ward 5 Vejalpur': [
    { id: 'iss-v1', title: 'Park maintenance request — benches broken', category: 'Roads', severity: 'low', time: '4 days open', status: 'Open' },
    { id: 'iss-v2', title: 'Garbage bins overflow in public community center parking lot', category: 'Waste Management', severity: 'medium', time: '12 hours open', status: 'Dispatched' }
  ],
  'Ward 6 Prahladnagar': [
    { id: 'iss-p1', title: 'Drain blockage before monsoon — flood risk detected', category: 'Drains', severity: 'high', time: '3 days open', status: 'Open' },
    { id: 'iss-p2', title: 'Illegal parking blocking fire hydrant access', category: 'Roads', severity: 'medium', time: '6 hours open', status: 'Open' },
    { id: 'iss-p3', title: 'Pothole cluster near Prahladnagar Crossroads — 2 vehicles damaged', category: 'Roads', severity: 'high', time: '1 day open', status: 'Open' }
  ]
};

export default function Page() {
  const { user } = useAuthStore();
  const [allGovtNeeds, setAllGovtNeeds] = useState<any[]>([]);
  const [globalBroadcastMessage, setGlobalBroadcastMessage] = useState('');
  const [isSyncingNodes, setIsSyncingNodes] = useState(false);
  const [stats, setStats] = useState({ ngos: 0, volunteers: 0 });
  const [systemLogs, setSystemLogs] = useState<Array<{ time: string; text: string; category: string }>>([]);
  const [liveTelemetry, setLiveTelemetry] = useState<Record<string, any>>({});

  // Wards and City configurations inside dashboard Page
  const [selectedCity, setSelectedCity] = useState('Ahmedabad');
  const [selectedWard, setSelectedWard] = useState<string | null>(null);
  const [isSlideOpen, setIsSlideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  // 🛰️ Google Earth Engine Spatial AI Audit state variables
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditData, setAuditData] = useState<{
    ward_status: string;
    green_cover_estimate_percent: number;
    high_risk_zones_identified: number;
    primary_observation: string;
    recommended_rmc_action: string;
  } | null>(null);
  const [auditError, setAuditError] = useState<string | null>(null);

  const [cityWards, setCityWards] = useState<Record<string, Array<{ id: string; name: string; open: number; red: number; amber: number; green: number; sla: number; top: string }>>>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sahaayak_city_wards');
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error(e);
        }
      }
    }
    return initialCityData;
  });

  useEffect(() => {
    localStorage.setItem('sahaayak_city_wards', JSON.stringify(cityWards));
  }, [cityWards]);

  const currentWards = cityWards[selectedCity as keyof typeof cityWards] || cityWards['Ahmedabad'];

  const [editingWard, setEditingWard] = useState<any | null>(null);
  const [editOpen, setEditOpen] = useState(0);
  const [editRed, setEditRed] = useState(0);
  const [editAmber, setEditAmber] = useState(0);
  const [editGreen, setEditGreen] = useState(0);
  const [editSla, setEditSla] = useState(0);
  const [editTop, setEditTop] = useState('');

  useEffect(() => {
    if (editingWard) {
      setEditOpen(editingWard.open);
      setEditRed(editingWard.red);
      setEditAmber(editingWard.amber);
      setEditGreen(editingWard.green);
      setEditSla(editingWard.sla);
      setEditTop(editingWard.top);
    }
  }, [editingWard]);

  const handleSaveWard = () => {
    if (!editingWard) return;
    const updated = {
      ...editingWard,
      open: editOpen,
      red: editRed,
      amber: editAmber,
      green: editGreen,
      sla: editSla,
      top: editTop
    };

    setCityWards(prev => {
      const list = prev[selectedCity as keyof typeof prev] || [];
      const updatedList = list.map(w => w.id === editingWard.id ? updated : w);
      const newCityWards = {
        ...prev,
        [selectedCity]: updatedList
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('sahaayak_city_wards', JSON.stringify(newCityWards));
      }
      return newCityWards;
    });

    setEditingWard(null);
    toast.success(`Updated ${editingWard.name} successfully!`, { icon: '📝' });
  };

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'crew_telemetry'), (snapshot) => {
      const data: any = {};
      snapshot.forEach(docSnap => {
        data[docSnap.id] = docSnap.data();
      });
      setLiveTelemetry(data);
    });
    return () => unsub();
  }, []);

  const getInitialLogs = () => {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    return [
      { time: timeStr, text: "System Boot: RMC Command Node Active.", category: "system" },
      { time: timeStr, text: "AI Router synchronized with Firestore needs stream.", category: "ai" },
      { time: timeStr, text: "All 7 departmental telemetry bridges established.", category: "network" }
    ];
  };

  // Initialize logs on mount
  useEffect(() => {
    setSystemLogs(getInitialLogs());
  }, []);

  const addSystemLog = (text: string, category = "info") => {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, '0');
    const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    setSystemLogs(prev => [{ time, text, category }, ...prev].slice(0, 30));
  };

  const handleRunSpatialAudit = async () => {
    setIsAuditing(true);
    setAuditError(null);
    addSystemLog("Initializing Gemini 2.5 Flash Vision for spatial audit...", "ai");
    toast.loading("Analyzing Google Earth Engine satellite imagery...", { id: "audit-toast" });

    try {
      const response = await fetch('/api/ai/spatial-audit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error("Spatial audit server-side failed.");
      }

      const data = await response.json();
      setAuditData(data);
      addSystemLog(`Spatial Audit Completed: Green Cover - ${data.green_cover_estimate_percent}%, High Risk Zones: ${data.high_risk_zones_identified}`, "system");
      toast.success("Spatial environmental audit report generated!", { id: "audit-toast", icon: "🛰️" });
    } catch (err: any) {
      console.error(err);
      setAuditError("Failed to establish server-side telemetry bridge.");
      toast.error("Spatial audit failed. Try again.", { id: "audit-toast" });
    } finally {
      setIsAuditing(false);
    }
  };

  // Sync basic statistics
  useEffect(() => {
    const unsubNgos = onSnapshot(collection(db, 'ngos'), (snap) => {
      setStats(prev => ({ ...prev, ngos: snap.docs.filter(d => d.data().verification_status === 'verified').length }));
    });

    const unsubVolunteers = onSnapshot(collection(db, 'volunteers'), (snap) => {
      setStats(prev => ({ ...prev, volunteers: snap.size }));
    });

    const unsubNeeds = onSnapshot(collection(db, 'needs'), (snap) => {
      try {
        const list = snap.docs.map(doc => {
          const data = doc.data();
          let createdAt = data.created_at;
          if (createdAt && typeof createdAt.toDate === 'function') {
            createdAt = createdAt.toDate().toISOString();
          } else if (!createdAt) {
            createdAt = new Date().toISOString();
          }
          return { id: doc.id, ...data, created_at: createdAt };
        }).filter((n: any) => n.category === 'government');
        setAllGovtNeeds(list);
      } catch (err) {
        console.error("Firestore needs load error: ", err);
      }
    });

    return () => {
      unsubNgos();
      unsubVolunteers();
      unsubNeeds();
    };
  }, []);

  // Deploy global command directive
  const handleDeployGlobalBroadcast = async () => {
    if (!globalBroadcastMessage.trim()) return;
    addSystemLog(`CENTRAL DIRECTIVE BROADCAST: "${globalBroadcastMessage}"`, 'broadcast');
    
    try {
      const bRef = doc(collection(db, 'broadcasts'));
      await setDoc(bRef, {
        id: bRef.id,
        message: `📢 [Municipal Central Directive]: ${globalBroadcastMessage.trim()}`,
        active: true,
        timestamp: new Date()
      });

      const departmentHeadIds = [
        'demo-govt-worker-001', 'demo-govt-worker-002', 'demo-govt-worker-003',
        'demo-govt-worker-004', 'demo-govt-worker-005', 'demo-govt-worker-006',
        'demo-govt-worker-007'
      ];

      for (const headId of departmentHeadIds) {
        const notifRef = doc(collection(db, 'notifications'));
        await setDoc(notifRef, {
          id: notifRef.id,
          user_id: headId,
          text: `🚨 [Municipal Central Directive]: ${globalBroadcastMessage.trim()}`,
          type: 'CRITICAL',
          is_read: false,
          created_at: new Date().toISOString()
        });
      }

      toast.success('Central directive broadcasted to all HOD channels!', { icon: '📣' });
      setGlobalBroadcastMessage('');
    } catch (e) {
      console.error(e);
      toast.error('Failed to dispatch global directive.');
    }
  };

  // Autonomous AI Node Workload Optimizer
  const handleSyncNodesWithAI = async () => {
    if (isSyncingNodes) return;
    setIsSyncingNodes(true);
    addSystemLog("AI Workload Optimizer initiated...", "ai");
    
    toast.loading("Analyzing active incident channels and workload maps...", { id: "sync-toast" });
    
    setTimeout(() => {
      toast.loading("Querying standby crew geodetic positions...", { id: "sync-toast" });
    }, 700);

    setTimeout(async () => {
      let dispatchCount = 0;
      try {
        const unassignedTasks = allGovtNeeds.filter(need => !need.assigned_worker_name);
        
        for (const task of unassignedTasks) {
          const deptId = task.assigned_department;
          if (deptId && DEPARTMENT_EMPLOYEES[deptId]) {
            const crew = DEPARTMENT_EMPLOYEES[deptId];
            const crewWorkloads = crew.map(member => {
              const activeCount = allGovtNeeds.filter(n => n.assigned_worker_name === member.name).length;
              return { member, activeCount };
            });
            crewWorkloads.sort((a, b) => a.activeCount - b.activeCount);
            
            const bestMatch = crewWorkloads[0]?.member;
            if (bestMatch) {
              const needRef = doc(db, 'needs', task.id);
              await updateDoc(needRef, {
                assigned_worker_name: bestMatch.name,
                assigned_worker_title: bestMatch.title,
                assigned_worker_avatar: bestMatch.avatar,
                status: 'dispatched',
                routing_reason: `Autonomously matched to Senior Specialist ${bestMatch.name} (${bestMatch.title}) by RMC AI Command Optimizer.`
              });
              
              addSystemLog(`AI Route: Dispatched task "${task.title.slice(0, 15)}..." to ${bestMatch.name}`, 'dispatch');
              dispatchCount++;
            }
          }
        }
      } catch (err) {
        console.error(err);
      }

      setIsSyncingNodes(false);
      toast.success(
        dispatchCount > 0 
          ? `Optimization Complete! Route-matched ${dispatchCount} pending incidents to optimal crew.`
          : "Optimization Complete! Standby crew workloads fully balanced.",
        { id: "sync-toast", icon: "🤖" }
      );
      addSystemLog(`Command Grid optimized. Dispatched ${dispatchCount} tasks.`, "system");
    }, 1600);
  };

  const handleAssignTaskToEmployee = async (needId: string, workerName: string, workerTitle: string, workerAvatar: string) => {
    try {
      const needRef = doc(db, 'needs', needId);
      await updateDoc(needRef, {
        assigned_worker_name: workerName,
        assigned_worker_title: workerTitle,
        assigned_worker_avatar: workerAvatar,
        status: 'dispatched',
        routing_reason: `Officially dispatched to Senior technician ${workerName} by Command switcher override.`
      });
      
      const taskObj = allGovtNeeds.find(n => n.id === needId);
      addSystemLog(`Command Dispatch: "${taskObj?.title?.slice(0,15)}..." assigned to ${workerName}`, "dispatch");
      toast.success(`Task successfully routed to ${workerName}!`, { icon: '🚚' });
    } catch (err) {
      console.error(err);
      toast.error("Failed to assign task in Firestore.");
    }
  };

  // Resolve task trigger for field technicians
  const handleResolveTask = async (needId: string) => {
    try {
      const needRef = doc(db, 'needs', needId);
      await updateDoc(needRef, {
        status: 'completed',
        completed_at: new Date().toISOString(),
        routing_reason: `Resolved on-site by Field Crew Technician ${user?.full_name}. Verified by geodetic location.`
      });
      toast.success("Incident successfully completed! Telemetry closed.", { icon: '✅' });
    } catch (e) {
      console.error(e);
      toast.error("Failed to update status.");
    }
  };

  const handleUpdateLiveStatus = async (status: string) => {
    if (!user) return;
    try {
      const docRef = doc(db, 'crew_telemetry', user.id);
      await setDoc(docRef, {
        id: user.id,
        name: user.full_name,
        role: 'govt_employee',
        department: user.department || 'pwd',
        status: status,
        lat: liveTelemetry[user.id]?.lat || 22.2904,
        lng: liveTelemetry[user.id]?.lng || 70.7749,
        landmark: liveTelemetry[user.id]?.landmark || 'Kalavad Road',
        updated_at: new Date().toISOString()
      }, { merge: true });
      addSystemLog(`Field Crew Status Update: ${user.full_name} is now ${status}`, 'status');
      toast.success(`Live telemetry status updated to ${status}!`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to sync live status.");
    }
  };

  const handleUpdateLiveGPS = async (landmark: string, lat: number, lng: number) => {
    if (!user) return;
    try {
      const docRef = doc(db, 'crew_telemetry', user.id);
      await setDoc(docRef, {
        id: user.id,
        name: user.full_name,
        role: 'govt_employee',
        department: user.department || 'pwd',
        status: liveTelemetry[user.id]?.status || 'DISPATCHED',
        lat: lat,
        lng: lng,
        landmark: landmark,
        updated_at: new Date().toISOString()
      }, { merge: true });
      addSystemLog(`GPS Telemetry Lock: ${user.full_name} moved to ${landmark}`, 'gps');
      toast.success(`GPS Location Synced: ${landmark}`, { icon: '📡' });
    } catch (err) {
      console.error(err);
      toast.error("Failed to sync GPS telemetry.");
    }
  };

  if (!user) return null;

   // ━━━ 1. FIELD EMPLOYEE / TECHNICIAN DASHBOARD ━━━
  if (user.role === 'govt_employee') {
    const myTasks = allGovtNeeds.filter(task => 
      task.assigned_worker_name === user.full_name || 
      task.secondary_worker_name === user.full_name
    );
    const completedTasks = myTasks.filter(t => t.status === 'completed');
    const activeTasks = myTasks.filter(t => t.status !== 'completed');

    // Get live status & coordinates from Firestore crew_telemetry
    const myTelemetry = liveTelemetry[user.id] || {
      status: 'STANDBY',
      landmark: 'Kalavad Road',
      lat: 22.2904,
      lng: 70.7749
    };

    return (
      <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
        
        {/* Field Worker Header Card */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-slate-950 border border-slate-900 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-transparent pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <img src={user.profile_image || "https://i.pravatar.cc/150?u=tech"} className="w-20 h-20 rounded-2xl object-cover border-2 border-emerald-500 shadow-lg" />
            <div>
              <span className="text-[9px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-1 bg-emerald-950/40 border border-emerald-900/50 px-2.5 py-0.5 rounded-full w-max">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> Live Telemetry Feed
              </span>
              <h1 className="text-3xl font-extrabold text-white tracking-tight font-mukta">{user.full_name}</h1>
              <p className="text-xs text-slate-400">
                {(user as any).title || 'Senior Crew Specialist'} • <span className="uppercase text-emerald-300 font-extrabold">{user.department?.replace('_', ' ')} Dept</span>
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-slate-900 px-5 py-3.5 rounded-2xl border border-slate-800 text-center min-w-[90px]">
              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Active Jobs</p>
              <h3 className="text-2xl font-black text-emerald-400 font-mukta">{activeTasks.length}</h3>
            </div>
            <div className="bg-slate-900 px-5 py-3.5 rounded-2xl border border-slate-800 text-center min-w-[90px]">
              <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Resolved Jobs</p>
              <h3 className="text-2xl font-black text-blue-400 font-mukta">{completedTasks.length}</h3>
            </div>
          </div>
        </div>

        {/* Dynamic GPS Surveillance & Status Simulator */}
        <div className="bg-white border border-slate-200 rounded-[2.5rem] p-6 shadow-md grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-6 space-y-4">
            <div>
              <span className="text-[9px] font-mono text-blue-600 font-extrabold uppercase tracking-widest flex items-center gap-1">
                📡 Transmitter Core
              </span>
              <h3 className="text-lg font-black font-mukta text-slate-800 mt-1">
                Live Status & GPS Simulation Panel
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Simulate your status and physical location grid locks. Updates will instantly reflect on HOD decks and Commissioner's GIS Leaflet Map in real-time.
              </p>
            </div>

            {/* Status updates */}
            <div className="space-y-2">
              <label className="text-[9.5px] font-black text-slate-400 uppercase tracking-wider block">Operational Status:</label>
              <div className="flex gap-2">
                {['STANDBY', 'DISPATCHED', 'ON LEAVE'].map((st) => {
                  const isActive = myTelemetry.status === st;
                  return (
                    <button
                      key={st}
                      onClick={() => handleUpdateLiveStatus(st)}
                      className={`flex-1 py-2 px-3 rounded-xl text-[9px] font-black tracking-wider transition-all border uppercase ${
                        isActive 
                          ? st === 'STANDBY' ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm' :
                            st === 'DISPATCHED' ? 'bg-amber-600 border-amber-500 text-white shadow-sm' :
                            'bg-red-655 border-red-500 text-white shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                      }`}
                    >
                      {st === 'STANDBY' ? '🟢 Standby' : st === 'DISPATCHED' ? '🟡 Dispatched' : '🔴 On Leave'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="md:col-span-6 bg-slate-950 p-6 rounded-3xl border border-slate-900 space-y-4 text-white">
            <div className="flex justify-between items-center pb-2.5 border-b border-slate-850">
              <span className="text-[9px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest">
                GPS Transmitter Loop
              </span>
              <span className="text-[8px] font-mono text-slate-500">BEACON_ID: {user.id.toUpperCase()}</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Active Geodetic Node:</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <MapPin size={11} className="text-emerald-500 animate-bounce" />
                  {myTelemetry.landmark || 'Rajkot Center'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-semibold">Coordinate Vectors:</span>
                <span className="text-slate-200 font-mono font-bold">
                  {myTelemetry.lat ? `${myTelemetry.lat.toFixed(4)}° N, ${myTelemetry.lng?.toFixed(4)}° E` : '22.3000° N, 70.7800° E'}
                </span>
              </div>
            </div>

            {/* Location selector buttons */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block">Simulate Geodetic Relocation:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { name: 'Kalavad Road', lat: 22.2904, lng: 70.7749 },
                  { name: 'University Road', lat: 22.2929, lng: 70.7687 },
                  { name: 'Yagnik Road', lat: 22.2996, lng: 70.7974 },
                  { name: 'Madhapar Junction', lat: 22.3278, lng: 70.7831 }
                ].map((loc) => {
                  const isCurrent = myTelemetry.landmark === loc.name;
                  return (
                    <button
                      key={loc.name}
                      onClick={() => handleUpdateLiveGPS(loc.name, loc.lat, loc.lng)}
                      className={`py-1.5 px-2 rounded-lg text-[8px] font-black transition-all border text-center ${
                        isCurrent 
                          ? 'bg-emerald-950/80 border-emerald-500 text-emerald-400' 
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      📍 {loc.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* List of assignments */}
        <div className="space-y-4">
          <h3 className="font-extrabold font-mukta text-xl text-slate-850 flex items-center gap-2">
            📡 Live Incident Dispatches Assigned To You ({activeTasks.length})
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeTasks.map((task) => {
              const isCritical = task.urgency_score >= 8;
              return (
                <div key={task.id} className="bg-white border border-slate-200 rounded-[2rem] p-6 shadow-md relative overflow-hidden flex flex-col justify-between space-y-4 group">
                  <div className={`absolute top-0 left-0 w-1.5 h-full ${isCritical ? 'bg-red-500 animate-pulse' : 'bg-emerald-500'}`} />
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <span className={`text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md ${
                        isCritical ? 'bg-red-50 text-red-650 border border-red-100' : 'bg-emerald-50 text-emerald-750 border border-emerald-100'
                      }`}>
                        {isCritical ? '🚨 CRITICAL DISPATCH' : '🟢 ASSIGNED JOB'}
                      </span>
                      <span className="text-[8px] font-mono text-slate-400">ID: {task.id.slice(0, 8)}</span>
                    </div>
                    
                    <h4 className="text-base font-extrabold text-slate-800 transition-colors group-hover:text-blue-650">{task.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{task.description}</p>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl space-y-1.5 text-[10px] font-mono">
                    <p className="flex justify-between">
                      <span className="text-slate-500 font-bold">📍 Landmark Target:</span>
                      <span className="text-slate-800 font-bold">{task.landmark || 'Rajkot Central Grid'}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-slate-500">🗺️ Target Coordinates:</span>
                      <span className="text-slate-800 font-bold">{task.latitude ? `${task.latitude.toFixed(4)}° N, ${task.longitude?.toFixed(4)}° E` : '22.3000° N, 70.7800° E'}</span>
                    </p>
                  </div>

                  {task.routing_reason && (
                    <div className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl">
                      <span className="text-[7.5px] font-mono text-slate-500 uppercase block mb-0.5">⚙️ RMC Dispatch Guidance</span>
                      <p className="text-[9.5px] text-slate-650 italic leading-relaxed">{task.routing_reason}</p>
                    </div>
                  )}

                  <button
                    onClick={() => handleResolveTask(task.id)}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md active:scale-95"
                  >
                    <Check size={13} /> Complete & Close Telemetry
                  </button>
                </div>
              );
            })}

            {activeTasks.length === 0 && (
              <div className="col-span-2 py-16 text-center border-2 border-dashed border-slate-200 rounded-[2.5rem] bg-slate-50">
                <ShieldCheck className="text-slate-300 mx-auto mb-2 animate-bounce" size={36} />
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">No Active Dispatch Tasks</h4>
                <p className="text-[10px] text-slate-500 mt-1">All assigned incidents are resolved. Standby mode active.</p>
              </div>
            )}
          </div>
        </div>

        {/* Resolved assignments log */}
        {completedTasks.length > 0 && (
          <div className="space-y-4">
            <h3 className="font-extrabold font-mukta text-slate-800 text-sm uppercase tracking-wider">
              ✅ Resolved Task Logs ({completedTasks.length})
            </h3>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
              {completedTasks.map((t) => (
                <div key={t.id} className="flex justify-between items-center py-2.5 border-b border-slate-200 last:border-0 text-xs">
                  <span className="text-slate-700 font-bold">{t.title}</span>
                  <span className="text-[8px] font-mono bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100 uppercase font-black">RESOLVED NOMINAL</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    );
  }

  // ━━━ 2. DEPARTMENT HOD DASHBOARD ━━━
  if (user.role === 'govt_worker') {
    const deptId = user.department || 'pwd';
    const deptName = DEPARTMENTS.find(d => d.id === deptId)?.name || 'Department';
    
    // Filter tasks under HOD department (including secondary collaborations)
    const deptTasks = allGovtNeeds.filter(task => task.assigned_department === deptId || task.secondary_department === deptId);
    const unassignedTasks = deptTasks.filter(task => !task.assigned_worker_name);
    const activeCrew = DEPARTMENT_EMPLOYEES[deptId] || [];

    return (
      <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
        
        {/* HOD Header Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-100 p-6 rounded-[2.5rem] border border-slate-200/80 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-2xl shadow-sm">
              {deptId === 'pwd' ? '🛣️' : deptId === 'health_sanitation' ? '🧹' : '🚰'}
            </div>
            <div>
              <span className="text-[9px] font-mono text-blue-600 font-extrabold uppercase tracking-widest flex items-center gap-1">
                🟢 Operations Deck • {deptName}
              </span>
              <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight mt-0.5">{user.full_name}</h1>
              <p className="text-xs text-slate-500">Department Head Console</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Active Crew</p>
              <h3 className="text-xl font-bold text-slate-800">{activeCrew.length} Technicians</h3>
            </div>
            <div className="bg-white px-4 py-2.5 rounded-xl border border-slate-200">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Total Channel Tasks</p>
              <h3 className="text-xl font-bold text-slate-800">{deptTasks.length} Logged</h3>
            </div>
          </div>
        </div>

        {/* Multi column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Departmental Crew Telemetry */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold font-mukta text-slate-800 flex items-center gap-2">
              👷 Live Roster Telemetry
            </h3>
            
            <div className="space-y-4">
              {activeCrew.map((emp) => {
                const assignedJobCount = deptTasks.filter(t => t.assigned_worker_name === emp.name && t.status !== 'completed').length;
                const empLive = liveTelemetry[emp.id] || { status: emp.defaultStatus, landmark: 'Kalavad Road' };
                return (
                  <div key={emp.id} className="flex justify-between items-center p-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-xs">
                    <div className="flex items-center gap-2.5">
                      <img src={emp.avatar} className="w-10 h-10 rounded-xl object-cover border border-slate-200" />
                      <div>
                        <p className="font-bold text-slate-850">{emp.name}</p>
                        <p className="text-[8.5px] text-slate-400 mt-0.5">{emp.title}</p>
                        <p className="text-[8.5px] text-emerald-600 font-extrabold flex items-center gap-0.5 mt-0.5">
                          📍 {empLive.landmark}
                        </p>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded-md uppercase border ${
                        empLive.status === 'STANDBY' ? 'bg-emerald-50 text-emerald-605 border-emerald-100' :
                        empLive.status === 'DISPATCHED' ? 'bg-amber-50 text-amber-600 border-amber-100 animate-pulse' :
                        'bg-red-50 text-red-650 border-red-105'
                      }`}>
                        {empLive.status}
                      </span>
                      <p className="text-[8px] font-mono text-slate-400 mt-1">{emp.phone}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Departmental Incident Feed */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-[2rem] p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold font-mukta text-slate-800 flex items-center gap-2">
              🚨 Active Departmental Tasks ({deptTasks.filter(t => t.status !== 'completed').length})
            </h3>
            
            <div className="space-y-4 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
              {deptTasks.filter(t => t.status !== 'completed').map((task) => {
                const isHigh = task.urgency_score >= 8;
                return (
                  <div key={task.id} className={`p-4 rounded-2xl border transition-all ${isHigh ? 'bg-red-50/50 border-red-200' : 'bg-slate-50/60 border-slate-150'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className={`text-[7.5px] font-mono font-black uppercase px-2 py-0.5 rounded border ${
                          isHigh ? 'text-red-400 bg-red-950/30 border-red-900/50' : 'text-blue-400 bg-blue-950/30 border-blue-900/50'
                        }`}>
                          {isHigh ? '🚨 CRITICAL' : '🟢 STABLE'}
                        </span>
                        <h4 className="font-extrabold text-slate-800 text-sm mt-1">{task.title}</h4>
                      </div>
                      <span className="text-[8px] font-mono text-slate-400">Landmark: {task.landmark}</span>
                    </div>
                    
                    <p className="text-[10px] text-slate-500 leading-snug mt-1.5">{task.description}</p>
                    
                    <div className="mt-3 pt-3 border-t border-slate-200/50 flex justify-between items-center text-xs">
                      <span className="text-[8.5px] text-slate-400 font-bold">DISPATCHED TO:</span>
                      
                      <select 
                        value={task.assigned_worker_name || ''}
                        onChange={(e) => {
                          const selectEmp = activeCrew.find(emp => emp.name === e.target.value);
                          if (selectEmp) {
                            handleAssignTaskToEmployee(task.id, selectEmp.name, selectEmp.title, selectEmp.avatar);
                          }
                        }}
                        className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-1 rounded-lg text-[9px] font-black focus:outline-none focus:ring-1 cursor-pointer"
                      >
                        <option value="" disabled>⚠️ Select Crew</option>
                        {activeCrew.map(emp => (
                          <option key={emp.id} value={emp.name}>{emp.name}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-2 bg-slate-950 text-emerald-400 text-[9px] font-mono p-2 rounded-xl">
                      Status: {task.assigned_worker_name ? `Dispatched to ${task.assigned_worker_name}` : 'Awaiting manual crew override'}
                    </div>
                  </div>
                );
              })}

              {deptTasks.filter(t => t.status !== 'completed').length === 0 && (
                <div className="py-12 text-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                  <ShieldCheck size={28} className="text-slate-350 mx-auto mb-1.5" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No active department incidents</p>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    );
  }

  // ━━━ 3. EXECUTIVE COMMISSIONER (RMC HEAD) DASHBOARD ━━━
  const reportsCount = allGovtNeeds.length;
  const alertsCount = allGovtNeeds.filter(n => (n.urgency_score || 0) >= 8).length;

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      
      {/* ========================================================================= */}
      {/* OPERATIONS COMMAND SUITE HEADER PANEL (DARK-MODE THEMED FOR ULTIMATE UX) */}
      {/* ========================================================================= */}
      <div className="bg-slate-950 border border-slate-900 p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden text-white mb-8">
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:16px_16px] opacity-10" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <span className="text-[9px] font-black text-blue-400 tracking-[0.25em] bg-blue-950/60 border border-blue-900/60 px-3 py-1 rounded-full uppercase flex items-center gap-1.5 w-max">
              <Radio size={12} className="text-blue-400 animate-pulse" /> RMC Operations Command Suite
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-mukta mt-2">
              CivicPulse — Government Operations Dashboard
            </h1>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed">
              Real-time civic intelligence console for Chief Municipal Executive Commissioner, Dr. Kavita Patel
            </p>
          </div>

          <div className="flex gap-4 items-center self-end md:self-auto">
            <div className="space-y-1 text-right">
              <span className="text-[8.5px] font-black text-slate-500 uppercase tracking-wider block">Target City Node</span>
              <div className="relative">
                <select 
                  value={selectedCity} 
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="bg-slate-900 border border-slate-800 text-blue-400 font-extrabold text-xs px-4 py-2.5 rounded-xl appearance-none pr-8 cursor-pointer focus:outline-none focus:border-blue-500 transition-colors"
                >
                  <option value="Ahmedabad">Ahmedabad Hub</option>
                  <option value="Rajkot">Rajkot RMC</option>
                  <option value="Surat">Surat Hub</option>
                  <option value="Vadodara">Vadodara Hub</option>
                  <option value="Gandhinagar">Gandhinagar Hub</option>
                </select>
                <ChevronDown size={14} className="text-blue-400 absolute right-3 top-3.5 pointer-events-none" />
              </div>
            </div>

            {/* AI Sync Workload Balancing Button inside the Premium Header */}
            <button 
              onClick={handleSyncNodesWithAI}
              disabled={isSyncingNodes}
              className={`px-4 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-[0.12em] flex items-center gap-1.5 transition-all active:scale-95 shadow-lg border self-end h-[36px] ${
                isSyncingNodes 
                  ? 'bg-slate-800 text-white cursor-not-allowed border-slate-700' 
                  : 'bg-blue-600 hover:bg-blue-750 text-white border-blue-500/20'
              }`}
            >
              <RefreshCw size={12} className={`${isSyncingNodes ? 'animate-spin' : ''}`} />
              {isSyncingNodes ? 'Syncing...' : 'Sync AI'}
            </button>

            <div className="bg-slate-900 border border-slate-850 px-4 py-2 rounded-xl text-center flex items-center gap-2 h-[36px] self-end">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-black">Synced</span>
            </div>
          </div>
        </div>
      </div>

      {/* KPI STATS CARD ROW */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-32 shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-15"><Building2 size={64} style={{ color: '#60a5fa' }} /></div>
          <span className="text-[10px] font-black tracking-[0.2em] uppercase" style={{ color: '#94a3b8' }}>Registered NGOs</span>
          <h2 className="text-4xl font-black font-mukta" style={{ color: '#60a5fa' }}>{stats.ngos}</h2>
          <span className="text-[8px] font-mono uppercase tracking-widest" style={{ color: '#64748b' }}>Verified Partnerships</span>
        </div>
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-32 shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-15"><Users size={64} style={{ color: '#2dd4bf' }} /></div>
          <span className="text-[10px] font-black tracking-[0.2em] uppercase" style={{ color: '#94a3b8' }}>Active Volunteers</span>
          <h2 className="text-4xl font-black font-mukta" style={{ color: '#2dd4bf' }}>{stats.volunteers}</h2>
          <span className="text-[8px] font-mono uppercase tracking-widest" style={{ color: '#64748b' }}>Grids Registered</span>
        </div>
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-32 shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-15"><FileBarChart size={64} style={{ color: '#34d399' }} /></div>
          <span className="text-[10px] font-black tracking-[0.2em] uppercase" style={{ color: '#94a3b8' }}>Active Incidents</span>
          <h2 className="text-4xl font-black font-mukta" style={{ color: '#34d399' }}>{reportsCount}</h2>
          <span className="text-[8px] font-mono uppercase tracking-widest" style={{ color: '#64748b' }}>Citizen Reports Filed</span>
        </div>
        <div className="bg-slate-950 border border-slate-900 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between h-32 shadow-2xl">
          <div className="absolute top-0 right-0 p-4 opacity-15"><ShieldAlert size={64} style={{ color: '#f87171' }} /></div>
          <span className="text-[10px] font-black tracking-[0.2em] uppercase" style={{ color: '#f87171' }}>Priority Alerts</span>
          <h2 className="text-4xl font-black font-mukta" style={{ color: '#ef4444' }}>{alertsCount}</h2>
          <span className="text-[8px] font-mono uppercase tracking-widest" style={{ color: '#fca5a5' }}>Urgency Score &gt;= 8</span>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 🏢 COMMISSIONER WARD NODES MONITOR GRID */}
      {/* ========================================================================= */}
      <section className="bg-slate-950 border border-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-5 pointer-events-none" />
        
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-xl font-extrabold font-mukta text-white flex items-center gap-2">
              <Building2 size={20} className="text-blue-400" /> Municipal Ward Nodes — {selectedCity}
            </h2>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">
              Live operational health and Service Level Agreement status per ward node
            </p>
          </div>
          
          <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-850 px-3 py-1.5 rounded-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[8px] font-black text-slate-400 uppercase tracking-wider">Node Grid Health Stable</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentWards.map((ward) => (
            <div 
              key={ward.id}
              className="bg-slate-900/60 border border-slate-850 hover:border-blue-500/20 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-extrabold text-sm text-slate-200">{ward.name}</h3>
                  <span className={`text-2xl font-black ${ward.open < 5 ? 'text-emerald-400' : ward.open <= 10 ? 'text-amber-400' : 'text-rose-500'}`}>
                    {ward.open}
                  </span>
                </div>

                <div className="flex gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Severity:</span>
                  <div className="flex gap-1.5 items-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 flex items-center justify-center text-[7px] text-white font-black">{ward.red}</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 flex items-center justify-center text-[7px] text-white font-black">{ward.amber}</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 flex items-center justify-center text-[7px] text-white font-black">{ward.green}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-slate-400">
                    <span>SLA Compliance</span>
                    <span className={ward.sla < 60 ? 'text-rose-400' : 'text-blue-400'}>{ward.sla}%</span>
                  </div>
                  <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${ward.sla < 65 ? 'bg-rose-500' : 'bg-blue-500'}`} 
                      style={{ width: `${ward.sla}%` }} 
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/80">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Top Incident</p>
                  <p className="text-xs text-slate-300 font-semibold truncate mt-1">{ward.top}</p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button 
                  onClick={() => {
                    setSelectedWard(ward.name);
                    setIsSlideOpen(true);
                  }}
                  className="flex-1 py-2.5 bg-slate-950 hover:bg-blue-950 border border-slate-800 hover:border-blue-500/20 text-slate-300 hover:text-blue-400 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1"
                >
                  View Ward <ChevronRight size={14} />
                </button>
                <button 
                  onClick={() => setEditingWard(ward)}
                  className="px-3.5 py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white text-xs font-bold rounded-xl transition-all flex items-center justify-center"
                  title="Edit Ward Data"
                >
                  ✏️
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 🛰️ GOOGLE EARTH ENGINE SPATIAL ENVIRONMENTAL AI AUDIT SECTION */}
      {/* ========================================================================= */}
      <section className="bg-slate-950 border border-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-2xl">
        <style>{`
          @keyframes scan-line {
            0% { top: 0%; }
            50% { top: 100%; }
            100% { top: 0%; }
          }
          .animate-scan-line {
            animation: scan-line 4s linear infinite;
          }
        `}</style>
        
        <div className="absolute inset-0 bg-[radial-gradient(#3b82f6_0.5px,transparent_0.5px)] [background-size:24px_24px] opacity-5 pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <span className="text-[9px] font-mono text-emerald-400 font-extrabold uppercase tracking-widest flex items-center gap-1.5 mb-1 bg-emerald-950/40 border border-emerald-900/50 px-2.5 py-0.5 rounded-full w-max">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> EarthEngine Core v2.5
            </span>
            <h2 className="text-2xl font-extrabold font-mukta text-white flex items-center gap-2">
              <Globe size={22} className="text-emerald-400 animate-pulse" /> Google Earth Engine — Spatial AI Environmental Audit
            </h2>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">
              Live multispectral satellite evaluation of vegetation buffers, heat sinks, and ecological safety corridors
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2 bg-slate-900/60 border border-slate-850 px-3.5 py-2 rounded-xl">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-black">GEE Core Online</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left panel: Image container with scanning animation */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900/40 border border-slate-850 p-5 rounded-3xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none z-10" />
            
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800 shadow-inner bg-slate-950 z-0">
              <MapContainer 
                key={`${selectedCity}-${CITY_COORDINATES[selectedCity]?.[0]}`}
                center={CITY_COORDINATES[selectedCity] || [22.3039, 70.8022]} 
                zoom={13} 
                zoomControl={false}
                scrollWheelZoom={false}
                className="w-full h-full"
              >
                <TileLayer
                  attribution='&copy; Google Satellite'
                  url="https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&key=AIzaSyCn3DdnI_54i-9DQl77kBewgbka2-6jL1g"
                />
              </MapContainer>
              
              {/* Holographic targeting reticle HUD overlay */}
              <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
                <div className="relative w-28 h-28 border border-emerald-500/30 rounded-full flex items-center justify-center animate-pulse">
                  <div className="w-20 h-20 border-2 border-dashed border-emerald-400/40 rounded-full animate-spin [animation-duration:10s]"></div>
                  <div className="absolute w-2.5 h-2.5 bg-emerald-400 rounded-full shadow-[0_0_8px_#34d399]"></div>
                  {/* Crosshairs */}
                  <div className="absolute w-8 h-[1.5px] bg-emerald-400/60"></div>
                  <div className="absolute h-8 w-[1.5px] bg-emerald-400/60"></div>
                  
                  {/* Neon laser sweeps */}
                  {isAuditing && (
                    <div className="absolute w-full h-[2px] bg-emerald-400/80 shadow-[0_0_12px_#34d399] animate-bounce" />
                  )}
                </div>
              </div>
              
              {/* Status HUD grid lines overlay */}
              <div className="absolute inset-0 border border-emerald-500/10 pointer-events-none grid grid-cols-6 grid-rows-6 z-10" />
            </div>

            <div className="mt-4 flex justify-between items-center text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-350">
                <MapIcon size={12} className="text-slate-500" /> WARD_GRID: RAJKOT_RMC_v2
              </span>
              <span className="text-[10px] text-slate-500">ZOOM: L5_CANOPY</span>
            </div>
          </div>

          {/* Right panel: Controls & Glassmorphic AI results */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900/20 backdrop-blur-md border border-slate-850 p-6 rounded-3xl relative">
            {!isAuditing && !auditData ? (
              <div className="flex-1 flex flex-col justify-center items-center text-center p-8 space-y-6 animate-in fade-in duration-300">
                <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-3xl shadow-xl">
                  🛰️
                </div>
                <div className="space-y-2 max-w-md">
                  <h3 className="text-lg font-bold text-slate-200">Environmental Analytics Core Ready</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Trigger the Gemini 2.5 Flash Vision analyzer core to process raw multispectral visuals. Instantly generate a certified canopy, thermal heat-sink, and ecological safety audit report.
                  </p>
                </div>
                <button
                  onClick={handleRunSpatialAudit}
                  className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-2xl text-xs font-black uppercase tracking-[0.15em] flex items-center gap-2.5 transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <Sparkles size={14} className="text-white" /> Run Spatial Environmental Audit
                </button>
              </div>
            ) : isAuditing ? (
              <div className="flex-1 flex flex-col justify-center items-center text-center p-8 space-y-6 animate-in fade-in duration-300">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl border border-emerald-500/30 flex items-center justify-center bg-slate-900 shadow-xl">
                    <Cpu size={28} className="text-emerald-400 animate-pulse" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="text-base font-bold text-slate-100 animate-pulse">Running Spatial Audit...</h4>
                  <div className="flex flex-col gap-1 text-[11px] font-mono text-emerald-400/90 font-bold bg-slate-950/60 border border-slate-900 px-4 py-2.5 rounded-xl shadow-inner text-left max-w-sm mx-auto">
                    <span className="flex items-center gap-1.5"><span className="text-slate-650">{`>`}</span> Initializing Gemini 2.5 Flash Vision...</span>
                    <span className="flex items-center gap-1.5"><span className="text-slate-650">{`>`}</span> Analyzing Multispectral Data...</span>
                  </div>
                </div>

                <div className="w-48 h-1 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 rounded-full animate-pulse" style={{ width: '100%' }} />
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between space-y-6 animate-in fade-in zoom-in-98 duration-300">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Glassmorphic metric card 1 */}
                  <div className="bg-slate-950/60 border border-slate-850 p-4 rounded-2xl shadow-md">
                    <span className="text-[8px] font-black font-mono text-slate-500 uppercase tracking-widest block mb-1">
                      Canopy Density Evaluation
                    </span>
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-2xl font-black font-mukta text-emerald-400">
                        {auditData?.green_cover_estimate_percent}%
                      </h4>
                      <span className="text-[10px] text-slate-400 font-bold">Green Cover Estimate</span>
                    </div>
                    {/* Glowing progress line */}
                    <div className="h-1.5 bg-slate-900 rounded-full mt-2 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-600 to-teal-400 rounded-full shadow-[0_0_6px_rgba(52,211,153,0.5)]" 
                        style={{ width: `${auditData?.green_cover_estimate_percent}%` }} 
                      />
                    </div>
                  </div>

                  {/* Glassmorphic metric card 2 */}
                  <div className="bg-slate-950/60 border border-slate-850 p-4 rounded-2xl shadow-md">
                    <span className="text-[8px] font-black font-mono text-slate-500 uppercase tracking-widest block mb-1">
                      Thermal Risk Zones
                    </span>
                    <div className="flex items-baseline gap-2">
                      <h4 className="text-2xl font-black font-mukta text-rose-500 animate-pulse">
                        {auditData?.high_risk_zones_identified}
                      </h4>
                      <span className="text-[10px] text-slate-400 font-bold">Critical Heat Islands</span>
                    </div>
                    <p className="text-[9px] text-slate-500 font-medium font-sans mt-2">
                      Spikes exceeding district baseline averages.
                    </p>
                  </div>
                </div>

                {/* Ward Status Banner */}
                <div className="bg-slate-950/40 border border-slate-850 px-4 py-3 rounded-2xl flex justify-between items-center">
                  <div className="space-y-0.5 text-left">
                    <span className="text-[8px] font-black font-mono text-slate-500 uppercase tracking-widest block">
                      Region Assessment
                    </span>
                    <span className="text-xs font-bold text-slate-200">
                      {auditData?.ward_status}
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-black uppercase tracking-widest shrink-0">
                    🚨 RISK FLAG
                  </span>
                </div>

                {/* Textual Observations */}
                <div className="space-y-3 text-left">
                  <div className="bg-slate-950/30 border border-slate-900 p-4 rounded-2xl">
                    <span className="text-[8.5px] font-black font-mono text-slate-400 uppercase tracking-wider block mb-1">
                      🔍 Primary Geospatial Observation
                    </span>
                    <p className="text-[11.5px] text-slate-300 leading-relaxed font-medium">
                      {auditData?.primary_observation}
                    </p>
                  </div>

                  <div className="bg-blue-950/10 border border-blue-900/20 p-4 rounded-2xl">
                    <span className="text-[8.5px] font-black font-mono text-blue-400 uppercase tracking-wider block mb-1">
                      🛠️ Recommended RMC Action Directive
                    </span>
                    <p className="text-[11.5px] text-blue-300 leading-relaxed font-bold">
                      {auditData?.recommended_rmc_action}
                    </p>
                  </div>
                </div>

                {/* Re-run button & Edge Branding Footer */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-slate-900 text-left">
                  <button
                    onClick={handleRunSpatialAudit}
                    className="py-2.5 px-5 bg-slate-900 border border-slate-850 hover:border-emerald-500/20 text-slate-350 hover:text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all self-start active:scale-95 cursor-pointer"
                  >
                    🔄 Re-Run Spatial Audit
                  </button>

                  <div className="text-right text-[8.5px] font-mono text-slate-500 tracking-wider">
                    <span>Compute Layer: AMD EPYC™ Cloud Infrastructure | Edge Nodes: AMD Kria™ K26 SOM</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* OPERATIONS CONSOLE CONTAINER ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: GLOBAL COMMAND AUDIT STREAM */}
        <div className="lg:col-span-8 bg-slate-900/5 backdrop-blur-sm border border-slate-200 rounded-[2.5rem] p-8 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden bg-white">
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
               style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '15px 15px' }} />
          
          <div className="space-y-6 relative z-10 flex-1 flex flex-col justify-between">
            
            <div className="flex justify-between items-start border-b border-slate-100 pb-4">
              <div>
                <span className="text-[9px] font-mono text-blue-600 font-extrabold uppercase tracking-widest flex items-center gap-1">
                  <Activity size={10} className="text-blue-500 animate-pulse" /> COMMISSIONER BRIDGE ACTIVE
                </span>
                <h3 className="font-extrabold font-mukta text-xl text-slate-850 mt-1">Operations Control Console</h3>
                <p className="text-slate-500 text-xs mt-0.5">District Command overview. Broadcast emergency overrides to HOD channels or inspect real-time logs.</p>
              </div>
              <span className="text-[8px] font-mono text-slate-400 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md uppercase">
                NODE_BRIDGE: ONLINE
              </span>
            </div>

            {/* Smart AI insights */}
            <div className="p-4 bg-gradient-to-r from-blue-50/40 to-indigo-50/20 border border-blue-100 rounded-2xl shadow-sm space-y-2">
              <h4 className="text-xs font-black text-blue-900 flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles size={14} className="text-blue-600 animate-pulse" /> Smart AI Routing Insights
              </h4>
              <div className="text-[10px] text-slate-650 leading-relaxed font-medium space-y-1.5">
                <p className="flex items-start gap-1">
                  <span className="text-blue-500">•</span>
                  <span><b>AI Routing Prediction:</b> Severe water logging on University Road predicted. Recommend pre-positioning PWD asphalt lead.</span>
                </p>
                <p className="flex items-start gap-1">
                  <span className="text-blue-500">•</span>
                  <span><b>Sewer Alert:</b> Ward 7 drainage overflow is expanding. AI automatically routed backup technician to assist.</span>
                </p>
              </div>
            </div>

            {/* Global Broadcaster */}
            <div className="space-y-2.5">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <Volume2 size={13} className="text-blue-500" /> Broadcast Central Command Directive
              </label>
              <div className="flex gap-2">
                <input 
                  type="text"
                  value={globalBroadcastMessage}
                  onChange={(e) => setGlobalBroadcastMessage(e.target.value)}
                  placeholder="Type urgent directive override to dispatch to all Department HODs instantly..."
                  className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 bg-slate-55 text-xs focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all outline-none"
                />
                <button 
                  onClick={handleDeployGlobalBroadcast}
                  className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all active:scale-95 shadow-md"
                >
                  <Send size={12} /> Broadcast
                </button>
              </div>
            </div>

            {/* Audit log terminal */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-1">
                <Terminal size={12} className="text-slate-500" /> Real-time District Operations Audit Stream
              </label>
              <div className="h-32 rounded-2xl bg-slate-950 p-4 font-mono text-[9px] text-emerald-400 overflow-y-auto space-y-1 border border-slate-900 shadow-inner custom-scrollbar relative">
                {systemLogs.map((log, index) => (
                  <div key={index} className="flex gap-2 leading-relaxed animate-in slide-in-from-bottom-1 duration-100">
                    <span className="text-emerald-600/80">[{log.time}]</span>
                    <span className={`px-1 rounded text-[7px] font-bold ${
                      log.category === 'broadcast' ? 'bg-blue-900 text-blue-200' :
                      log.category === 'system' ? 'bg-slate-800 text-slate-350' :
                      log.category === 'dispatch' ? 'bg-amber-900 text-amber-200' :
                      log.category === 'gps' ? 'bg-purple-900 text-purple-200' :
                      log.category === 'status' ? 'bg-teal-900 text-teal-200' :
                      'bg-slate-900 text-emerald-500'
                    }`}>
                      {log.category.toUpperCase()}
                    </span>
                    <span className="text-emerald-350">{log.text}</span>
                  </div>
                ))}
                <div className="flex items-center gap-1 text-emerald-500/50 mt-1">
                  <span>rmc_head@central_command:~#</span>
                  <span className="w-1.5 h-3 bg-emerald-400 animate-pulse" />
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN: RMC SHORTCUTS & STATUS BEACONS */}
        <div className="lg:col-span-4 bg-slate-950 border border-slate-900 rounded-[2.5rem] p-8 shadow-2xl flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <span className="text-[10px] font-black tracking-[0.2em] uppercase flex items-center gap-1.5" style={{ color: '#60a5fa' }}>
              <Globe size={14} className="text-blue-400 animate-pulse" /> RMC NETWORK MATRIX
            </span>
            <h3 className="text-lg font-black font-mukta" style={{ color: '#ffffff' }}>Departmental Status Beacons</h3>
            
            <div className="space-y-3">
              {DEPARTMENTS.slice(0, 4).map((d) => (
                <div key={d.id} className="flex justify-between items-center py-2 border-b border-slate-850/60 text-slate-350 text-xs">
                  <div className="flex items-center gap-2.5">
                    {getDeptIcon(d.id)}
                    <span className="font-semibold text-slate-100">{d.name}</span>
                  </div>
                  <span className={`text-[8px] font-black px-2 py-0.5 rounded ${
                    d.health === 'CRITICAL' ? 'bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse' :
                    d.health === 'HIGH LOAD' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                    'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {d.health}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => window.location.href = '/govt/cockpit'}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
            >
              <Columns3 size={14} /> Access RMC Control Deck
            </button>
            <button 
              onClick={() => window.location.href = '/govt/map'}
              className="w-full py-3.5 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 rounded-2xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
            >
              <MapIcon size={14} /> Launch GIS Telemetry Map
            </button>
            <button 
              onClick={() => window.location.href = '/government'}
              className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl text-[10px] font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
            >
              <Shield size={14} /> Strategic Intelligence Console
            </button>
          </div>
        </div>

      </div>

      {/* DYNAMIC INTERACTIVE LIVE TASKFORCE FEED (FULL WIDTH) */}
      <div className="space-y-6">
        <div className="flex justify-between items-center border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-extrabold font-mukta text-2xl text-slate-800">Official Taskforce Feed</h3>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-0.5">Real-time citizen incident dispatch switchboard</p>
          </div>
          <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-emerald-100 shadow-sm animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> System Live
          </span>
        </div>

        {/* Incident List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {allGovtNeeds.slice(0, 8).map((f) => {
            const date = new Date(f.created_at);
            const timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            const isHigh = f.urgency_score >= 8;

            return (
              <div 
                key={f.id} 
                className={`group relative p-6 rounded-3xl border transition-all ${
                  isHigh 
                  ? 'bg-red-50/60 border-red-200 shadow-sm hover:border-red-300' 
                  : 'bg-white border-slate-150 shadow-sm hover:border-slate-200'
                }`}
              >
                <div className={`absolute top-0 left-0 w-1.5 h-full rounded-l-3xl ${
                  isHigh ? 'bg-red-500 animate-pulse' : 'bg-blue-500'
                }`} />

                <div className="flex justify-between items-start mb-2">
                  <span className={`text-[9px] font-black uppercase tracking-[0.15em] px-2.5 py-1 rounded-md ${
                    isHigh ? 'bg-red-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {isHigh ? '🚨 Urgent Alert' : '🟢 Log Entry'}
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 font-bold">{timeStr}</span>
                </div>

                <h4 className={`text-base font-extrabold font-mukta mb-1 transition-colors ${
                  isHigh ? 'text-red-950' : 'text-slate-800'
                }`}>
                  {f.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{f.description}</p>

                {/* Dispatch info inside incident (Officer view) */}
                <div className="mt-4 pt-4 border-t border-dashed border-slate-200 space-y-2">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-ping" />
                       <span className="text-[10px] font-black text-blue-900 bg-blue-50 px-2.5 py-1 rounded border border-blue-150 uppercase tracking-wider">
                          {f.assigned_worker_name ? `Dispatched: ${f.assigned_worker_name} (${f.assigned_worker_title})` : '⚠️ Awaiting HOD Dispatch Override'}
                       </span>
                    </div>
                    {f.routing_reason && (
                       <p className="text-[9.5px] text-slate-500 bg-slate-50 p-2.5 rounded-xl border border-slate-150 italic leading-relaxed">
                          ⚙️ RMC AI Optimizer Reason: {f.routing_reason}
                       </p>
                    )}
                  </div>
                </div>

              </div>
            );
          })}

          {allGovtNeeds.length === 0 && (
            <div className="col-span-2 flex flex-col items-center justify-center py-16 text-center bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
              <AlertTriangle className="text-slate-300 mb-2" size={36} />
              <p className="text-sm font-black text-slate-400 uppercase tracking-widest">No Active Departmental Incidents Logged</p>
            </div>
          )}
        </div>

        {/* View Archives - Redirects to RMC Control Deck Cockpit */}
        <button 
          onClick={() => window.location.href = '/govt/cockpit'} 
          className="w-full py-4 text-[10px] font-black text-blue-600 bg-blue-50/80 border border-blue-200 rounded-2xl hover:bg-blue-100/90 transition-all uppercase tracking-[0.2em] shadow-sm active:scale-95 animate-pulse"
        >
          Access RMC Control Deck Cockpit (Unified Live Logs)
        </button>
      </div>

      {/* ========================================================================= */}
      {/* WARD DETAILS DRAWER */}
      {/* ========================================================================= */}
      {isSlideOpen && selectedWard && (
        <div className="fixed inset-y-0 right-0 z-[2000] w-full max-w-md bg-slate-900 border-l border-slate-850 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300 text-white">
          <div className="flex-1 flex flex-col min-h-0">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-extrabold font-mukta text-white">{selectedWard} Queue</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">District Inspection</p>
              </div>
              <button 
                onClick={() => setIsSlideOpen(false)}
                className="w-10 h-10 rounded-full hover:bg-slate-800 flex items-center justify-center text-3xl font-light text-slate-400 hover:text-white"
              >
                &times;
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              <div className="flex gap-2 mb-4">
                {['all', 'high', 'medium'].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border ${
                      activeTab === tab 
                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' 
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab} Priority
                  </button>
                ))}
              </div>

              {(wardIssues[selectedWard] || [])
                .filter(item => activeTab === 'all' || item.severity === activeTab)
                .map((issue) => (
                  <div 
                    key={issue.id} 
                    className="bg-slate-950 border border-slate-850 rounded-2xl p-4 space-y-4 hover:border-slate-800 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider border ${
                        issue.severity === 'high' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                        issue.severity === 'medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                        'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                      }`}>
                        {issue.severity} Priority
                      </span>
                      <span className="text-[9px] font-bold text-slate-500">{issue.time}</span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xs font-bold leading-relaxed text-slate-200">{issue.title}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{issue.category}</p>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-slate-900">
                      <span className={`text-[9px] font-black uppercase tracking-wider ${
                        issue.status === 'Dispatched' ? 'text-blue-400' : 'text-amber-400'
                      }`}>{issue.status}</span>
                      <button 
                        onClick={() => {
                          toast.success(`Dispatched field team for: "${issue.title}"`, { icon: '🛠️' });
                        }}
                        className="px-3 py-1 bg-slate-900 border border-slate-800 hover:border-blue-500/20 text-slate-350 hover:text-blue-400 text-[10px] font-black uppercase tracking-wider rounded-lg transition-colors"
                      >
                        Re-Dispatch
                      </button>
                    </div>
                  </div>
                ))}

              {(wardIssues[selectedWard] || []).length === 0 && (
                <div className="text-center py-12 text-slate-500 text-sm">
                  No active incidents recorded for this ward.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ✏️ COMMISSIONER WARD DATA EDIT MODAL */}
      {/* ========================================================================= */}
      {editingWard && (
        <div className="fixed inset-0 z-[3000] flex items-center justify-center p-4 text-white">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setEditingWard(null)} />
          <div className="relative bg-slate-900 border border-slate-800 w-full max-w-lg rounded-[2.5rem] p-8 flex flex-col shadow-2xl animate-in zoom-in-95 duration-200">
            
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-extrabold font-mukta text-white">Edit Ward Node Parameters</h3>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">{selectedCity} Commissioner overrides</p>
              </div>
              <button 
                onClick={() => setEditingWard(null)}
                className="w-8 h-8 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white"
              >
                &times;
              </button>
            </div>

            <div className="space-y-4 mb-8 text-left max-h-[380px] overflow-y-auto pr-2">
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Ward Node Name</p>
                <p className="text-xs font-bold text-slate-200 mt-1">{editingWard.name}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Open Issues</label>
                  <input 
                    type="number" 
                    value={editOpen} 
                    onChange={(e) => setEditOpen(parseInt(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">SLA Compliance (%)</label>
                  <input 
                    type="number" 
                    min="0"
                    max="100"
                    value={editSla} 
                    onChange={(e) => setEditSla(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="bg-slate-950/40 p-4 rounded-2xl border border-slate-850 space-y-4">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Severity Distribution</span>
                
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <span className="text-[8px] font-bold text-rose-400 uppercase block">Red (High)</span>
                    <input 
                      type="number" 
                      value={editRed} 
                      onChange={(e) => setEditRed(parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-[8px] font-bold text-amber-400 uppercase block">Amber (Med)</span>
                    <input 
                      type="number" 
                      value={editAmber} 
                      onChange={(e) => setEditAmber(parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[8px] font-bold text-emerald-400 uppercase block">Green (Low)</span>
                    <input 
                      type="number" 
                      value={editGreen} 
                      onChange={(e) => setEditGreen(parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Top Incident Description</label>
                <textarea 
                  value={editTop} 
                  onChange={(e) => setEditTop(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 w-full">
              <button 
                onClick={() => setEditingWard(null)} 
                className="flex-1 py-3 bg-slate-950 border border-slate-800 text-slate-400 hover:text-white rounded-xl text-xs font-bold transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={handleSaveWard}
                className="flex-[2] py-3 bg-blue-750 hover:bg-blue-600 text-white rounded-xl text-xs font-bold transition-all shadow-lg"
              >
                Save Overrides
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
