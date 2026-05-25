'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  ShieldAlert, Activity, Sparkles, RefreshCw, Play,
  CheckCircle2, AlertTriangle, Map, Terminal, ArrowRight, Trash2, Cpu,
  MessageSquare, ShieldCheck, UserCheck, AlertOctagon, UserX, Award,
  Users, Siren, UserPlus, Send, Image as ImageIcon, Mic, MapPin, Phone,
  Check, Shield, Sparkle
} from 'lucide-react';
import toast from 'react-hot-toast';
import { db } from '@/lib/firebase/config';
import { collection, query, orderBy, onSnapshot, where, doc, updateDoc } from 'firebase/firestore';

interface ChatMessage {
  id: string;
  sender: 'citizen' | 'bot' | 'system';
  type: 'text' | 'image' | 'location' | 'voice' | 'card';
  content?: string;
  mediaPreset?: string;
  voiceDuration?: string;
  coords?: { lat: number; lng: number };
  worker?: any;
  timestamp: string;
}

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
  
  const terminalEndRef = useRef<HTMLDivElement | null>(null);
  const terminalContainerRef = useRef<HTMLDivElement | null>(null);

  const scrollToTerminal = () => {
    setTimeout(() => {
      if (terminalContainerRef.current) {
        terminalContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };
  
  // Scenarios list
  const SCENARIOS = [
    {
      id: 'waterlogging',
      title: activeGeofenceSector === 'rajkot' ? "Massive Potholes & Waterlogging on Mavdi" : "Two-Wheelers Skidding at Minto Bridge",
      department: activeGeofenceSector === 'rajkot' ? "RMC Drainage & Roads" : "Drainage & PWD",
      color: "from-blue-600/30 to-sky-600/10 border-blue-500/40 hover:border-blue-400/80",
      icon: "🌧️",
      description: activeGeofenceSector === 'rajkot' 
        ? "Simulates severe waterlogging hiding deep potholes after heavy rains. Two-wheelers are falling, and traffic is completely jammed near Mavdi bypass."
        : "Simulates sudden monsoon downpours flooding the underpass. Commuters are stuck, and bikes are skidding on hidden potholes under the murky water.",
      coords: activeGeofenceSector === 'rajkot' ? "22.2612° N, 70.7811° E" : "28.6329° N, 77.2238° E",
      assignedWorker: activeGeofenceSector === 'rajkot' ? "Ritesh Vala (Drainage)" : "Sohan Prasad (Sewer Lead)"
    },
    {
      id: 'aqi',
      title: activeGeofenceSector === 'rajkot' ? "Stray Cattle & Dust Storm on Kalavad Rd" : "Choking Smog & Dust at Anand Vihar",
      department: activeGeofenceSector === 'rajkot' ? "RMC Solid Waste & Roads" : "Sanitation & PWD",
      color: "from-amber-600/30 to-yellow-600/10 border-amber-500/40 hover:border-amber-400/80",
      icon: "🌫️",
      description: activeGeofenceSector === 'rajkot'
        ? "Simulates extreme traffic gridlock due to stray cattle sitting on the main Kalavad road, combined with thick road dust causing breathing issues for pedestrians."
        : "Simulates an unbearable spike in pollution and road dust. People at the bus stand are coughing, eyes are burning, and visibility is almost zero.",
      coords: activeGeofenceSector === 'rajkot' ? "22.2904° N, 70.7749° E" : "28.6468° N, 77.3160° E",
      assignedWorker: activeGeofenceSector === 'rajkot' ? "Mukesh Chudasama (SWM)" : "Ramesh Koli (Sanitation)"
    },
    {
      id: 'frothing',
      title: activeGeofenceSector === 'rajkot' ? "Irregular Water Cut & Pipeline Burst" : "Toxic Foam Floating on Yamuna",
      department: activeGeofenceSector === 'rajkot' ? "RMC Water & Drainage" : "Water Works & Drainage",
      color: "from-teal-600/30 to-cyan-600/10 border-teal-500/40 hover:border-teal-400/80",
      icon: "🧪",
      description: activeGeofenceSector === 'rajkot'
        ? "Simulates a massive drinking water pipeline burst near Aji Dam, causing sudden water cuts for thousands of households and flooding the local streets."
        : "Simulates thick, foul-smelling chemical foam covering the river. It's threatening the city's drinking water supply and causing severe skin irritation to locals.",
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

  // 🚨 Real-time SOS Incident listener (for standard simulations)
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
  }, [firebaseLogs]);



  // --- Handlers for scenarios ---
  const handleSimulate = async (scenarioId: string) => {
    if (isSimulating) return;
    scrollToTerminal();
    setIsSimulating(true);
    setActiveScenario(scenarioId);
    setRawJsonResponse(null);
    const toastId = toast.loading(`Spawning Delhi ${scenarioId} crisis...`, { icon: '📡' });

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
      toast.success(`Coordinates Locked on Delhi ${data.incident.landmark}!`, { id: toastId, icon: '📍' });

      // Staggered 8-second visual auto-progression for the demonstration
      if (data.documentId) {
        setTimeout(async () => {
          try {
            await updateDoc(doc(db, 'needs', data.documentId), { status: 'verified' });
            toast('AI validated incident and mapped context', { icon: '🤖' });
          } catch (e) { }
        }, 4000);

        setTimeout(async () => {
          try {
            await updateDoc(doc(db, 'needs', data.documentId), { status: 'in_progress' });
            toast.success('AI autonomously dispatched the best field engineer!', { icon: '⚡' });
          } catch (e) { }
        }, 8000);
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Simulation trigger failed.", { id: toastId });
    } finally {
      setIsSimulating(false);
    }
  };

  const handleResetGrid = async () => {
    if (isClearing) return;
    scrollToTerminal();
    setIsClearing(true);
    const toastId = toast.loading("Purging simulation nodes in Delhi sector...", { icon: '🗑️' });
    
    try {
      await fetch('/api/govt/jury-demo', { method: 'DELETE' });
      setRawJsonResponse(null);
      setActiveScenario(null);
      toast.success("Delhi simulation grid refreshed!", { id: toastId, icon: '🗑️' });
    } catch (err: any) {
      console.error(err);
      toast.error("Wipe grid failed.", { id: toastId });
    } finally {
      setIsClearing(false);
    }
  };

  const handleOverrideTrigger = async (action: string, scenario?: string) => {
    if (isOverriding) return;
    scrollToTerminal();
    setIsOverriding(action);
    const toastId = toast.loading(`Engaging simulation trigger override...`, { icon: '📡' });

    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, scenario, activeCity: activeGeofenceSector })
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Override action failed.");

      if (data.rejected) {
        toast.error("AI Moderation Triggered! Quarantining toxic payload.", { id: toastId, icon: '🛡️' });
      } else {
        toast.success(`Simulation trigger broadcasted successfully!`, { id: toastId, icon: '⚡' });
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Override trigger failed.", { id: toastId });
    } finally {
      setIsOverriding(null);
    }
  };

  const handleUpdateGeofenceSector = async (sector: 'delhi' | 'mumbai' | 'rajkot' | 'global') => {
    scrollToTerminal();
    const toastId = toast.loading(`Switching active geofence sector to ${sector.toUpperCase()}...`);
    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_geofence_sector', sector })
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Failed to update geofence sector.");
      toast.success(`Active geofence sector set to ${sector.toUpperCase()}!`, { id: toastId });
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to update geofence sector.", { id: toastId });
    }
  };

  const handleAcknowledgeSos = async () => {
    if (!activeSos) return;
    const toastId = toast.loading("Confirming SOS dispatch coordination...", { icon: '🚨' });

    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'acknowledge_sos', needId: activeSos.id })
      });
      if (!res.ok) throw new Error("SOS acknowledgment server error.");

      toast.success("PCR Emergency Unit dispatched. Modal closed.", { id: toastId, icon: '🚓' });
      setIsSosModalOpen(false);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "SOS dispatch confirmation failed.", { id: toastId });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 lg:p-5 space-y-4 overflow-y-auto">
      
      {/* 👑 Top Capabilities Registry Header Card */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/40 border border-slate-850 p-4 lg:p-5 rounded-2xl backdrop-blur-md shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-emerald-500 via-amber-500 to-indigo-500" />
        
        <div className="space-y-1.5 z-10 max-w-3xl">
          <span className="text-[9px] font-mono text-emerald-400 font-black uppercase tracking-widest flex items-center gap-1">
            <Activity size={10} className="text-emerald-400 animate-pulse" /> SIMULATION DECK ACTIVE // SAHAAYAK MUNICIPAL AI CORE
          </span>
          <h1 className="text-xl lg:text-2xl font-extrabold tracking-tight text-white font-mukta flex items-center gap-1.5">
            <ShieldAlert size={24} className="text-emerald-500 animate-pulse" /> Standalone Jury Command Center
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed font-medium">
            This dashboard acts as the centralized municipal AI command console. Real-time telemetry streams from our live WhatsApp AI Chatbot, automated SOS distress relays, Aadhaar UIDAI verification, and AI workload dynamic routers are visualized here in sub-second latency.
          </p>
        </div>

        <div className="flex gap-2.5 shrink-0 z-10">
          <button
            onClick={handleResetGrid}
            disabled={isClearing || isSimulating || isOverriding !== null}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            <Trash2 size={12} className="text-slate-400" /> Clear Logs & Reset
          </button>
          
          <button
            onClick={() => window.location.href = '/map'}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-lg shadow-blue-500/10 active:scale-95"
          >
            <Map size={12} /> View Live Map <ArrowRight size={11} />
          </button>
        </div>
      </div>

      {/* 🚀 Dynamic Capabilities Catalog */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { icon: <ImageIcon className="text-emerald-400" />, title: "AI Image Triage", desc: "Decodes civic reports via hashtags & checks blurriness.", testHint: "Upload a blurry or clear image on WhatsApp with #issue to watch Gemini classify it!" },
          { icon: <Mic className="text-amber-400" />, title: "Voice STT Decoder", desc: "Translates Hinglish/Hindi audio notes using Sarvam.ai.", testHint: "Send a voice note on WhatsApp describing a pothole to watch Sarvam transcribe Hinglish!" },
          { icon: <Shield className="text-indigo-400" />, title: "Fraud Safety Filter", desc: "Blocks abuse & spam, banning toxic users for 2 weeks.", testHint: "Send an abusive text or voice note to see the AI issue warnings and implement a 2-week ban!" },
          { icon: <MapPin className="text-red-400" />, title: "Geodetic Border Validation", desc: "Validates GPS boundaries (Delhi Sector boundaries only).", testHint: "Toggle sectors or spoof coordinates below to check physical boundary enforcement!" },
          { icon: <Siren className="text-rose-500" />, title: "SOS Emergency Bypass", desc: "Bypasses standard pipelines for high-priority safety.", testHint: "Use words like 'bomb' or 'kill' on WhatsApp to trigger the direct Emergency SOS popup!" }
        ].map((c, i) => (
          <button
            key={i}
            onClick={() => {
              scrollToTerminal();
              toast.success(`${c.title}: ${c.testHint}`, {
                duration: 6000,
                icon: '⚡',
                style: {
                  background: '#0f172a',
                  color: '#f8fafc',
                  border: '1px solid #334155',
                  fontSize: '11px',
                  fontFamily: 'monospace',
                  maxWidth: '380px'
                }
              });
            }}
            className="bg-slate-900/30 border border-slate-850 p-3 rounded-xl space-y-1.5 hover:border-emerald-500/40 hover:bg-slate-900/60 hover:scale-[1.02] active:scale-[0.98] transition-all flex flex-col justify-between text-left cursor-pointer w-full group shadow-lg"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-950 flex items-center justify-center border border-slate-850 group-hover:border-emerald-500/40 transition-all">
              {c.icon}
            </div>
            <div>
              <h3 className="text-xs font-black text-white leading-tight group-hover:text-emerald-400 transition-all">{c.title}</h3>
              <p className="text-[10px] text-slate-400 leading-relaxed font-medium mt-0.5">{c.desc}</p>
              <span className="text-[8px] font-mono text-emerald-400 font-extrabold uppercase tracking-wider block pt-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                Check How to Test →
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* 🎮 The Interactive 2-Column Layout Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5">
        
        {/* Column 1: Core Simulation Controllers */}
        <div className="space-y-3">
          
          <div className="bg-slate-900/30 border border-slate-850 p-3 rounded-xl space-y-2.5">
            <h2 className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest pl-1">
              ⚡ Delhi Spatial Crisis Simulators
            </h2>
            <div className="space-y-2">
              {SCENARIOS.map((sc) => {
                const isActive = activeScenario === sc.id;
                return (
                  <div
                    key={sc.id}
                    className={`relative p-3 rounded-xl border transition-all flex flex-col justify-between bg-slate-950/60 ${sc.color}`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <span className="text-xl">{sc.icon}</span>
                        <span className="text-[8px] font-mono bg-slate-900/80 px-2 py-0.5 rounded text-slate-400 border border-slate-850">
                          {sc.coords}
                        </span>
                      </div>
                      <h3 className="font-extrabold text-xs text-white leading-tight font-mukta">
                        {sc.title}
                      </h3>
                      <p className="text-[9px] text-slate-400 leading-normal font-medium">
                        {sc.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-900/60 pt-2 mt-2">
                      <span className="text-[8px] font-mono text-slate-500">
                        👷 Worker: <span className="text-emerald-400 font-extrabold">{sc.assignedWorker}</span>
                      </span>
                      
                      <button
                        onClick={() => handleSimulate(sc.id)}
                        disabled={isSimulating || isOverriding !== null}
                        className="px-2.5 py-1 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-white rounded-lg text-[9px] font-mono font-black uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer active:scale-95"
                      >
                        {isActive && isSimulating ? (
                          <Cpu size={10} className="animate-spin text-amber-500" />
                        ) : (
                          <Play size={8} className="fill-white" />
                        )}
                        Simulate
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Geofencing & Spoofing Diagnostics Panel */}
          <div className="bg-slate-900/30 border border-slate-850 p-3 rounded-xl space-y-2.5">
            <div className="flex flex-col gap-1">
              <h2 className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest pl-1">
                🗺️ Geofencing & Spoofing Diagnostics
              </h2>
              
              {/* Dynamic Sector Configuration Dropdown */}
              <div className="flex flex-col gap-1 mt-1 bg-slate-950/60 p-2.5 rounded-lg border border-slate-850">
                <label className="text-[8px] font-mono text-slate-400 uppercase font-black tracking-wider">
                  Select Active Municipal Sector:
                </label>
                <select
                  value={activeGeofenceSector}
                  onChange={(e) => handleUpdateGeofenceSector(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-850 hover:border-slate-700 text-xs text-slate-200 py-1.5 px-2.5 rounded-lg outline-none cursor-pointer focus:ring-1 focus:ring-emerald-500/30"
                >
                  <option value="delhi">Delhi NCR (Turf.js Polygon)</option>
                  <option value="rajkot">Rajkot Saurashtra (Strict Bounding Box)</option>
                  <option value="global">Global Bypass (All India Allowed)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => handleOverrideTrigger('spoof_inside_delhi')}
                disabled={isSimulating || isOverriding !== null}
                className="p-3 bg-slate-950/60 border border-slate-850 hover:border-emerald-500/30 hover:bg-emerald-950/5 text-left rounded-xl transition-all space-y-1 group disabled:opacity-50 cursor-pointer active:scale-[0.99]"
              >
                <h3 className="font-extrabold text-xs text-white group-hover:text-emerald-400 transition-all">
                  Spoof Citizen Location: {activeGeofenceSector === 'rajkot' ? 'Inside Rajkot (Kalavad Rd)' : activeGeofenceSector === 'global' ? 'Inside Bounds (Delhi)' : 'Inside Delhi (Minto Bridge)'}
                </h3>
                <p className="text-[9px] text-slate-400 leading-normal">
                  Mocks coordinates inside active sector, passes geofence check, resolves address via OSM Nominatim API, and registers success to telemetry.
                </p>
                <span className="text-[8px] font-mono text-emerald-500 font-extrabold uppercase tracking-wider block pt-0.5">
                  Run Geospatial Pass →
                </span>
              </button>

              <button
                onClick={() => handleOverrideTrigger('spoof_outside_delhi')}
                disabled={isSimulating || isOverriding !== null}
                className="p-3 bg-slate-950/60 border border-slate-850 hover:border-red-500/30 hover:bg-red-950/5 text-left rounded-xl transition-all space-y-1 group disabled:opacity-50 cursor-pointer active:scale-[0.99]"
              >
                <h3 className="font-extrabold text-xs text-white group-hover:text-red-400 transition-all">
                  Spoof Citizen Location: {activeGeofenceSector === 'rajkot' ? 'Outside Rajkot (Ahmedabad)' : activeGeofenceSector === 'global' ? 'Outside Bounds (Gurugram Bypass)' : 'Outside Delhi (Gurugram)'}
                </h3>
                <p className="text-[9px] text-slate-400 leading-normal">
                  Mocks coordinates outside active boundary, triggers geofence block, prevents dispatch queueing, and logs warning to telemetry.
                </p>
                <span className="text-[8px] font-mono text-red-500 font-extrabold uppercase tracking-wider block pt-0.5">
                  Run Jurisdictional Block →
                </span>
              </button>
            </div>
          </div>

          {/* Standard Overrides Panel */}
          <div className="bg-slate-900/30 border border-slate-850 p-3 rounded-xl space-y-2.5">
            <h2 className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest pl-1">
              ⚙️ Workforce Capacity & KYC Overrides
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {[
                { action: 'simulate_sos', title: "Simulate WhatsApp: Active Assault (Emergency)", desc: "Simulates the AI intercepting a life-threatening WhatsApp report.", color: "hover:border-red-500/30 hover:bg-red-950/5", text: "Emergency Override" },
                { action: 'purge_all', title: "Purge Simulation Data", desc: "Instantly wipes all mock active_issues, resets worker capacities, and clears telemetry logs.", color: "hover:border-slate-500/30 hover:bg-slate-950/5 text-red-400", text: "Global Reset" },
                { action: 'aadhaar_kyc', title: "Aadhaar KYC Verification", desc: "Check citizen Aadhaar credentials against UIDAI gateways.", color: "hover:border-blue-500/30 hover:bg-blue-950/5", text: "Verified HOD Audit" },
                { action: 'max_capacity', title: "Breach Worker Capacity", desc: "Max out Sohan Prasad task queue (35 tasks) to trigger rerouting.", color: "hover:border-amber-500/30 hover:bg-amber-950/5", text: "Overflow Workload" },
                { action: 'resolve_task', title: "Complete & Reward Points", desc: "Resolve active incident and allocate 150 Civic Trust Points.", color: "hover:border-purple-500/30 hover:bg-purple-950/5", text: "CTP Allocator" }
              ].map((ov) => (
                <button
                  key={ov.action}
                  onClick={() => handleOverrideTrigger(ov.action)}
                  disabled={isSimulating || isOverriding !== null}
                  className={`p-3 bg-slate-950/60 border border-slate-850 text-left rounded-xl transition-all space-y-1 group disabled:opacity-50 cursor-pointer active:scale-[0.99] ${ov.color}`}
                >
                  <h3 className="font-extrabold text-xs text-white group-hover:text-emerald-400 transition-all">{ov.title}</h3>
                  <p className="text-[9px] text-slate-400 leading-normal">{ov.desc}</p>
                  <span className="text-[8px] font-mono text-slate-500 font-extrabold uppercase tracking-wider block pt-0.5">
                    {ov.text} →
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Column 2: 📟 Live Telemetry Console Log */}
        <div ref={terminalContainerRef} className="space-y-3 scroll-mt-4">
          <div className="bg-slate-900/30 border border-slate-850 p-3 rounded-xl space-y-2.5">
            <h2 className="text-[10px] font-mono font-black text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1.5 animate-pulse">
              <Terminal size={14} className="text-emerald-400" /> Live Simulation Telemetry
            </h2>
            
            <div className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden shadow-2xl h-[600px] flex flex-col justify-between">
              {/* Terminal Header */}
              <div className="bg-slate-900/60 px-4 py-3 border-b border-slate-850 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-[9px] font-mono text-slate-400 font-extrabold uppercase ml-1 tracking-wider">
                    root@sahaayak-ai-dispatch: ~
                  </span>
                </div>
                <span className="text-[7.5px] font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-900/50 px-2 py-0.5 rounded-full uppercase font-black">
                  Gemini 2.5 Flash
                </span>
              </div>

              {/* Terminal Contents */}
              <div className="flex-1 p-4 font-mono text-[9px] space-y-2 overflow-y-auto custom-scrollbar select-text bg-slate-950/95 leading-relaxed">
                {firebaseLogs.length === 0 ? (
                  <>
                    <div className="text-slate-500">[SYSTEM] Delhi Command Center Telemetry online.</div>
                    <div className="text-slate-500">[SYSTEM] Awaiting simulated intake or crisis triggers...</div>
                  </>
                ) : (
                  firebaseLogs.map((log) => {
                    let colorClass = "text-emerald-400";
                    if (log.type === "error" || log.message.includes("[CRITICAL]") || log.message.includes("[SECURITY-ALERT]")) {
                      colorClass = "text-red-400 font-extrabold";
                    } else if (log.type === "warn" || log.message.includes("[WARNING]")) {
                      colorClass = "text-amber-400";
                    } else if (log.type === "success" || log.message.includes("[SUCCESS]")) {
                      colorClass = "text-cyan-400 font-black";
                    } else if (log.type === "system" || log.message.includes("[SYSTEM]")) {
                      colorClass = "text-slate-500";
                    } else if (log.type === "dispatcher" || log.message.includes("[CREW DISPATCHER]") || log.message.includes("[WORKFORCE]")) {
                      colorClass = "text-indigo-400 font-semibold";
                    } else if (log.type === "info") {
                      colorClass = "text-emerald-300";
                    }

                    return (
                      <div key={log.id} className={colorClass}>
                        &gt; {log.message}
                      </div>
                    );
                  })
                )}
                
                {isSimulating && (
                  <div className="text-amber-400 animate-pulse">
                    &gt; Invoking LLM neural network... Syncing coordinates...
                  </div>
                )}

                {isOverriding && (
                  <div className="text-indigo-400 animate-pulse">
                    &gt; Broadcasting simulated overrides to secure webhook listener...
                  </div>
                )}

                {rawJsonResponse && (
                  <div className="mt-4 border-t border-slate-900 pt-3 space-y-1.5">
                    <span className="text-[7.5px] text-indigo-400 font-black uppercase tracking-wider block">
                      📡 Server-Side Raw Payload Output (Firestore-Synced Schema):
                    </span>
                    <pre className="p-3 bg-slate-900/80 border border-slate-850 rounded-xl text-[8px] text-cyan-400 overflow-x-auto select-text custom-scrollbar whitespace-pre-wrap max-h-56">
                      {rawJsonResponse}
                    </pre>
                  </div>
                )}
                <div ref={terminalEndRef} />
              </div>

              {/* Terminal Footer */}
              <div className="bg-slate-900/40 p-4 border-t border-slate-850 flex justify-between items-center text-[7.5px] font-mono text-slate-500">
                <span>LATENCY: ~1.2s // DATA DECODE: ACTIVE</span>
                <span>GRID-LOC: DELHI NCR</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 🚨 Flashing Emergency SOS Modal Overlay (Used by scenario simulators) */}
      {isSosModalOpen && activeSos && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fade-in select-none">
          <div className="absolute inset-0 bg-red-650/10 animate-ping opacity-75 pointer-events-none" />
          <div className="absolute inset-0 border-[6px] border-red-500/20 animate-pulse pointer-events-none" />
          
          <div className="w-full max-w-lg bg-slate-950 border-2 border-red-500 rounded-[32px] overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-[6px] bg-gradient-to-r from-red-600 via-amber-500 to-red-600 animate-pulse" />
            
            <div className="bg-red-950/40 px-6 py-5 border-b border-red-900/30 flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-red-650/20 flex items-center justify-center text-red-500 animate-bounce">
                <Siren size={22} className="animate-pulse" />
              </div>
              <div>
                <span className="text-[8px] font-mono text-red-400 font-extrabold uppercase tracking-widest block">
                  CRITICAL EMERGENCY SOS PROTOCOL
                </span>
                <h3 className="font-mukta font-extrabold text-white text-base">
                  High-Priority Threat Dispatch Needed
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <div className="space-y-3">
                <div className="bg-slate-900 border border-slate-850 p-4 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono text-red-400">
                    <span>SECTOR: DELHI METROPOLITAN</span>
                    <span>COORD: {activeSos.latitude}° N, {activeSos.longitude}° E</span>
                  </div>
                  <h4 className="font-extrabold text-sm text-white font-mukta leading-tight">
                    {activeSos.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    {activeSos.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900/60 p-4 border border-slate-850 rounded-2xl">
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Dispatched Unit</span>
                    <span className="font-bold text-white text-xs">{activeSos.assigned_worker_name}</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Target Area</span>
                    <span className="font-bold text-red-400 text-xs">{activeSos.landmark}</span>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-amber-500 font-semibold bg-amber-950/20 border border-amber-900/20 px-3.5 py-2.5 rounded-xl flex items-center gap-2">
                <AlertTriangle size={13} className="shrink-0 animate-pulse text-amber-500" />
                <span>Confirming acknowledgment automatically fires emergency PCR dispatch alerts.</span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleAcknowledgeSos}
                  className="flex-1 py-3.5 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-all active:scale-[0.98] shadow-lg shadow-red-950/40"
                >
                  <ShieldAlert size={14} /> Acknowledge & Dispatch PCR Van
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
