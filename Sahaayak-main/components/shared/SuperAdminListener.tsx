'use client';

import { useEffect, useState } from 'react';
import { useSuperAdminStore } from '@/stores/superAdminStore';
import { Terminal, Settings, MapPin, Sparkles, RefreshCw, X, Activity, ShieldCheck, Cpu } from 'lucide-react';
import { db } from '@/lib/firebase/config';
import { collection, query, orderBy, onSnapshot, doc, limit, setDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';

export function SuperAdminListener() {
  const { showLoginModal, setShowLoginModal, isActive, activate, deactivate, isImpersonating, impersonatedUser, stopImpersonation } = useSuperAdminStore();
  
  // Developer Panel Local States
  const [isOpen, setIsOpen] = useState(false);
  const [activeCity, setActiveCity] = useState<'delhi' | 'mumbai' | 'disabled'>('delhi');
  const [telemetryLogs, setTelemetryLogs] = useState<any[]>([]);
  const [isUpdatingCity, setIsUpdatingCity] = useState(false);

  // Keyboard shortcut handler
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.altKey && e.key === 'a') {
        e.preventDefault();
        if (isActive) {
          deactivate();
          setIsOpen(false);
        } else {
          setShowLoginModal(true);
        }
      }
      if (e.key === 'Escape' && isActive) {
        deactivate();
        setIsOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isActive, deactivate, setShowLoginModal]);

  // Subscribe to real-time geofence configurations in Firestore
  useEffect(() => {
    const unsubscribe = onSnapshot(doc(db, 'system_config', 'geofence_settings'), (docSnap) => {
      if (docSnap.exists()) {
        setActiveCity(docSnap.data()?.active_city || 'delhi');
      }
    }, (err) => {
      console.warn("Error subscribing to geofence configurations:", err);
    });
    return () => unsubscribe();
  }, []);

  // Subscribe to live telemetry stream from Firestore when panel is open
  useEffect(() => {
    if (!isOpen) return;

    const q = query(
      collection(db, 'telemetry_logs'),
      orderBy('timestamp', 'desc'),
      limit(4)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const logs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTelemetryLogs(logs.reverse()); // Show chronological order in terminal
    }, (err) => {
      console.warn("Telemetry subscription failed inside Dev Suite:", err);
    });

    return () => unsubscribe();
  }, [isOpen]);

  // Handler to update sector globally via API
  const handleUpdateSector = async (sector: 'delhi' | 'mumbai' | 'disabled') => {
    setIsUpdatingCity(true);
    const toastId = toast.loading(`Updating municipal sector to ${sector.toUpperCase()}...`, { id: 'dev-sector-toast' });
    
    try {
      const res = await fetch('/api/govt/jury-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'update_geofence_sector', sector })
      });
      
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || "Failed to update sector");
      
      toast.success(`Active Sector Sync: ${sector.toUpperCase()} Active!`, { id: toastId, icon: '🗺️' });
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to sync sector", { id: toastId });
    } finally {
      setIsUpdatingCity(false);
    }
  };

  // Dispatch custom location spoof event for report page listener
  const spoofLocation = (lat: number, lng: number, label: string) => {
    const event = new CustomEvent('sahaayak:spoof-location', {
      detail: { lat, lng }
    });
    window.dispatchEvent(event);
    toast.success(`Geodetic mock injected: ${label} [${lat}, ${lng}]`, { icon: '📍' });
  };

  return (
    <>
      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70" onClick={() => setShowLoginModal(false)}>
          <div
            className="w-80 rounded-xl p-6"
            style={{ background: '#0A0A0A', border: '1px solid #222' }}
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs mb-4" style={{ color: '#666', fontFamily: 'monospace' }}>Developer Access</p>
            <input
              type="email"
              placeholder="Email"
              className="w-full px-3 py-2 rounded-lg text-sm mb-3"
              style={{ background: '#111', border: '1px solid #333', color: '#eee' }}
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full px-3 py-2 rounded-lg text-sm mb-4"
              style={{ background: '#111', border: '1px solid #333', color: '#eee' }}
            />
            <button
              onClick={() => {
                activate();
                setIsOpen(true);
              }}
              className="w-full py-2 rounded-lg text-sm font-medium"
              style={{ background: '#DC2626', color: 'white' }}
            >
              Enter Dev Mode
            </button>
          </div>
        </div>
      )}

      {/* Floating Gear / Trigger Button (Always visible for easy hackathon demo) */}
      <button
        onClick={() => {
          if (!isActive) {
            activate();
          }
          setIsOpen(!isOpen);
        }}
        className="fixed bottom-4 right-4 z-[90] w-12 h-12 bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-emerald-400 rounded-full flex items-center justify-center shadow-2xl border border-slate-800 hover:border-emerald-500/50 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
        title="Toggle Developer Options"
      >
        {isOpen ? <X size={20} className="animate-spin-once" /> : <Settings size={20} className="animate-pulse" />}
      </button>

      {/* Expanded Glassmorphic Developer Options Panel */}
      {isOpen && isActive && (
        <div 
          className="fixed bottom-20 right-4 z-[100] w-80 bg-slate-950/95 border border-slate-800 rounded-3xl p-5 shadow-2xl backdrop-blur-md animate-fade-in font-sans space-y-4 text-slate-200"
          style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-slate-850 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-extrabold text-xs tracking-wider font-mono text-white uppercase">Sahaayak Dev Suite</h3>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-slate-500 hover:text-white transition-all cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {/* 1. Global Geofence Municipal Sector Configuration */}
          <div className="space-y-2">
            <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-black block">
              Active Municipal Sector:
            </label>
            <select
              value={activeCity}
              disabled={isUpdatingCity}
              onChange={(e) => handleUpdateSector(e.target.value as any)}
              className="w-full bg-slate-900 border border-slate-805 hover:border-slate-700 text-xs text-slate-100 py-2 px-3 rounded-xl outline-none cursor-pointer focus:ring-1 focus:ring-emerald-500/30 font-semibold"
            >
              <option value="delhi">Delhi NCR (Turf.js Polygon)</option>
              <option value="mumbai">Mumbai Zonal (Strict Bounding Box)</option>
              <option value="disabled">Global Bypass (Developer Mode)</option>
            </select>
          </div>

          {/* Quick Active Status Indicators */}
          <div className="flex gap-2">
            <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded-full border ${
              activeCity === 'delhi' ? 'bg-emerald-950/50 border-emerald-900 text-emerald-400' :
              activeCity === 'mumbai' ? 'bg-indigo-950/50 border-indigo-900 text-indigo-400' :
              'bg-amber-950/50 border-amber-900 text-amber-400 animate-pulse'
            }`}>
              {activeCity === 'delhi' ? 'DELHI ACTIVE' : activeCity === 'mumbai' ? 'MUMBAI ACTIVE' : 'BYPASS MODE'}
            </span>
            <span className="text-[8px] font-mono text-slate-500 uppercase py-0.5">
              Synced to Firestore
            </span>
          </div>

          {/* 2. Geodetic Coordinate Spoofers */}
          <div className="space-y-2">
            <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-black block">
              Inject Mock Location (On /report):
            </label>
            
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
              <button
                onClick={() => spoofLocation(28.6329, 77.2238, "Delhi Minto Bridge")}
                className="py-2 bg-slate-900 hover:bg-slate-850 hover:text-emerald-400 border border-slate-805 rounded-xl transition-all cursor-pointer text-left px-2.5 flex items-center gap-1.5 font-bold"
              >
                <MapPin size={10} className="text-emerald-500" /> Delhi Inside
              </button>
              <button
                onClick={() => spoofLocation(18.9220, 72.8347, "Mumbai Gateway")}
                className="py-2 bg-slate-900 hover:bg-slate-850 hover:text-emerald-400 border border-slate-805 rounded-xl transition-all cursor-pointer text-left px-2.5 flex items-center gap-1.5 font-bold"
              >
                <MapPin size={10} className="text-emerald-500" /> Mumbai Inside
              </button>
              <button
                onClick={() => spoofLocation(28.4595, 77.0266, "Gurugram")}
                className="py-2 bg-slate-900 hover:bg-slate-850 hover:text-red-400 border border-slate-805 rounded-xl transition-all cursor-pointer text-left px-2.5 flex items-center gap-1.5 font-bold"
              >
                <X size={10} className="text-red-500" /> Delhi Outside
              </button>
              <button
                onClick={() => spoofLocation(18.5204, 73.8567, "Pune")}
                className="py-2 bg-slate-900 hover:bg-slate-850 hover:text-red-400 border border-slate-805 rounded-xl transition-all cursor-pointer text-left px-2.5 flex items-center gap-1.5 font-bold"
              >
                <X size={10} className="text-red-500" /> Mumbai Outside
              </button>
            </div>
            <span className="text-[7.5px] font-sans text-slate-500 block leading-normal pt-0.5">
              💡 Tip: Navigate to `/report` and click these buttons to instantly center the map on the spoofed coordinate and run dynamic boundary validations!
            </span>
          </div>

          {/* 3. Real-Time Telemetry Preview */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-black block flex items-center gap-1">
                <Terminal size={10} className="text-emerald-500 animate-pulse" /> Live Telemetry Feed:
              </label>
              <span className="text-[7.5px] font-mono text-slate-600">LIMIT: 4 Pings</span>
            </div>

            <div className="bg-slate-950 border border-slate-900 rounded-xl p-3 font-mono text-[8px] space-y-1.5 max-h-36 overflow-y-auto custom-scrollbar select-text leading-relaxed">
              {telemetryLogs.length === 0 ? (
                <div className="text-slate-600">[SYSTEM] Awaiting real-time telemetry logs...</div>
              ) : (
                telemetryLogs.map((log) => {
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
                  }

                  return (
                    <div key={log.id} className={colorClass}>
                      &gt; {log.message}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Footer Controls */}
          <div className="flex justify-between items-center text-[8px] font-mono border-t border-slate-850 pt-3 text-slate-500">
            <span>SUPER ADMIN DEV MODE</span>
            <button 
              onClick={() => {
                deactivate();
                setIsOpen(false);
              }}
              className="text-red-400 hover:text-red-300 font-extrabold cursor-pointer"
            >
              Exit Dev Mode
            </button>
          </div>
        </div>
      )}

      {/* Impersonation banner */}
      {isActive && isImpersonating && impersonatedUser && (
        <div
          className="fixed top-0 left-0 right-0 z-[99] py-1 text-center text-xs font-medium flex items-center justify-center gap-3"
          style={{ background: '#DC2626', color: 'white' }}
        >
          <span>IMPERSONATING {impersonatedUser.name} — {impersonatedUser.role}</span>
          <button
            onClick={stopImpersonation}
            className="px-2 py-0.5 rounded text-xs font-bold"
            style={{ background: 'rgba(255,255,255,0.2)' }}
          >
            Stop Impersonating
          </button>
        </div>
      )}
    </>
  );
}
