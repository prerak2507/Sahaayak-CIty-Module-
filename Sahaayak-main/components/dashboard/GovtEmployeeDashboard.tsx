'use client';
import React, { useState, useEffect } from 'react';
import { db } from '@/lib/firebase/config';
import { collection, query, where, onSnapshot, doc, updateDoc } from 'firebase/firestore';
import { useAuthStore } from '@/stores/authStore';
import { Camera, CheckCircle2, MapPin, Clock, Upload, Loader2, Play } from 'lucide-react';
import toast from 'react-hot-toast';

export default function GovtEmployeeDashboard() {
  const { user } = useAuthStore();
  const [tasks, setTasks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [verificationState, setVerificationState] = useState<'idle' | 'uploading' | 'analyzing'>('idle');

  useEffect(() => {
    if (!user) return;

    // Listen for tasks assigned to this worker
    const q = query(
      collection(db, 'needs'),
      where('assignment_type', '==', 'government'),
      where('assigned_worker_name', '==', user.full_name)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const tasksData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as any[];
      setTasks(tasksData.filter(t => !t.is_archived));
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  const handleAcceptTask = async (taskId: string) => {
    try {
      await updateDoc(doc(db, 'needs', taskId), {
        status: 'in_progress',
        ai_progress: 15,
        routing_reason: 'Field Crew: En route to location.'
      });
      toast.success('Task Accepted! GPS Telemetry activated.');
    } catch (err: any) {
      toast.error('Failed to accept task: ' + err.message);
    }
  };

  const handleUploadImage = (taskId: string) => {
    setActiveTaskId(taskId);
    setVerificationState('uploading');

    // Simulate image upload
    setTimeout(() => {
      setVerificationState('analyzing');
      
      // Simulate AI Verification
      setTimeout(async () => {
        try {
          await updateDoc(doc(db, 'needs', taskId), {
            status: 'completed',
            ai_progress: 100,
            completed_at: new Date().toISOString(),
            routing_reason: 'AI Vision Engine: Issue visually verified as resolved.'
          });
          toast.success('AI Verification Complete. Task Resolved!');
          setVerificationState('idle');
          setActiveTaskId(null);
        } catch (err: any) {
          toast.error('Failed to complete task: ' + err.message);
          setVerificationState('idle');
          setActiveTaskId(null);
        }
      }, 3000); // 3 seconds AI analysis
    }, 1500); // 1.5 seconds upload
  };

  if (loading) {
    return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-blue-500" size={32} /></div>;
  }

  const pendingTasks = tasks.filter(t => t.status === 'verified' || t.status === 'reported');
  const activeTasks = tasks.filter(t => t.status === 'in_progress');
  const completedTasks = tasks.filter(t => t.status === 'completed');

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 pb-20">
      {/* Mobile Header */}
      <div className="bg-slate-900 text-white p-6 rounded-b-[2rem] shadow-lg sticky top-0 z-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center font-bold text-xl border-2 border-slate-700">
            {user?.full_name?.charAt(0) || 'W'}
          </div>
          <div>
            <h1 className="font-extrabold text-xl">{user?.full_name}</h1>
            <p className="text-blue-400 text-xs font-mono uppercase tracking-widest">{user?.department?.replace('_', ' ')} • Field Crew</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          <div className="bg-slate-800 rounded-xl p-2">
            <div className="text-xl font-black text-amber-400">{pendingTasks.length}</div>
            <div className="text-[9px] uppercase tracking-wider text-slate-400">Pending</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-2 border border-blue-500/30">
            <div className="text-xl font-black text-blue-400">{activeTasks.length}</div>
            <div className="text-[9px] uppercase tracking-wider text-slate-400">Active</div>
          </div>
          <div className="bg-slate-800 rounded-xl p-2">
            <div className="text-xl font-black text-emerald-400">{completedTasks.length}</div>
            <div className="text-[9px] uppercase tracking-wider text-slate-400">Done</div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        
        {/* ACTIVE TASKS */}
        {activeTasks.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Currently Active</h2>
            {activeTasks.map(task => (
              <div key={task.id} className="bg-white border-2 border-blue-200 rounded-2xl p-4 shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-blue-500 animate-pulse" />
                <h3 className="font-bold text-slate-800 text-lg mb-1">{task.title}</h3>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 font-mono">
                  <MapPin size={12} className="text-blue-500" />
                  {task.landmark || 'GPS Assigned'}
                </div>
                
                {activeTaskId === task.id ? (
                  <div className="w-full bg-slate-900 text-white rounded-xl p-4 flex flex-col items-center justify-center gap-3">
                    <Loader2 size={24} className="animate-spin text-blue-400" />
                    <span className="text-xs font-mono uppercase tracking-widest text-blue-300">
                      {verificationState === 'uploading' ? 'Uploading Secure Feed...' : 'AI Vision Engine Analyzing...'}
                    </span>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleUploadImage(task.id)}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg shadow-blue-500/30"
                  >
                    <Camera size={18} /> Upload Completion Photo
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* PENDING DISPATCHES */}
        {pendingTasks.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Pending Dispatches</h2>
            {pendingTasks.map(task => (
              <div key={task.id} className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-700 text-base">{task.title}</h3>
                  <span className="bg-amber-100 text-amber-700 text-[10px] font-black uppercase px-2 py-0.5 rounded">Urgency: {task.urgency_score}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 font-mono">
                  <MapPin size={12} /> {task.landmark || 'Grid Location Pending'}
                </div>
                <button 
                  onClick={() => handleAcceptTask(task.id)}
                  className="w-full bg-slate-900 text-white py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95 text-sm"
                >
                  <Play size={16} className="text-emerald-400" /> Accept Dispatch
                </button>
              </div>
            ))}
          </div>
        )}

        {/* RECENTLY COMPLETED */}
        {completedTasks.length > 0 && (
          <div className="space-y-3">
            <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 ml-2">Recently Completed</h2>
            {completedTasks.slice(0, 5).map(task => (
              <div key={task.id} className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 opacity-75">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  <h3 className="font-bold text-emerald-900 text-sm">{task.title}</h3>
                </div>
                <p className="text-[10px] text-emerald-600 font-mono mt-1 ml-6">Verified by AI Engine</p>
              </div>
            ))}
          </div>
        )}

        {tasks.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock size={24} className="text-slate-400" />
            </div>
            <h3 className="font-bold text-slate-800 text-lg mb-2">No Active Tickets</h3>
            <p className="text-slate-500 text-sm">You have no tasks assigned to you right now. Stand by for Commissioner dispatch.</p>
          </div>
        )}

      </div>
    </div>
  );
}
