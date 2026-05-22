'use client';
import React, { useMemo } from 'react';
import { TrendingUp, Target, Clock, Zap, BarChart4, PieChart } from 'lucide-react';
import toast from 'react-hot-toast';
import { useGovtStore } from '@/stores/govtStore';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
  LineChart, Line, AreaChart, Area
} from 'recharts';

export default function Page() {
  const { cityWards } = useGovtStore();

  // Aggregate ward data for charts
  const chartData = useMemo(() => {
    const wards = cityWards['Delhi'] || [];
    return wards.map(w => ({
      name: w.name,
      SLA_Compliance: w.sla,
      Open_Issues: w.open,
      Critical_Issues: w.red,
      Resolved_Issues: w.green
    }));
  }, [cityWards]);

  const globalStats = useMemo(() => {
    const wards = cityWards['Delhi'] || [];
    const totalOpen = wards.reduce((sum, w) => sum + w.open, 0);
    const avgSla = wards.reduce((sum, w) => sum + w.sla, 0) / (wards.length || 1);
    const totalCritical = wards.reduce((sum, w) => sum + w.red, 0);
    
    return {
      totalOpen,
      avgSla: Math.round(avgSla),
      totalCritical
    };
  }, [cityWards]);

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500 min-h-[calc(100vh-80px)]">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div>
          <span className="text-[9px] font-mono text-indigo-600 font-extrabold uppercase tracking-widest flex items-center gap-1 mb-1">
            <BarChart4 size={12} className="text-indigo-600" /> Executive Analytics Engine
          </span>
          <h1 className="text-3xl font-black font-mukta text-slate-800 tracking-tight">District Benchmarks</h1>
          <p className="text-slate-500 text-xs mt-1">Real-time data visualization driven by live ward metrics.</p>
        </div>
        <button 
          onClick={() => toast.success('Recalculating district growth index...')} 
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-2 transition-all shadow-md shadow-indigo-600/20 active:scale-95"
        >
          <TrendingUp size={14} /> Run Performance Audit
        </button>
      </div>

      {/* KPI Ribbons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
         {[
           { l: 'Total Open Issues', v: globalStats.totalOpen, i: <Clock size={24} />, c: 'text-amber-500 bg-amber-50 border-amber-100' },
           { l: 'Critical Red Alerts', v: globalStats.totalCritical, i: <Zap size={24} />, c: 'text-red-500 bg-red-50 border-red-100' },
           { l: 'Avg SLA Compliance', v: `${globalStats.avgSla}%`, i: <Target size={24} />, c: 'text-emerald-500 bg-emerald-50 border-emerald-100' },
           { l: 'Resolution Velocity', v: '+12.4%', i: <TrendingUp size={24} />, c: 'text-blue-500 bg-blue-50 border-blue-100' },
         ].map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-5 shadow-sm hover:shadow-md transition-all">
               <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${s.c}`}>
                 {s.i}
               </div>
               <div>
                 <p className="text-3xl font-black text-slate-800 tracking-tight leading-none">{s.v}</p>
                 <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-2">{s.l}</p>
               </div>
            </div>
         ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         
         {/* Chart 1: SLA Compliance by Ward */}
         <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[400px]">
            <div className="flex justify-between items-center mb-6">
               <h3 className="font-extrabold text-slate-700 text-sm flex items-center gap-2 uppercase tracking-wider">
                 <Target size={16} className="text-indigo-500" /> SLA Compliance by Ward
               </h3>
            </div>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} domain={[0, 100]} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: '#f8fafc' }}
                  />
                  <Bar dataKey="SLA_Compliance" fill="#4f46e5" radius={[6, 6, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>

         {/* Chart 2: Incident Volume Spread */}
         <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col h-[400px]">
            <div className="flex justify-between items-center mb-6">
               <h3 className="font-extrabold text-slate-700 text-sm flex items-center gap-2 uppercase tracking-wider">
                 <PieChart size={16} className="text-rose-500" /> Incident Volume Spread
               </h3>
            </div>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorOpen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                  <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }} />
                  <Area type="monotone" dataKey="Open_Issues" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorOpen)" />
                  <Area type="monotone" dataKey="Resolved_Issues" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorResolved)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

      </div>
    </div>
  );
}
