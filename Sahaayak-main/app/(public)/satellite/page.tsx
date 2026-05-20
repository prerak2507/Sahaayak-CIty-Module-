'use client';

import React, { useState } from 'react';
import { 
  ShieldAlert, Sparkles, Filter, Navigation, ArrowRight, CheckCircle2,
  AlertTriangle, Radio, RefreshCw, Layers, CheckCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import dynamic from 'next/dynamic';

const SatelliteMap = dynamic(() => import('@/components/satellite/SatelliteMap'), { 
  ssr: false, 
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-slate-900 border border-slate-800 rounded-[2rem]">
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 rounded-full border-4 border-slate-800 border-t-sky-500 animate-spin" />
        <p className="text-slate-400 text-xs font-semibold">Resolving High-Resolution Geodetic Tiles...</p>
      </div>
    </div>
  )
});

interface Anomaly {
  id: string;
  title: string;
  category: string;
  confidence: number;
  lat: number;
  lng: number;
  description: string;
}

export default function SatelliteIntelligence() {
  const [anomalies, setAnomalies] = useState<Anomaly[]>([
    { id: 'sat-1', title: 'Illegal Waste Dumping, Naroda', category: 'Waste Management', confidence: 94, lat: 23.0805, lng: 72.6482, description: 'Large volume of construction debris and raw plastic piling observed near the Naroda GIDC secondary boundary wall.' },
    { id: 'sat-2', title: 'Severe Road Breakdown, Prahladnagar', category: 'Road Surface', confidence: 89, lat: 23.0338, lng: 72.5123, description: 'Severe lateral cracking and asphalt crumbling detected on Judges Bungalow Road — suggests structural drainage backup.' },
    { id: 'sat-3', title: 'Footpath Encroachment, Maninagar', category: 'Encroachment', confidence: 82, lat: 22.9983, lng: 72.6025, description: 'Illegal construction of commercial stalls extending 1.5 meters into the public pedestrian lane near crossing.' },
    { id: 'sat-4', title: 'High-Density Waterlogging, Naroda', category: 'Waterlogging / Drainage', confidence: 91, lat: 23.0825, lng: 72.6412, description: 'Raw stormwater ponding detected at Naroda crossroads bypass node. System suggests drainage backup.' },
    { id: 'sat-5', title: 'Garbage Dump Pileup, Bodakdev', category: 'Waste Management', confidence: 78, lat: 23.0189, lng: 72.5034, description: 'Secondary landfill overflow detected. Organic matter observed outside the corporate bins.' }
  ]);

  const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(anomalies[0]);
  const [selectedDept, setSelectedDept] = useState('health_sanitation');
  const [ticketStatus, setTicketStatus] = useState<Record<string, boolean>>({});

  const handleConvertTicket = () => {
    if (!selectedAnomaly) return;
    setTicketStatus(prev => ({ ...prev, [selectedAnomaly.id]: true }));
    toast.success(`Success: Satellite anomaly successfully converted to verified Civic Issue! Dispatched to municipal department.`, { icon: '🛰️' });
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans pb-24 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* HEADER BAR */}
        {/* ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 rounded-[2rem] p-8 mb-8 backdrop-blur-md">
          <div className="space-y-1">
            <span className="text-[9px] font-black text-sky-400 uppercase tracking-[0.25em] bg-sky-950/80 px-3 py-1 rounded-full border border-sky-900/80">
              AI Remote Sensing Node
            </span>
            <h1 className="text-2xl md:text-3xl font-black font-mukta text-white mt-2 tracking-tight">
              Satellite Anomaly Intelligence — Ahmedabad Region
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Autonomous satellite remote sensing detecting illegal dumping, encroachments, and waterlogging
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 self-end">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
            </span>
            <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">Orbiting Live</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* THREE COLUMN GRID COMMAND LAYOUT */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-stretch">
          
          {/* Column 1: Left Anomaly List */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-6 flex flex-col justify-between space-y-4">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-2 block">
              Orbital Anomaly Logs
            </span>
            
            <div className="space-y-3 overflow-y-auto max-h-[480px] pr-1 flex-1">
              {anomalies.map((anom) => (
                <div 
                  key={anom.id}
                  onClick={() => setSelectedAnomaly(anom)}
                  className={`p-4 border rounded-2xl cursor-pointer transition-all duration-200 space-y-2 text-left relative overflow-hidden ${
                    selectedAnomaly?.id === anom.id 
                      ? 'bg-slate-900 border-sky-500/40' 
                      : 'bg-slate-950/80 border-slate-850 hover:border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">{anom.category}</span>
                    <span className="text-[9px] font-black text-sky-400 bg-sky-950/80 px-1.5 py-0.5 rounded border border-sky-900/80">{anom.confidence}% Confidence</span>
                  </div>
                  <h3 className="text-xs font-bold leading-relaxed text-slate-200 truncate">{anom.title}</h3>
                  
                  {ticketStatus[anom.id] && (
                    <span className="absolute bottom-2 right-2 text-[8px] font-black text-emerald-400 uppercase tracking-widest bg-emerald-950 px-2 py-0.5 rounded border border-emerald-900 flex items-center gap-0.5">
                      ✓ Sent
                    </span>
                  )}
                </div>
              ))}
            </div>

            <button 
              onClick={() => toast.success('Reloading satellite overlays...', { icon: '🔄' })}
              className="w-full py-2.5 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              <RefreshCw size={12} /> Sync Orbit Telemetry
            </button>
          </div>

          {/* Column 2 & 3: Geospatial Canvas */}
          <div className="lg:col-span-2 h-[550px] lg:h-auto rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl relative">
            <SatelliteMap 
              anomalies={anomalies}
              selectedAnomaly={selectedAnomaly}
              onSelectAnomaly={setSelectedAnomaly}
            />
          </div>

          {/* Column 4: Right AI Inspection & Action Drawer */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-6 flex flex-col justify-between">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[2px] mb-2 block text-left">
              AI Incident Telemetry
            </span>

            {selectedAnomaly ? (
              <div className="space-y-6 text-left flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-2">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Inspecting Target</span>
                    <h3 className="text-xs font-black text-white leading-relaxed">"{selectedAnomaly.title}"</h3>
                    <div className="flex justify-between items-center text-[10px] font-semibold text-sky-400 bg-sky-950/40 p-2 rounded-lg border border-sky-900/20 mt-2">
                      <span className="flex items-center gap-1"><Sparkles size={12} /> AI Confidence Rating</span>
                      <span>{selectedAnomaly.confidence}% Accurate</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Geodetic Location</span>
                    <p className="text-[11px] font-semibold text-slate-350 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-850">
                      Latitude: <span className="text-slate-200">{selectedAnomaly.lat.toFixed(4)}</span><br/>
                      Longitude: <span className="text-slate-200">{selectedAnomaly.lng.toFixed(4)}</span>
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider block">Observation Context</span>
                    <p className="text-[11px] font-semibold text-slate-350 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-850">
                      {selectedAnomaly.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-4">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">Assign Action Department</label>
                    <select 
                      value={selectedDept} 
                      onChange={(e) => setSelectedDept(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 text-sky-400 font-bold text-xs rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                    >
                      <option value="health_sanitation">Health & Sanitation (Garbage)</option>
                      <option value="pwd">PWD Road Engineering (Potholes)</option>
                      <option value="drainage">Sanitation & Drainage</option>
                      <option value="encroachment">Encroachment Eviction</option>
                    </select>
                  </div>

                  <button 
                    onClick={handleConvertTicket}
                    disabled={ticketStatus[selectedAnomaly.id]}
                    className={`w-full py-3 text-xs font-bold rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5 ${
                      ticketStatus[selectedAnomaly.id] 
                        ? 'bg-emerald-950 border border-emerald-800 text-emerald-400' 
                        : 'bg-sky-750 hover:bg-sky-650 text-white'
                    }`}
                  >
                    {ticketStatus[selectedAnomaly.id] ? (
                      <>
                        <CheckCircle size={14} /> Dispatched verified ticket
                      </>
                    ) : (
                      <>
                        Convert to verified ticket
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-24 text-slate-500 text-xs">
                Select an anomaly pin on the map or from logs to inspect orbital details.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
