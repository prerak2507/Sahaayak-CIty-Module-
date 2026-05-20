'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { UserRole } from '@/types';
import { Shield, Building2, UserCircle, Map, LayoutDashboard, Send } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [loginMode, setLoginMode] = useState<'otp' | 'dev'>('otp');
  const router = useRouter();
  const loginAsDemo = useAuthStore(s => s.loginAsDemo);

  const handleDemoLogin = (roleOrKey: string) => {
    if (roleOrKey === 'public') {
      router.push('/');
      return;
    }
    loginAsDemo(roleOrKey);
    toast.success(`Logged in successfully!`);
    
    // Redirect based on role or sub-identity key
    if (roleOrKey.startsWith('govt_') || roleOrKey === 'govt_officer') {
      router.push('/govt/dashboard');
    } else {
      switch (roleOrKey) {
        case 'volunteer': router.push('/volunteer/dashboard'); break;
        case 'ngo_coordinator': router.push('/ngo/dashboard'); break;
        case 'platform_admin': router.push('/admin/overview'); break;
        default: router.push('/');
      }
    }
  };

  const handleDevLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone === 'ADMIN' && password === 'Admin_seva') {
      loginAsDemo('platform_admin');
      toast.success('Super Admin Mode: Global Access Granted', {
        icon: '🛡️',
        style: { background: '#1e1b4b', color: '#fff' }
      });
      window.location.href = '/admin/super';
    } else {
      toast.error('Invalid Developer Credentials');
    }
  };

  return (
    <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row border border-[var(--border)]">
      {/* Left Panel - Branding */}
      <div className="w-full md:w-5/12 bg-[var(--sidebar-bg)] p-8 text-white flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 mb-8">
            <span className="text-3xl font-bold font-mukta text-[var(--saffron)]">Sahaayak</span>
          </div>
          <h2 className="text-2xl font-bold font-mukta mb-4">Connecting community needs to volunteers in minutes.</h2>
          <p className="text-gray-600 text-sm mb-8">
            Join thousands of volunteers and NGOs working together to create measurable impact across India.
          </p>
          
          <div className="space-y-4">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <p className="text-sm italic text-gray-300">"Sahaayak completely transformed how we respond during floods. We found volunteers in 10 minutes instead of hours."</p>
              <p className="text-xs text-[var(--saffron)] mt-2 font-bold">— Sanjeevani Relief NGO</p>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <p className="text-sm italic text-gray-300">"I love being able to help out in my own neighborhood and track the real impact I'm making."</p>
              <p className="text-xs text-[var(--saffron)] mt-2 font-bold">— Arjun M., Volunteer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login */}
      <div className="w-full md:w-7/12 p-8 md:p-12 flex flex-col">
        
        {/* Demo Section */}
        <div className="mb-10">
          <h3 className="text-sm font-bold text-[var(--ink-muted)] uppercase tracking-wider mb-4">
            Try Sahaayak instantly (No signup needed)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button 
              onClick={() => handleDemoLogin('volunteer')}
              className="flex items-center gap-3 p-3 rounded-xl border border-[var(--saffron)] bg-[var(--saffron-light)] text-[var(--saffron-dark)] hover:bg-[var(--saffron)] hover:text-white transition-all text-left"
            >
              <UserCircle size={24} />
              <div>
                <p className="font-bold font-mukta">Volunteer</p>
                <p className="text-xs opacity-80">Arjun Mehta, Rajkot</p>
              </div>
            </button>
            
            <button 
              onClick={() => handleDemoLogin('ngo_coordinator')}
              className="flex items-center gap-3 p-3 rounded-xl border border-[var(--teal)] bg-[var(--teal-light)] text-[var(--teal-dark)] hover:bg-[var(--teal)] hover:text-white transition-all text-left"
            >
              <Building2 size={24} />
              <div>
                <p className="font-bold font-mukta">NGO Coordinator</p>
                <p className="text-xs opacity-80">Disha Foundation</p>
              </div>
            </button>
            
            <button 
              onClick={() => handleDemoLogin('platform_admin')}
              className="flex items-center gap-3 p-3 rounded-xl border border-slate-300 bg-slate-55 text-slate-700 hover:bg-slate-700 hover:text-white transition-all text-left"
            >
              <LayoutDashboard size={24} />
              <div>
                <p className="font-bold font-mukta">Platform Admin</p>
                <p className="text-xs opacity-80">Global Access</p>
              </div>
            </button>
            
            <div className="col-span-1 sm:col-span-2 border-t border-slate-100 pt-3 mt-1">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">🏢 RMC Municipal Roles (Choose a specific tier):</p>
            </div>

            {/* RMC Executive Commissioner */}
            <button 
              onClick={() => handleDemoLogin('govt_officer')}
              className="flex items-center gap-3.5 p-4 rounded-2xl border border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50/80 text-blue-900 hover:from-blue-600 hover:to-indigo-600 hover:text-white transition-all text-left shadow-md col-span-1 sm:col-span-2 group"
            >
              <Shield size={28} className="text-blue-600 group-hover:text-white transition-colors" />
              <div>
                <p className="font-extrabold font-mukta text-xs flex items-center gap-1.5 text-blue-950 group-hover:text-white transition-colors">
                  👑 RMC Executive Commissioner 
                  <span className="text-[8px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded font-black group-hover:bg-white/20 group-hover:text-white">EXECUTIVE</span>
                </p>
                <p className="text-[9px] opacity-80 font-semibold mt-0.5 text-slate-600 group-hover:text-blue-100 transition-colors">Dr. Kavita Patel — City KPIs, AI balances, global operations.</p>
              </div>
            </button>

            {/* RMC Department HOD */}
            <button 
              onClick={() => handleDemoLogin('govt_worker_pwd')}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 text-indigo-950 hover:bg-indigo-650 hover:text-white transition-all text-left group"
            >
              <Building2 size={24} className="text-indigo-600 group-hover:text-white" />
              <div>
                <p className="font-extrabold font-mukta text-xs text-indigo-950 group-hover:text-white">🏢 PWD Roads Director</p>
                <p className="text-[9px] opacity-80 font-medium text-slate-500 group-hover:text-indigo-100">Rajesh Kumar — Scoped PWD crew dispatches, HOD directives.</p>
              </div>
            </button>

            {/* RMC Field Technician */}
            <button 
              onClick={() => handleDemoLogin('govt_employee_pwd')}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-emerald-250 bg-emerald-50/50 text-emerald-950 hover:bg-emerald-650 hover:text-white transition-all text-left group"
            >
              <UserCircle size={24} className="text-emerald-700 group-hover:text-white" />
              <div>
                <p className="font-extrabold font-mukta text-xs text-emerald-950 group-hover:text-white">👷 PWD Asphalt Lead</p>
                <p className="text-[9px] opacity-80 font-medium text-slate-655 group-hover:text-emerald-100">Jayesh Rathod — Resolve dispatches, live GPS tracker.</p>
              </div>
            </button>
            
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-[var(--border)]" />
          <span className="text-xs text-[var(--ink-faint)] uppercase font-semibold">Or manual login</span>
          <div className="flex-1 h-px bg-[var(--border)]" />
        </div>

        <div className="flex gap-4 mb-6 relative">
          <button 
            type="button" 
            onClick={() => setLoginMode('otp')}
            className={`flex-1 py-2 text-sm font-bold border-b-2 transition-colors ${loginMode === 'otp' ? 'border-[var(--saffron)] text-[var(--saffron)]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            OTP Login
          </button>
          <button 
            type="button" 
            onClick={() => setLoginMode('dev')}
            className={`flex-1 py-2 text-sm font-bold border-b-2 transition-colors ${loginMode === 'dev' ? 'border-[var(--saffron)] text-[var(--saffron)]' : 'border-transparent text-gray-400 hover:text-gray-600'}`}
          >
            Developer Login
          </button>
        </div>

        {loginMode === 'otp' ? (
          <div className="text-center py-6 text-gray-600 bg-[var(--surface-2)] rounded-xl border border-[var(--border)]">
            OTP Services disabled for local dev. Use Demo Buttons or Developer Login.
          </div>
        ) : (
          <form onSubmit={handleDevLogin} className="space-y-4 max-w-sm mx-auto w-full">
            <div>
              <label className="block text-sm font-medium text-[var(--ink)] mb-1">Developer ID</label>
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="ADMIN"
                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] focus:ring-2 focus:ring-[var(--saffron-glow)] focus:border-[var(--saffron)] transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[var(--ink)] mb-1">Developer Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Admin_seva"
                className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] focus:ring-2 focus:ring-[var(--saffron-glow)] focus:border-[var(--saffron)] transition-all outline-none"
              />
            </div>
            <button type="submit" className="btn-primary w-full justify-center py-3 text-base flex gap-2 shadow-[0_4px_20px_var(--saffron-glow)]">
              Authorize Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
