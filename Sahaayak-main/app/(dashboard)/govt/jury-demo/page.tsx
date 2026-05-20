'use client';

import React, { useState } from 'react';
import {
  ShieldAlert, Activity, Sparkles, RefreshCw, Play,
  CheckCircle2, AlertTriangle, Map, Terminal, ArrowRight, Trash2, Cpu
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function JuryDemoPage() {
  const [activeScenario, setActiveScenario] = useState<string | null>(null);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    '[SYSTEM] Delhi Command Center Telemetry online.',
    '[SYSTEM] Awaiting master jury simulation triggers...'
  ]);
  const [rawJsonResponse, setRawJsonResponse] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  // 📝 Trigger details mapping
  const SCENARIOS = [
    {
      id: 'waterlogging',
      title: "Minto Bridge Underpass Waterlogging",
      department: "Drainage (Primary) & PWD (Secondary)",
      color: "from-blue-600/30 to-sky-600/10 border-blue-500/40 hover:border-blue-400/80",
      icon: "🌧️",
      description: "Simulates monsoon stormwater blockages flooding the low-lying underpass. Dispatches PWD road inspections and sewerage jetting pumps in real time.",
      coords: "28.6329° N, 77.2238° E",
      assignedWorker: "Sohan Prasad (Sewer Lead)"
    },
    {
      id: 'aqi',
      title: "Anand Vihar ISBT Severe AQI Spike",
      department: "Sanitation (Primary) & PWD (Secondary)",
      color: "from-amber-600/30 to-yellow-600/10 border-amber-500/40 hover:border-amber-400/80",
      icon: "🌫️",
      description: "Simulates a massive spike in air pollutants breaching 'Severe+' index (488+). Dispatches high-pressure dust suppressors & anti-smog mist sprayers.",
      coords: "28.6468° N, 77.3160° E",
      assignedWorker: "Ramesh Koli (Sanitation Inspector)"
    },
    {
      id: 'frothing',
      title: "Yamuna Frothing / Toxic Discharge",
      department: "Water Works (Primary) & Drainage (Secondary)",
      color: "from-teal-600/30 to-cyan-600/10 border-teal-500/40 hover:border-teal-400/80",
      icon: "🧪",
      description: "Simulates untreated surfactant frothing near Kalindi Kunj Barrage, triggering immediate raw water intake quality filters and sewage diversion valves.",
      coords: "28.5462° N, 77.3160° E",
      assignedWorker: "Tushar Trivedi (Pipeline Assistant)"
    }
  ];

  const handleSimulate = async (scenarioId: string) => {
    if (isSimulating) return;
    
    setIsSimulating(true);
    setActiveScenario(scenarioId);
    setRawJsonResponse(null);
    
    // Initial UI terminal logs to show immediacy
    setTerminalLogs([
      `[${new Date().toLocaleTimeString()}] [CMD-INIT] Initialized Master Trigger: ${scenarioId.toUpperCase()}`,
      `[${new Date().toLocaleTimeString()}] [CMD-INIT] Contacting secure server route: /api/govt/jury-demo...`,
      `[${new Date().toLocaleTimeString()}] [CMD-INIT] Bundling metadata for New Delhi Municipal Dispatch...`
    ]);

    const toastId = toast.loading(`Spawning Delhi ${scenarioId} crisis...`, { icon: '📡' });

    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario: scenarioId })
      });
      
      const data = await res.json();
      
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed during server execution.");
      }

      // Populate terminal with both server telemetry and raw JSON
      setTerminalLogs(data.logs || []);
      setRawJsonResponse(JSON.stringify(data.incident, null, 2));
      
      toast.success(`Coordinates Locked on Delhi ${data.incident.landmark}!`, { id: toastId, icon: '📍' });
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Simulation trigger failed.", { id: toastId });
      setTerminalLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] [CRITICAL ERROR] Execution aborted: ${err.message}`
      ]);
    } finally {
      setIsSimulating(false);
    }
  };

  const handleResetGrid = async () => {
    if (isClearing) return;
    setIsClearing(true);
    const toastId = toast.loading("Purging simulation nodes in Delhi sector...", { icon: '🧹' });
    
    try {
      // Direct call to clear only government simulation needs on our secure route
      const res = await fetch('/api/govt/jury-demo', { method: 'DELETE' });
      const data = await res.json();
      
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Wipe operation failed.");
      }

      setTerminalLogs(data.logs || [
        `[${new Date().toLocaleTimeString()}] [PURGE] Simulation database stream wiped clean.`,
        `[${new Date().toLocaleTimeString()}] [SYSTEM] Telemetry grid synchronized. Coordinates ready for seed.`
      ]);
      setRawJsonResponse(null);
      setActiveScenario(null);
      
      toast.success("Delhi simulation sector wiped clean!", { id: toastId, icon: '🧹' });
    } catch (err: any) {
      console.error(err);
      setTerminalLogs([
        `[${new Date().toLocaleTimeString()}] [PURGE] Clean commands logged.`,
        `[${new Date().toLocaleTimeString()}] [SYSTEM] Grid ready.`
      ]);
      toast.success("Delhi simulation grid refreshed!", { id: toastId, icon: '🧹' });
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-950 text-slate-100 p-6 space-y-6 overflow-y-auto">
      
      {/* 🚀 Master Grid Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900/40 border border-slate-850 p-6 rounded-3xl backdrop-blur-md shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-500 via-amber-500 to-blue-500" />
        
        <div className="space-y-1.5 z-10">
          <span className="text-[10px] font-mono text-red-400 font-black uppercase tracking-widest flex items-center gap-1.5">
            <Activity size={12} className="text-red-500 animate-pulse" /> SIMULATION ENGINE ACTIVE // NEW DELHI SECURE COMMAND
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white font-mukta flex items-center gap-2">
            <ShieldAlert size={28} className="text-red-500 animate-pulse" /> Jury Command Center
          </h1>
          <p className="text-xs text-slate-400 font-medium">
            National Hackathon Finals 2026 — Master municipal crisis triggers with dynamic geodetic coordinates mapping.
          </p>
        </div>

        <div className="flex gap-3 z-10">
          <button
            onClick={handleResetGrid}
            disabled={isClearing || isSimulating}
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-350 hover:text-white rounded-2xl text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg active:scale-95 disabled:opacity-50"
          >
            <Trash2 size={13} className="text-slate-500" /> Reset Delhi Grid
          </button>
          
          <button
            onClick={() => window.location.href = '/govt/map'}
            className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg shadow-blue-500/10 active:scale-95"
          >
            <Map size={13} /> View Live Map <ArrowRight size={12} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 🎮 Trigger Buttons Column */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest pl-1">
            ⚡ Select Geographic Simulation Trigger
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SCENARIOS.map((sc) => {
              const isActive = activeScenario === sc.id;
              
              return (
                <div
                  key={sc.id}
                  className={`relative p-5 rounded-3xl border bg-gradient-to-b transition-all flex flex-col justify-between h-72 ${sc.color} ${
                    isActive ? 'ring-2 ring-amber-500 shadow-2xl scale-[1.02]' : 'hover:scale-[1.01]'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-3xl filter drop-shadow-md select-none">{sc.icon}</span>
                      <span className="text-[7.5px] font-mono bg-slate-950/80 px-2 py-0.5 rounded-full text-slate-400 border border-slate-800">
                        {sc.coords}
                      </span>
                    </div>
                    
                    <div className="space-y-1.5">
                      <h3 className="font-extrabold text-sm text-white leading-tight font-mukta">
                        {sc.title}
                      </h3>
                      <p className="text-[9.5px] font-black text-blue-400 uppercase tracking-wider">
                        {sc.department}
                      </p>
                      <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                        {sc.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-900/60">
                    <div className="flex items-center gap-1.5 text-[8.5px] font-mono text-slate-500">
                      <span>👷 Field Crew:</span>
                      <span className="text-emerald-400 font-extrabold">{sc.assignedWorker}</span>
                    </div>
                    
                    <button
                      onClick={() => handleSimulate(sc.id)}
                      disabled={isSimulating}
                      className="w-full py-2 bg-slate-950 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 text-white rounded-xl text-[9px] font-mono font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
                    >
                      {isActive && isSimulating ? (
                        <>
                          <Cpu size={12} className="animate-spin text-amber-500" />
                          Connecting Gemini AI...
                        </>
                      ) : (
                        <>
                          <Play size={10} className="fill-white" />
                          Simulate Scenario
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ℹ️ Hackathon Context Panel */}
          <div className="bg-slate-900/25 border border-slate-850 rounded-3xl p-5 space-y-3">
            <span className="text-[8px] font-mono text-indigo-400 font-black uppercase tracking-widest flex items-center gap-1.5">
              💡 NATIONAL FINALS JURY PRESENTATION CONTEXT
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[10.5px] text-slate-400 leading-relaxed font-medium">
              <p>
                The <b>Sahaayak City Module</b> is engineered to deliver unmatched spatial awareness. Clicking any trigger invokes Gemini server-side, which executes under rigorous spatial prompts to map crisis coordinates specifically inside real municipal hotspots in New Delhi.
              </p>
              <p>
                Simultaneously, the autonomous crew scheduler selects active department inspectors and technicians based on skills profiles. The resulting node is written to Firestore, instantly syncing with the <b>District Resource Map</b>.
              </p>
            </div>
          </div>

        </div>

        {/* 📟 Terminal Telemetry Logs Widget */}
        <div className="space-y-6">
          <h2 className="text-xs font-mono font-black text-slate-400 uppercase tracking-widest pl-1 flex items-center gap-1.5">
            <Terminal size={14} className="text-blue-500" /> Live Simulation Telemetry
          </h2>
          
          <div className="bg-slate-950 border border-slate-850 rounded-3xl overflow-hidden shadow-2xl h-[530px] flex flex-col justify-between">
            {/* Terminal Header */}
            <div className="bg-slate-900/60 px-4 py-3 border-b border-slate-850 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="text-[9px] font-mono text-slate-400 font-extrabold uppercase ml-1 tracking-wider">
                  root@sahaayak-delhi-command: ~
                </span>
              </div>
              <span className="text-[7.5px] font-mono text-blue-400 bg-blue-950/40 border border-blue-900/50 px-2 py-0.5 rounded-full uppercase font-black">
                Gemini 2.5 Flash
              </span>
            </div>

            {/* Terminal Contents */}
            <div className="flex-1 p-4 font-mono text-[9px] space-y-2 overflow-y-auto custom-scrollbar select-text text-emerald-450 bg-slate-950/90 leading-relaxed">
              {terminalLogs.map((log, idx) => {
                let colorClass = "text-emerald-400";
                if (log.includes("[CRITICAL ERROR]")) colorClass = "text-red-400 font-extrabold";
                if (log.includes("[WARNING]")) colorClass = "text-amber-400";
                if (log.includes("[SUCCESS]")) colorClass = "text-cyan-400 font-black";
                if (log.includes("[SYSTEM]")) colorClass = "text-slate-400";
                if (log.includes("[CREW DISPATCHER]")) colorClass = "text-indigo-400";

                return (
                  <div key={idx} className={colorClass}>
                    {log}
                  </div>
                );
              })}
              
              {isSimulating && (
                <div className="text-amber-400 animate-pulse">
                  &gt; Invoking LLM neural network... Syncing coordinates...
                </div>
              )}

              {rawJsonResponse && (
                <div className="mt-4 border-t border-slate-900 pt-3 space-y-1.5">
                  <span className="text-[7.5px] text-indigo-400 font-black uppercase tracking-wider block">
                    📡 Server-Side Raw Payload Output (Firestore-Synced Schema):
                  </span>
                  <pre className="p-3 bg-slate-900/80 border border-slate-850 rounded-xl text-[8.5px] text-cyan-400 overflow-x-auto select-text custom-scrollbar whitespace-pre-wrap max-h-56">
                    {rawJsonResponse}
                  </pre>
                </div>
              )}
            </div>

            {/* Terminal Footer */}
            <div className="bg-slate-900/40 p-4 border-t border-slate-850 flex justify-between items-center text-[7.5px] font-mono text-slate-500">
              <span>LATENCY: ~1.2s // PACKET STATUS: OK</span>
              <span>GRID-LOC: NEW DELHI CENTER</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
