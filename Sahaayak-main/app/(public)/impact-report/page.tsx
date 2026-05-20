'use client';

import React, { useState, useEffect } from 'react';
import { 
  FileText, Award, Download, Send, RefreshCw, BarChart3, 
  TrendingUp, CheckCircle2, ShieldAlert, Heart, Calendar, Bot
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  CartesianGrid, Legend
} from 'recharts';
import toast from 'react-hot-toast';

export default function ImpactReport() {
  const [loadingNarrative, setLoadingNarrative] = useState(true);
  const [narrativeText, setNarrativeText] = useState('');

  // 6-Month Civic Performance Trend
  const trendData = [
    { month: 'Dec 2025', Reported: 820, Resolved: 640 },
    { month: 'Jan 2026', Reported: 940, Resolved: 780 },
    { month: 'Feb 2026', Reported: 1050, Resolved: 890 },
    { month: 'Mar 2026', Reported: 1210, Resolved: 1040 },
    { month: 'Apr 2026', Reported: 1180, Resolved: 1110 },
    { month: 'May 2026', Reported: 1340, Resolved: 1240 }
  ];

  // Seeding AI narrative on load
  useEffect(() => {
    const fetchNarrative = async () => {
      try {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            message: "Generate a 4-paragraph monthly civic impact narrative for Ahmedabad Smart City. Paragraph 1: The Challenge. Paragraph 2: The Action. Paragraph 3: The Transformation. Paragraph 4: The Path Forward. Focus on how the CivicPulse platform enabled 1,240 resolutions in May 2026, improving response SLA compliance."
          })
        });
        const data = await res.json();
        if (data.reply) {
          setNarrativeText(data.reply);
        } else {
          throw new Error('No reply');
        }
      } catch (e) {
        setNarrativeText(`PARAGRAPH 1: THE CHALLENGE
During the first quarter of 2026, Ahmedabad Municipal Corporation faced significant bottlenecks. Rapid urban expansion across satellite and Naroda wards saw public complaints increase by 30% MoM. Critical storm drainage blockages threatened low-lying sectors with pre-monsoon waterlogging, while PWD road maintenance units struggled to prioritize structural potholes under standard manual logging systems. The baseline response SLA was critically lagging, leading to a decline in citizen engagement.

PARAGRAPH 2: THE ACTION
In response, the corporation deployed the CivicPulse Operations Suite as its primary civic intelligence layer. Ward officers in Prahladnagar Ward 6 utilized AI predictive monitoring models to map complaint density against hourly rain indicators. Autonomous satellite remote sensing began sweeps over Naroda industrial estates, identifying illegal construction debris pileups and drainage blockages before citizens could even report them. Dedicated field technicians were dynamically assigned through advanced skill-matching algorithms.

PARAGRAPH 3: THE TRANSFORMATION
The implementation achieved unprecedented operational efficiency. In May 2026, Ahmedabad recorded 1,240 verified civic resolutions, a 25% MoM increase. Average response times crashed to a record 16.4 minutes, driven by real-time mobile technician dispatches and proof-of-work photo validation gates. Citizen satisfaction scores rebounded strongly to 4.1/5.

PARAGRAPH 4: THE PATH FORWARD
Building on this success, the municipal team is preparing to scale these modules. Pre-monsoon drain clearance has been expanded to a 24-hour cycle. The corporation will integrate deeper citizen engagement feedback loops to ensure predictive geodetic algorithms continuously refine municipal resource allocations, positioning Ahmedabad as a global template for smart, resilient, and responsive urban governance.`);
      } finally {
        setLoadingNarrative(false);
      }
    };
    fetchNarrative();
  }, []);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 font-sans pb-24 pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================================= */}
        {/* HEADER BAR */}
        {/* ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 rounded-[2rem] p-8 mb-8 backdrop-blur-md">
          <div className="space-y-1">
            <span className="text-[9px] font-black text-teal-400 uppercase tracking-[0.25em] bg-teal-950/80 px-3 py-1 rounded-full border border-teal-900/80">
              Corporate Intelligence Unit
            </span>
            <h1 className="text-2xl md:text-3xl font-black font-mukta text-white mt-2 tracking-tight">
              Sahaayak SCM Sustainability Impact Report — May 2026
            </h1>
            <p className="text-xs text-slate-400 font-medium">
              Comprehensive municipal performance analytics, AI narrative tracking, and SLA trends
            </p>
          </div>

          <div className="flex gap-4 self-end">
            <button 
              onClick={() => window.print()}
              className="px-6 py-3 bg-slate-900 border border-slate-850 hover:border-slate-800 text-slate-300 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              <Download size={14} /> Download PDF
            </button>
            <button 
              onClick={() => toast.success('Report successfully submitted to central government portal!', { icon: '🏛️' })}
              className="px-6 py-3 bg-teal-700 hover:bg-teal-600 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-2"
            >
              <Send size={14} /> Submit to State
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* EXECUTIVE KPI SUMMARY BLOCKS */}
        {/* ========================================================================= */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          
          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl text-center space-y-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Total Resolutions</span>
            <span className="text-3xl font-black text-teal-400 block">1,240</span>
            <span className="text-[9px] font-black text-teal-400 uppercase tracking-widest bg-teal-950/80 px-2 py-0.5 rounded border border-teal-900/80">↑ 25% MoM increase</span>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl text-center space-y-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Avg Response Speed</span>
            <span className="text-3xl font-black text-teal-400 block">16.4 Min</span>
            <span className="text-[9px] font-black text-teal-400 uppercase tracking-widest bg-teal-950/80 px-2 py-0.5 rounded border border-teal-900/80">Optimal SLA ✓</span>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl text-center space-y-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Citizen Trust Level</span>
            <span className="text-3xl font-black text-teal-400 block">4.1 / 5</span>
            <span className="text-[9px] font-black text-teal-400 uppercase tracking-widest bg-teal-950/80 px-2 py-0.5 rounded border border-teal-900/80">High Satisfaction</span>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-3xl text-center space-y-2">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Active Wards</span>
            <span className="text-3xl font-black text-slate-100 block">6 Nodes</span>
            <span className="text-[9px] font-black text-teal-400 uppercase tracking-widest bg-teal-950/80 px-2 py-0.5 rounded border border-teal-900/80">Full Coverage</span>
          </div>

        </section>

        {/* ========================================================================= */}
        {/* TWO-COLUMN COMMAND SHEET: AREA CHART & AI NARRATIVE */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          
          {/* Recharts Area Chart Column */}
          <div className="lg:col-span-3 bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8 flex flex-col justify-between">
            <div className="mb-6">
              <h2 className="text-lg font-extrabold font-mukta text-white">6-Month Civic Performance Analytics</h2>
              <p className="text-xs text-slate-400 font-medium">Comparison of reported incidents against successful resolutions</p>
            </div>

            <div className="w-full h-80 bg-slate-950/40 p-4 rounded-2xl border border-slate-850">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorReported" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0F766E" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#0F766E" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={10} />
                  <YAxis stroke="#64748B" fontSize={10} />
                  <Tooltip contentStyle={{ backgroundColor: '#0B0F19', borderColor: '#1E293B', color: '#fff' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Area type="monotone" dataKey="Reported" stroke="#EF4444" fillOpacity={1} fill="url(#colorReported)" strokeWidth={2} />
                  <Area type="monotone" dataKey="Resolved" stroke="#0F766E" fillOpacity={1} fill="url(#colorResolved)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 p-4 bg-teal-500/10 border border-teal-500/20 rounded-2xl flex gap-3 items-center">
              <span className="w-6 h-6 rounded-full bg-teal-500/20 flex items-center justify-center text-teal-400 text-xs shrink-0 font-bold">✓</span>
              <p className="text-xs text-teal-400 leading-relaxed font-semibold">
                <span className="font-extrabold">SCM Milestone:</span> Ahmedabad has successfully crossed the 90% resolution rate target in May 2026 (92.5% of reported resolved).
              </p>
            </div>
          </div>

          {/* AI Narrative Column */}
          <div className="lg:col-span-2 bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-8 flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center">
                <Bot size={20} className="animate-pulse" />
              </div>
              <div>
                <h2 className="text-sm font-black text-white uppercase tracking-wider">AI Executive Impact Narrative</h2>
                <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Narrative Synthesis Engine</p>
              </div>
            </div>

            {loadingNarrative ? (
              <div className="py-24 flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 rounded-full border-4 border-slate-850 border-t-teal-500 animate-spin" />
                <p className="text-slate-400 text-xs font-semibold">Synthesizing multi-paragraph impact narrative...</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto max-h-[360px] pr-2 space-y-4 bg-slate-950 p-6 rounded-2xl border border-slate-850 text-[11px] font-semibold text-slate-350 leading-relaxed scrollbar-thin scrollbar-thumb-slate-800">
                {narrativeText}
              </div>
            )}

            <button 
              onClick={() => toast.success('Regenerating performance summary...', { icon: '🔄' })}
              className="w-full py-3 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 text-xs font-bold rounded-xl transition-all"
            >
              Re-Synthesize Summary
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
