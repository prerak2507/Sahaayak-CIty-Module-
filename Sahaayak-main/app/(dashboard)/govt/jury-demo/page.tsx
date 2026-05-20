'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, Cpu } from 'lucide-react';

export default function RedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.push('/jury-demo');
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-100 p-6 space-y-4">
      <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 animate-spin">
        <Cpu size={24} />
      </div>
      <div className="text-center space-y-1.5">
        <h2 className="text-lg font-bold font-mukta flex items-center gap-2 justify-center">
          <ShieldAlert size={20} className="text-emerald-500" /> Redirecting to Standalone Deck...
        </h2>
        <p className="text-xs text-slate-400">
          Forwarding you to the public Sahaayak Jury Command Center at <a href="/jury-demo" className="text-emerald-400 hover:underline">/jury-demo</a>
        </p>
      </div>
    </div>
  );
}
