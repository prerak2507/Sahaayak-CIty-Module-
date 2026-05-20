'use client';

import React from 'react';
import Link from 'next/link';
import { Building2, CloudRain, ShieldAlert, ArrowRight } from 'lucide-react';

export function GovernmentSection() {
  const cards = [
    {
      title: 'Municipal Commissioner Dashboard',
      description: 'See all wards in one view. Real-time issue counts, SLA compliance, and ward performance ranking — normalised by population for fair comparison.',
      icon: <Building2 size={24} className="text-[#0F766E]" />,
      link: '/government',
      badge: 'Sahaayak Command Hub'
    },
    {
      title: 'Flood Intelligence',
      description: 'AI cross-references open drain complaints with weather forecasts. Get flood risk alerts 24 hours before it rains — not after.',
      icon: <CloudRain size={24} className="text-[#D97706]" />,
      link: '/government',
      badge: 'AI Predictive'
    },
    {
      title: 'Satellite Monitoring',
      description: 'Google Maps satellite imagery analysed by AI to detect illegal dumping, waterlogging, and encroachments before citizens report them.',
      icon: <ShieldAlert size={24} className="text-[#DC2626]" />,
      link: '/satellite',
      badge: 'Satellite AI'
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50 border-t border-[var(--border)] relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] font-black text-[#0F766E] uppercase tracking-[0.25em] bg-teal-50 px-3 py-1 rounded-full border border-teal-100/80">
            Sahaayak Control Suite
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-mukta text-[var(--ink)] mt-4">
            Built for Municipal Commissioner. <span className="text-[#0F766E]">Powered by AI.</span>
          </h2>
          <p className="text-base text-[var(--ink-muted)] mt-4 leading-relaxed font-medium">
            Sahaayak gives the Municipal Commissioner and ward officers the ultimate smart city command deck.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div 
              key={i} 
              className="group bg-white border border-[var(--border)] hover:border-teal-500/30 rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4">
                <span className="text-[8px] font-black uppercase tracking-widest bg-slate-50 text-slate-450 px-2 py-0.5 rounded border border-slate-100">
                  {card.badge}
                </span>
              </div>
              <div className="space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center border border-slate-150 group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold font-mukta text-[var(--ink)] group-hover:text-[#0F766E] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-muted)] leading-relaxed font-semibold">
                    {card.description}
                  </p>
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-slate-50">
                <Link 
                  href={card.link}
                  className="inline-flex items-center gap-1.5 text-[10px] font-black text-[#0F766E] uppercase tracking-wider hover:gap-2.5 transition-all"
                >
                  Explore Dashboard <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link 
            href="/government"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0F766E] hover:bg-[#0d645e] text-white rounded-xl font-mukta font-extrabold text-sm tracking-wide shadow-lg hover:shadow-teal-500/10 hover:scale-105 active:scale-95 transition-all"
          >
            Explore Municipal Commissioner Dashboard <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
