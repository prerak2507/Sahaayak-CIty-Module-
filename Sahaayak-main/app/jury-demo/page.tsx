'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldAlert, Activity, Sparkles, RefreshCw, Play,
  CheckCircle2, AlertTriangle, Map, Terminal, ArrowRight, Trash2, Cpu,
  MessageSquare, ShieldCheck, UserCheck, AlertOctagon, UserX, Award,
  Users, Siren, UserPlus, Send, Image as ImageIcon, Mic, MapPin, Phone,
  Check, Shield, Sparkle, Zap, Globe, Lock, Network
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db } from '@/lib/firebase/config';
import { collection, query, orderBy, onSnapshot, where, doc, updateDoc } from 'firebase/firestore';
import { PredictiveWeatherWidget } from '@/components/dashboard/PredictiveWeatherWidget';

export default function StandaloneJuryPage() {
  // --- Core Simulation State ---
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [activeGeofenceSector, setActiveGeofenceSector] = useState<'delhi' | 'mumbai' | 'rajkot' | 'global'>('delhi');
  const [firebaseLogs, setFirebaseLogs] = useState<any[]>([]);
  const [activeSos, setActiveSos] = useState<any | null>(null);
  const [isSosModalOpen, setIsSosModalOpen] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [isOverriding, setIsOverriding] = useState<string | null>(null);
  const [rawJsonResponse, setRawJsonResponse] = useState<string | null>(null);
  
  // Pitch-Specific States
  const [isAmdBareMetal, setIsAmdBareMetal] = useState(false);
  const [amdLatency, setAmdLatency] = useState(452);
  const [botnetBlockedCount, setBotnetBlockedCount] = useState(0);
  
  const terminalEndRef = useRef<HTMLDivElement | null>(null);
  const terminalContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollToTerminal = () => {
    setTimeout(() => {
      if (terminalEndRef.current) {
        terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };
  
  // Scenarios list
  const SCENARIOS = [
    {
      id: 'waterlogging',
      title: activeGeofenceSector === 'rajkot' ? "Massive Potholes & Waterlogging" : "Two-Wheelers Skidding at Minto Bridge",
      department: activeGeofenceSector === 'rajkot' ? "RMC Drainage & Roads" : "Drainage & PWD",
      gradient: "from-blue-600 to-indigo-800",
      borderGlow: "group-hover:border-blue-400 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]",
      icon: "🌧️",
      description: activeGeofenceSector === 'rajkot' 
        ? "Simulates severe waterlogging hiding deep potholes after heavy rains. Traffic is completely jammed near Mavdi bypass."
        : "Simulates sudden monsoon downpours flooding the underpass. Bikes are skidding on hidden potholes under the murky water.",
      coords: activeGeofenceSector === 'rajkot' ? "22.2612° N, 70.7811° E" : "28.6329° N, 77.2238° E",
      assignedWorker: activeGeofenceSector === 'rajkot' ? "Ritesh Vala (Drainage)" : "Sohan Prasad (Sewer Lead)"
    },
    {
      id: 'aqi',
      title: activeGeofenceSector === 'rajkot' ? "Stray Cattle & Dust Storm" : "Choking Smog & Dust at Anand Vihar",
      department: activeGeofenceSector === 'rajkot' ? "RMC Solid Waste & Roads" : "Sanitation & PWD",
      gradient: "from-amber-500 to-orange-700",
      borderGlow: "group-hover:border-amber-400 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]",
      icon: "🌫️",
      description: activeGeofenceSector === 'rajkot'
        ? "Simulates extreme traffic gridlock due to stray cattle sitting on the main Kalavad road, combined with thick road dust."
        : "Simulates an unbearable spike in pollution and road dust. People at the bus stand are coughing, visibility is almost zero.",
      coords: activeGeofenceSector === 'rajkot' ? "22.2904° N, 70.7749° E" : "28.6468° N, 77.3160° E",
      assignedWorker: activeGeofenceSector === 'rajkot' ? "Mukesh Chudasama (SWM)" : "Ramesh Koli (Sanitation)"
    },
    {
      id: 'frothing',
      title: activeGeofenceSector === 'rajkot' ? "Irregular Water Cut & Pipeline Burst" : "Toxic Foam Floating on Yamuna",
      department: activeGeofenceSector === 'rajkot' ? "RMC Water & Drainage" : "Water Works & Drainage",
      gradient: "from-teal-500 to-emerald-800",
      borderGlow: "group-hover:border-teal-400 group-hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]",
      icon: "🧪",
      description: activeGeofenceSector === 'rajkot'
        ? "Simulates a massive drinking water pipeline burst near Aji Dam, causing sudden water cuts for thousands of households."
        : "Simulates thick, foul-smelling chemical foam covering the river. Threatening the city's drinking water supply.",
      coords: activeGeofenceSector === 'rajkot' ? "22.2610° N, 70.8242° E" : "28.5462° N, 77.3160° E",
      assignedWorker: activeGeofenceSector === 'rajkot' ? "Bharat Makwana (Water)" : "Tushar Trivedi (Water)"
    }
  ];

  // 📡 Real-time Telemetry logs listener
  useEffect(() => {
    const q = query(collection(db, 'telemetry_logs'), orderBy('timestamp', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const logs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setFirebaseLogs(logs);
    });
    return () => unsubscribe();
  }, []);

  // 🗺️ Real-time Geofence Sector settings listener
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'system_config', 'geofence_settings'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setActiveGeofenceSector(data?.active_city || 'delhi');
      }
    });
    return () => unsubscribe();
  }, []);

  // 🚨 Real-time SOS Incident listener
  useEffect(() => {
    const q = query(
      collection(db, 'needs'),
      where('is_sos', '==', true),
      where('status', '==', 'active')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const firstSos = { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
        setActiveSos(firstSos);
        setIsSosModalOpen(true);
      } else {
        setActiveSos(null);
        setIsSosModalOpen(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // 📜 Terminal auto-scroll
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [firebaseLogs, rawJsonResponse]);

  // ⚡ AMD Latency jitter effect
  useEffect(() => {
    const interval = setInterval(() => {
      if (isAmdBareMetal) {
        setAmdLatency(Math.floor(Math.random() * 5) + 10); // 10-14ms
      } else {
        setAmdLatency(Math.floor(Math.random() * 80) + 420); // 420-500ms
      }
    }, 1500);
    return () => clearInterval(interval);
  }, [isAmdBareMetal]);

  // --- Handlers for scenarios ---
  const handleSimulate = async (scenarioId: string) => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveScenario(scenarioId);
    setRawJsonResponse(null);
    const toastId = toast.loading(`Spawning AI Scenario...`, { icon: '📡' });

    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario: scenarioId, activeCity: activeGeofenceSector })
      });
      const data = await res.json();
      
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed during server execution.");
      }
      
      setRawJsonResponse(JSON.stringify(data.incident, null, 2));
      toast.success(`Simulation Locked on Target!`, { id: toastId, icon: '📍' });

      // Staggered 8-second visual auto-progression for the demonstration
      if (data.documentId) {
        setTimeout(async () => {
          try {
            await updateDoc(doc(db, 'needs', data.documentId), { status: 'verified' });
          } catch (e) { }
        }, 4000);

        setTimeout(async () => {
          try {
            await updateDoc(doc(db, 'needs', data.documentId), { status: 'in_progress' });
          } catch (e) { }
        }, 8000);
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Simulation trigger failed.", { id: toastId });
    } finally {
      setIsSimulating(false);
      scrollToTerminal();
    }
  };

  const handleResetGrid = async () => {
    if (isClearing) return;
    setIsClearing(true);
    const toastId = toast.loading("Purging AI Simulation Nodes...", { icon: '🗑️' });
    
    try {
      await fetch('/api/govt/jury-demo', { method: 'DELETE' });
      setRawJsonResponse(null);
      setActiveScenario(null);
      toast.success("Simulation grid refreshed!", { id: toastId, icon: '✨' });
    } catch (err: any) {
      console.error(err);
      toast.error("Wipe grid failed.", { id: toastId });
    } finally {
      setIsClearing(false);
      scrollToTerminal();
    }
  };

  const handleOverrideTrigger = async (action: string, scenario?: string) => {
    if (isOverriding) return;
    setIsOverriding(action);
    const toastId = toast.loading(`Engaging subsystem override...`, { icon: '⚡' });

    if (action === 'botnet_attack') {
      let current = 0;
      const interval = setInterval(() => {
        current += Math.floor(Math.random() * 50) + 10;
        if (current >= 500) {
          current = 500;
          clearInterval(interval);
        }
        setBotnetBlockedCount(current);
      }, 50);
    }

    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          action, 
          scenario, 
          activeCity: activeGeofenceSector,
          disasterType: action === 'chaos_engine' ? scenario : undefined,
          workerName: action === 'worker_blackout' ? scenario : undefined
        })
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Override action failed.");

      if (data.rejected) {
        toast.error("AI Moderation Triggered!", { id: toastId, icon: '🛡️' });
      } else {
        toast.success(`Override executed successfully!`, { id: toastId, icon: '✅' });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Override trigger failed.", { id: toastId });
    } finally {
      setIsOverriding(null);
      scrollToTerminal();
    }
  };

  const handleUpdateGeofenceSector = async (sector: 'delhi' | 'mumbai' | 'rajkot' | 'global') => {
    const toastId = toast.loading(`Switching Geofence to ${sector.toUpperCase()}...`);
    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_geofence_sector', sector })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Failed to update geofence sector.");
      toast.success(`Geofence Locked to ${sector.toUpperCase()}!`, { id: toastId });
      scrollToTerminal();
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to update geofence sector.", { id: toastId });
    }
  };

  const handleAcknowledgeSos = async () => {
    if (!activeSos) return;
    const toastId = toast.loading("Deploying PCR Emergency Unit...", { icon: '🚨' });

    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'acknowledge_sos', needId: activeSos.id })
      });
      if (!res.ok) throw new Error("SOS acknowledgment server error.");

      toast.success("Emergency Response dispatched.", { id: toastId, icon: '🚓' });
      setIsSosModalOpen(false);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "SOS dispatch confirmation failed.", { id: toastId });
    }
  };

  return (
    <div className="min-h-screen bg-[#060B19] text-slate-100 flex flex-col relative font-sans selection:bg-indigo-500/30 overflow-x-hidden pb-10">
      
      {/* 🌌 Atmospheric Glassmorphism Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute top-[40%] left-[30%] w-[30%] h-[30%] bg-blue-900/20 blur-[120px] rounded-full pointer-events-none" />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none mix-blend-overlay"></div>

      {/* 💎 Glass HUD Header */}
      <header className="shrink-0 relative z-20 w-full px-6 py-4 border-b border-white/5 bg-slate-950/40 backdrop-blur-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className={`relative flex items-center justify-center w-12 h-12 rounded-xl border shadow-[0_0_20px_rgba(99,102,241,0.2)] transition-all ${isAmdBareMetal ? 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border-emerald-500/50 shadow-emerald-500/30' : 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-indigo-500/30'}`}>
            <Cpu size={24} className={isAmdBareMetal ? 'text-emerald-400' : 'text-indigo-400'} />
            <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full animate-pulse border-2 border-[#060B19] ${isAmdBareMetal ? 'bg-teal-400' : 'bg-emerald-500'}`} />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              Sahaayak <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-emerald-400">Command Engine</span>
            </h1>
            <p className="text-xs font-mono text-indigo-300/70 tracking-widest uppercase">
              <span className="inline-block w-1.5 h-1.5 bg-indigo-400 rounded-full mr-1.5 animate-pulse" />
              Live AI Telemetry & Dispatch Simulator
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          
          {/* AMD Sovereign Switch */}
          <div className="flex items-center gap-3 bg-slate-900/80 border border-white/10 rounded-xl px-3 py-1.5 backdrop-blur-xl">
            <div className="flex flex-col text-right">
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">Routing Backbone</span>
              <span className={`text-xs font-black uppercase tracking-wider ${isAmdBareMetal ? 'text-emerald-400' : 'text-indigo-400'}`}>
                {isAmdBareMetal ? 'AMD EPYC™' : 'Cloud API'}
              </span>
            </div>
            
            <button 
              onClick={() => setIsAmdBareMetal(!isAmdBareMetal)}
              className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${isAmdBareMetal ? 'bg-emerald-600' : 'bg-indigo-600'}`}
            >
              <div className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${isAmdBareMetal ? 'translate-x-7' : ''}`} />
            </button>
            
            <div className="flex flex-col text-left border-l border-white/10 pl-3">
              <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">Latency</span>
              <span className={`text-xs font-mono font-black ${isAmdBareMetal ? 'text-emerald-400' : 'text-rose-400'}`}>
                {amdLatency}ms
              </span>
            </div>
          </div>

          {/* Geofence Toggle */}
          <div className="flex bg-slate-900/80 border border-white/10 rounded-xl p-1 backdrop-blur-xl">
            {['delhi', 'mumbai', 'rajkot', 'global'].map(sector => (
              <button
                key={sector}
                onClick={() => handleUpdateGeofenceSector(sector as any)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeGeofenceSector === sector 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {sector}
              </button>
            ))}
          </div>
          
          {/* Purge Grid Button */}
          <button
            onClick={handleResetGrid}
            disabled={isClearing || isSimulating}
            className="px-4 py-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 hover:border-rose-500/50 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all duration-300 disabled:opacity-50"
          >
            <Trash2 size={16} /> Purge All Spawns (Undo)
          </button>
        </div>
      </header>

      {/* 🚀 Predictive Weather AI Simulator (Demo Mode) */}
      <div className="max-w-[1600px] mx-auto w-full px-4 lg:px-8 mt-6 z-10 relative">
        <PredictiveWeatherWidget city={activeGeofenceSector === 'global' ? 'delhi' : activeGeofenceSector} demoMode={true} />
      </div>
      
      {/* 🚀 Main Control Deck */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 p-4 lg:p-8 z-10 max-w-[1600px] mx-auto w-full">
         
         {/* Left Control Panel */}
         <div className="flex-1 flex flex-col gap-8">
           
           {/* Section 0: Global Architecture (God Mode) */}
           <div className="space-y-4">
             <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                 <Globe size={16} className="text-rose-400" />
               </div>
               <h2 className="text-lg font-bold text-white tracking-wide">Global Architecture Controls</h2>
               <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {/* The Chaos Engine */}
               <div className="relative group overflow-hidden bg-slate-900/60 border border-rose-500/20 rounded-2xl p-5 hover:border-rose-500/50 transition-all">
                 <div className="absolute inset-0 bg-gradient-to-br from-rose-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="relative z-10 flex flex-col h-full">
                   <div className="flex items-center gap-3 mb-3">
                     <div className="p-2 bg-rose-500/20 rounded-lg"><Map size={20} className="text-rose-400" /></div>
                     <h3 className="font-bold text-rose-300">The Chaos Engine</h3>
                   </div>
                   <p className="text-xs text-slate-400 mb-4 flex-1">Generates 150 simultaneous critical failures instantly to demonstrate AI auto-triage and worker batching load limits.</p>
                   
                   <div className="flex flex-col gap-2">
                     <select 
                       id="chaos_selector"
                       className="w-full bg-black/50 border border-rose-500/30 text-rose-200 text-xs p-2.5 rounded-lg outline-none focus:border-rose-400"
                     >
                       <option value="Monsoon Flooding">Monsoon Flooding</option>
                       <option value="Power Grid Failure">Power Grid Failure</option>
                       <option value="Earthquake">Earthquake M6.0</option>
                     </select>
                     
                     <button
                       onClick={() => {
                         const type = (document.getElementById('chaos_selector') as HTMLSelectElement).value;
                         handleOverrideTrigger('chaos_engine', type);
                       }}
                       disabled={isOverriding !== null || isSimulating}
                       className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-rose-900/50 disabled:opacity-50"
                     >
                       <Play size={16} /> Inject Category 5 Crisis
                     </button>
                   </div>
                 </div>
               </div>

               {/* Mass Auto-Dispatch */}
               <div className="relative group overflow-hidden bg-slate-900/60 border border-cyan-500/20 rounded-2xl p-5 hover:border-cyan-500/50 transition-all">
                 <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="relative z-10 flex flex-col h-full">
                   <div className="flex items-center gap-3 mb-3">
                     <div className="p-2 bg-cyan-500/20 rounded-lg"><Users size={20} className="text-cyan-400" /></div>
                     <h3 className="font-bold text-cyan-300">Autonomous Dispatch Wave</h3>
                   </div>
                   <p className="text-xs text-slate-400 mb-6 flex-1">Instantly sweeps the entire database and automatically assigns all unresolved tasks to relevant local workers.</p>
                   <div className="flex gap-2">
                     <button
                       onClick={() => handleOverrideTrigger('mass_dispatch')}
                       disabled={isOverriding !== null || isSimulating}
                       className="flex-1 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-900/50 disabled:opacity-50"
                     >
                       <ShieldCheck size={16} /> Mass Dispatch
                     </button>
                     <button
                       onClick={() => handleOverrideTrigger('undo_dispatch')}
                       disabled={isOverriding !== null || isSimulating}
                       className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center border border-white/10 hover:border-white/20 disabled:opacity-50"
                       title="Undo Dispatch (Revert to Reported)"
                     >
                       Undo
                     </button>
                   </div>
                 </div>
               </div>
             </div>
           </div>

           {/* Section 1: Autonomous Dispatch Scenarios */}
           <div className="space-y-4">
             <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                 <Zap size={16} className="text-indigo-400" />
               </div>
               <h2 className="text-lg font-bold text-white tracking-wide">AI Scenario Spawners</h2>
               <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
             </div>
             
             <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
               {SCENARIOS.map((scenario) => (
                 <div 
                   key={scenario.id}
                   className={`group relative flex flex-col bg-slate-900/40 backdrop-blur-md border border-white/10 rounded-[24px] overflow-hidden transition-all duration-500 hover:-translate-y-1 ${scenario.borderGlow} ${activeScenario === scenario.id ? 'ring-2 ring-indigo-500 shadow-[0_0_40px_rgba(99,102,241,0.3)]' : ''}`}
                 >
                   {/* Gradient Header */}
                   <div className={`h-2 w-full bg-gradient-to-r ${scenario.gradient}`} />
                   
                   <div className="p-5 flex flex-col flex-1 relative z-10">
                     <div className="flex justify-between items-start mb-3">
                       <span className="text-3xl filter drop-shadow-md group-hover:scale-110 transition-transform duration-500 origin-bottom-left">{scenario.icon}</span>
                       <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[9px] font-mono font-bold text-indigo-300 uppercase tracking-widest flex items-center gap-1">
                         <Globe size={10} /> {activeGeofenceSector}
                       </span>
                     </div>
                     
                     <h3 className="font-bold text-base text-white mb-2 leading-tight group-hover:text-indigo-300 transition-colors">{scenario.title}</h3>
                     <p className="text-[11px] text-slate-400 leading-relaxed mb-4 flex-1 font-medium">{scenario.description}</p>
                     
                     <div className="space-y-2 mb-6">
                       <div className="flex items-center gap-2 text-[10px] font-mono text-slate-300 bg-black/20 p-2 rounded-lg border border-white/5">
                         <MapPin size={12} className="text-indigo-400" /> 
                         <span className="opacity-80">Coord:</span> {scenario.coords}
                       </div>
                       <div className="flex items-center gap-2 text-[10px] font-mono text-slate-300 bg-black/20 p-2 rounded-lg border border-white/5">
                         <Network size={12} className="text-emerald-400" /> 
                         <span className="opacity-80">Rout:</span> {scenario.department}
                       </div>
                     </div>
                     
                     <button
                       onClick={() => handleSimulate(scenario.id)}
                       disabled={isSimulating || (activeScenario !== null && activeScenario !== scenario.id)}
                       className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all duration-300
                         ${activeScenario === scenario.id 
                           ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' 
                           : 'bg-white/5 hover:bg-white/10 text-white border border-white/10 group-hover:border-indigo-500/30'
                         } disabled:opacity-40 disabled:cursor-not-allowed`}
                     >
                       {activeScenario === scenario.id ? (
                         <><RefreshCw size={16} className="animate-spin" /> Simulating...</>
                       ) : (
                         <><Play size={16} /> Execute Scenario</>
                       )}
                     </button>
                   </div>
                   
                   {/* Background Glow Effect inside card */}
                   <div className={`absolute -bottom-20 -right-20 w-40 h-40 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-700 blur-[40px] bg-gradient-to-r ${scenario.gradient} pointer-events-none`} />
                 </div>
               ))}
             </div>
            </div>

           {/* Section 2: Active Worker Roster (Dynamic Re-routing) */}
           <div className="space-y-4">
             <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                 <UserX size={16} className="text-orange-400" />
               </div>
               <h2 className="text-lg font-bold text-white tracking-wide">Dynamic Worker Re-Routing</h2>
               <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {['Engineer Alpha', 'Engineer Beta'].map(worker => (
                 <div key={worker} className="flex items-center justify-between p-4 bg-slate-900/60 border border-white/5 rounded-2xl">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center">
                       <UserCheck size={18} className="text-slate-400" />
                     </div>
                     <div>
                       <h4 className="text-sm font-bold text-white">{worker}</h4>
                       <p className="text-[10px] text-slate-400 font-mono uppercase">Assigned: 5 Tickets</p>
                     </div>
                   </div>
                   <button
                     onClick={() => handleOverrideTrigger('worker_blackout', worker)}
                     disabled={isOverriding !== null || isSimulating}
                     className="px-4 py-2 bg-orange-500/20 hover:bg-orange-500/40 text-orange-400 font-bold text-[10px] uppercase tracking-wider rounded-lg border border-orange-500/30 transition-all disabled:opacity-50"
                   >
                     Force Offline
                   </button>
                 </div>
               ))}
             </div>
           </div>

           {/* Section 3: Security & Geospatial Firewalls */}
           <div className="space-y-4">
             <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                 <ShieldAlert size={16} className="text-rose-400" />
               </div>
               <h2 className="text-lg font-bold text-white tracking-wide">Security & Turf.js Vault</h2>
               <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
             </div>
             
             <div className="relative group overflow-hidden bg-slate-900/60 border border-rose-500/20 rounded-2xl p-6 hover:border-rose-500/50 transition-all flex items-center justify-between">
               <div className="absolute inset-0 bg-gradient-to-r from-rose-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="relative z-10 flex flex-col gap-2 max-w-md">
                 <h3 className="font-bold text-rose-300 text-lg flex items-center gap-2">
                   <Network size={20} /> Simulate Botnet Spam Attack
                 </h3>
                 <p className="text-xs text-slate-400 leading-relaxed">
                   Fires 500 massive coordinate mismatch payloads from outside the active Geofence to demonstrate Turf.js instant HTML5 validation blocking.
                 </p>
               </div>
               
               <div className="relative z-10 flex items-center gap-6">
                 <div className="flex flex-col items-end">
                   <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Payloads Blocked</span>
                   <span className="text-3xl font-black text-rose-500 font-mono">{botnetBlockedCount}</span>
                 </div>
                 <button
                   onClick={() => handleOverrideTrigger('botnet_attack')}
                   disabled={isOverriding !== null || isSimulating}
                   className="px-6 py-4 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-rose-900/50 disabled:opacity-50 flex items-center gap-2"
                 >
                   <ShieldAlert size={18} /> Execute Attack
                 </button>
               </div>
             </div>
           </div>

           {/* Section 4: Subsystem Control Overrides */}
           <div className="space-y-4">
             <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                 <Terminal size={16} className="text-emerald-400" />
               </div>
               <h2 className="text-lg font-bold text-white tracking-wide">Subsystem Overrides</h2>
               <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent ml-4" />
             </div>
             
             <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
               {[
                 { id: 'simulate_sos', label: 'Trigger Distress SOS', icon: Siren, color: 'text-rose-400', border: 'hover:border-rose-500/50' },
                 { id: 'spoof_outside_delhi', label: 'Spoof Geofence Block', icon: ShieldAlert, color: 'text-amber-400', border: 'hover:border-amber-500/50' },
                 { id: 'aadhaar_kyc', label: 'Bypass Aadhaar KYC', icon: UserCheck, color: 'text-emerald-400', border: 'hover:border-emerald-500/50' },
                 { id: 'max_capacity', label: 'Overload Worker Q', icon: AlertOctagon, color: 'text-purple-400', border: 'hover:border-purple-500/50' },
                 { id: 'spoof_inside_delhi', label: 'Spoof Valid GPS', icon: MapPin, color: 'text-blue-400', border: 'hover:border-blue-500/50' },
                 { id: 'resolve_task', label: 'Mock Resolution CTP', icon: Award, color: 'text-yellow-400', border: 'hover:border-yellow-500/50' }
               ].map(btn => (
                 <button
                   key={btn.id}
                   onClick={() => handleOverrideTrigger(btn.id)}
                   disabled={isOverriding !== null || isSimulating}
                   className={`flex flex-col items-center justify-center gap-3 p-4 bg-slate-900/60 border border-white/5 rounded-2xl transition-all duration-300 hover:-translate-y-1 ${btn.border} hover:bg-slate-800/80 disabled:opacity-40 disabled:cursor-not-allowed group`}
                 >
                   <div className={`p-3 rounded-full bg-black/40 border border-white/5 group-hover:scale-110 transition-transform ${btn.color}`}>
                     <btn.icon size={20} />
                   </div>
                   <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest text-center leading-tight">
                     {btn.label}
                   </span>
                 </button>
               ))}
             </div>
           </div>

         </div>

         {/* Right Panel: Hacker Terminal */}
         <div className="w-full lg:w-[450px] xl:w-[500px] shrink-0">
           <div className="sticky top-6 h-[600px] lg:h-[calc(100vh-120px)] bg-[#030610]/90 backdrop-blur-3xl border border-indigo-500/20 rounded-[28px] flex flex-col overflow-hidden shadow-2xl relative">
           
           {/* Terminal Header */}
           <div className="flex justify-between items-center px-5 py-4 border-b border-white/5 bg-black/40">
             <div className="flex items-center gap-3">
               <Terminal size={16} className="text-indigo-400" />
               <h3 className="font-mono text-xs font-bold text-slate-200 tracking-wider">TELEMETRY_LOGS</h3>
             </div>
             <div className="flex gap-1.5">
               <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
               <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
               <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
             </div>
           </div>

           {/* Terminal Body */}
           <div ref={terminalContainerRef} className="flex-1 overflow-y-auto p-5 font-mono text-[11px] leading-relaxed custom-scrollbar relative">
             <div className="space-y-3 pb-8">
               <div className="text-emerald-500/70 mb-6 font-black tracking-widest">
                 $ connection established. <br />
                 $ listening to firestore://telemetry_logs <br />
                 <span className="animate-pulse">_</span>
               </div>
               
               {firebaseLogs.length === 0 && !rawJsonResponse && (
                 <div className="text-slate-600 italic">Waiting for broadcast signals...</div>
               )}

               {firebaseLogs.map((log) => {
                 let colorClass = 'text-slate-300';
                 let icon = '>';
                 if (log.type === 'error') { colorClass = 'text-rose-400'; icon = '×'; }
                 if (log.type === 'warn') { colorClass = 'text-amber-400'; icon = '⚠'; }
                 if (log.type === 'success') { colorClass = 'text-emerald-400'; icon = '✓'; }
                 if (log.type === 'system') { colorClass = 'text-indigo-300'; icon = '•'; }
                 if (log.type === 'dispatcher') { colorClass = 'text-cyan-400'; icon = '⚡'; }

                 return (
                   <div key={log.id} className={`flex gap-3 ${colorClass} hover:bg-white/5 p-1 -mx-1 rounded transition-colors`}>
                     <span className="text-slate-600 select-none shrink-0">
                       {new Date(log.timestamp).toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}
                     </span>
                     <span className="select-none font-bold opacity-70 shrink-0">{icon}</span>
                     <span className="break-words font-medium">{log.message}</span>
                   </div>
                 );
               })}

               {/* Raw JSON Dump (if scenario spawned) */}
               {rawJsonResponse && (
                 <div className="mt-6 border border-emerald-500/20 bg-emerald-950/10 rounded-xl overflow-hidden animate-in fade-in zoom-in duration-500">
                   <div className="bg-emerald-950/40 px-3 py-1.5 border-b border-emerald-500/20 text-emerald-400 font-bold text-[10px] uppercase tracking-widest flex justify-between">
                     <span>AI Payload Intercepted</span>
                     <span>JSON</span>
                   </div>
                   <pre className="p-4 text-emerald-300/90 overflow-x-auto whitespace-pre-wrap text-[10px] leading-tight">
                     {rawJsonResponse}
                   </pre>
                 </div>
               )}
               
               <div ref={terminalEndRef} />
             </div>
           </div>
           
           {/* Terminal Bottom Fade */}
           <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#030610] to-transparent pointer-events-none rounded-b-[28px]" />
         </div>
       </div>

      </div>

      {/* 🚨 SOS Emergency Modal */}
      {isSosModalOpen && activeSos && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" />
          <div className="relative bg-slate-900 border border-rose-500/30 rounded-3xl w-full max-w-md p-8 shadow-[0_0_100px_rgba(225,29,72,0.2)] animate-in zoom-in-95 duration-300">
             <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-rose-500 rounded-full flex items-center justify-center border-4 border-slate-900 shadow-[0_0_40px_rgba(225,29,72,0.6)] animate-pulse">
                <Siren size={32} className="text-white" />
             </div>
             
             <div className="mt-10 text-center">
                <h2 className="text-xl font-black text-white uppercase tracking-widest mb-2">Emergency Override</h2>
                <p className="text-rose-400 font-bold text-sm mb-6">{activeSos.title}</p>
                
                <div className="bg-black/50 border border-white/5 rounded-xl p-4 text-left mb-8 space-y-3">
                   <p className="text-xs text-slate-300 leading-relaxed font-mono">
                     {activeSos.description}
                   </p>
                   <div className="h-px bg-white/10" />
                   <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-2">
                     <MapPin size={12} /> Coordinates Locked: {activeSos.latitude?.toFixed(4)}, {activeSos.longitude?.toFixed(4)}
                   </p>
                </div>

                <button 
                  onClick={handleAcknowledgeSos}
                  className="w-full py-4 bg-rose-600 hover:bg-rose-500 text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-lg shadow-rose-900/50 transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={16} />
                  Dispatch PCR & Close
                </button>
             </div>
          </div>
        </div>
      )}

      {/* Global Custom Scrollbar Styles for the specific areas */}
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />
    </div>
  );
}
