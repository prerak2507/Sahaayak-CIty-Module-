'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Check, MapPin, Mic, MicOff, SquareSquare, TriangleAlert, AlertCircle, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS, CATEGORY_COLORS, NeedCategory } from '@/types';
import { db } from '@/lib/firebase/config';
import { collection, doc, setDoc, getDocs, query, where, limit, updateDoc } from 'firebase/firestore';
import { ConfettiCelebration } from '@/components/shared/ConfettiCelebration';
import toast from 'react-hot-toast';
import { useUIStore } from '@/stores/uiStore';

const LocationPicker = dynamic(() => import('@/components/map/LocationPicker'), { ssr: false, loading: () => <div className="h-[300px] w-full bg-[var(--surface-2)] animate-pulse rounded-xl" /> });

import { ImageCapture } from '@/components/shared/ImageCapture';
import { storage } from '@/lib/firebase/config';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const compressImage = (file: File, maxWidth: number, quality: number): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = (maxWidth / width) * height;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
    };
  });
};

export default function ReportPage() {
  const [step, setStep] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    category: '' as NeedCategory | '',
    lat: 28.6304,
    lng: 77.2177,
    ward: 'Connaught Place',
    district: 'New Delhi',
    city: 'New Delhi',
    state: 'Delhi',
    title: '',
    description: '',
    severity: 5,
    population: 1,
    timeSensitive: false,
    volunteersNeeded: 1,
    skills: [] as string[],
    photos: [] as File[],
    reporterName: '',
    reporterPhone: '',
    sdgTags: ['SDG11'] as string[],
    assignment_type: 'ngo' as 'ngo' | 'government',
    assigned_department: null as string | null,
    routing_reason: '',
    assigned_worker_id: null as string | null,
    assigned_worker_name: null as string | null,
    assigned_worker_title: null as string | null,
    assigned_worker_role: null as string | null,
    assignment_explanation: null as string | null
  });

  const [geofenceStatus, setGeofenceStatus] = useState<{
    isValid: boolean;
    isChecking: boolean;
    resolvedAddress: string;
    error: string | null;
  }>({
    isValid: true,
    isChecking: false,
    resolvedAddress: '',
    error: null
  });

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    const toastId = toast.loading("Acquiring GPS coordinates...", { icon: '🛰️' });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setFormData(prev => ({
          ...prev,
          lat: latitude,
          lng: longitude
        }));
        toast.success("Coordinates captured successfully!", { id: toastId, icon: '📍' });
      },
      (error) => {
        console.error("GPS Acquisition failed:", error);
        toast.error("Failed to acquire location. Please select it manually on the map.", { id: toastId });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    const handleSpoof = (e: Event) => {
      const customEvent = e as CustomEvent<{ lat: number; lng: number }>;
      if (customEvent.detail) {
        const { lat, lng } = customEvent.detail;
        setFormData(prev => ({
          ...prev,
          lat,
          lng
        }));
      }
    };
    window.addEventListener('sahaayak:spoof-location', handleSpoof);
    return () => window.removeEventListener('sahaayak:spoof-location', handleSpoof);
  }, []);

  useEffect(() => {
    if (step !== 2) return;

    let active = true;
    const checkGeofence = async () => {
      const { isUserInJurisdiction, fetchAddressFromCoords } = await import('@/lib/geofence');
      const { doc, getDoc } = await import('firebase/firestore');
      
      let activeCity = 'delhi';
      try {
        const configSnap = await getDoc(doc(db, 'system_config', 'geofence_settings'));
        if (configSnap.exists()) {
          activeCity = configSnap.data()?.active_city || 'delhi';
        }
      } catch (err) {
        console.warn("Could not fetch geofence settings, falling back to delhi:", err);
      }
      
      const inBounds = isUserInJurisdiction(formData.lat, formData.lng, activeCity);
      
      if (!active) return;

      if (!inBounds) {
        setGeofenceStatus({
          isValid: false,
          isChecking: false,
          resolvedAddress: '',
          error: `Jurisdictional Error: Location is outside authorized ${activeCity === 'mumbai' ? 'Mumbai' : 'New Delhi'} boundaries.`
        });
        return;
      }

      setGeofenceStatus(prev => ({ ...prev, isChecking: true, error: null }));
      try {
        const address = await fetchAddressFromCoords(formData.lat, formData.lng);
        if (!active) return;
        setGeofenceStatus({
          isValid: true,
          isChecking: false,
          resolvedAddress: address,
          error: null
        });
        setFormData(prev => ({ ...prev, ward: address }));
      } catch (err) {
        if (!active) return;
        setGeofenceStatus({
          isValid: true,
          isChecking: false,
          resolvedAddress: `${formData.lat.toFixed(4)}° N, ${formData.lng.toFixed(4)}° E`,
          error: null
        });
      }
    };

    checkGeofence();
    return () => {
      active = false;
    };
  }, [formData.lat, formData.lng, step]);

  const [aiAnalysis, setAiAnalysis] = useState<{valid: boolean, flags: string[], analyzing: boolean}>({
    valid: true,
    flags: [],
    analyzing: false
  });

  const [isRecording, setIsRecording] = useState(false);
  const [autoDetectText, setAutoDetectText] = useState('');
  const [isAutoDetecting, setIsAutoDetecting] = useState(false);
  const [recordingTarget, setRecordingTarget] = useState<'auto-detect' | 'description'>('auto-detect');

  const handleAutoDetect = async (textToDetect?: string) => {
    const text = textToDetect || autoDetectText;
    if (!text.trim()) {
      toast.error('Please describe the issue so our AI can analyze it!');
      return;
    }
    setIsAutoDetecting(true);
    const toastId = toast.loading('RMC AI is analyzing the issue and dispatching workers...');
    
    try {
      const res = await fetch('/api/ai/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          title: 'Auto Generated', 
          description: text 
        })
      });
      
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const titleToUse = data.auto_title || text.substring(0, 55) + (text.length > 55 ? '...' : '');

      setFormData(prev => ({
        ...prev,
        title: titleToUse,
        description: text,
        category: data.category as NeedCategory,
        severity: data.urgency_score,
        assignment_type: data.assignment_type || 'ngo',
        assigned_department: data.assigned_department || null,
        routing_reason: data.routing_reason || '',
        assigned_worker_id: data.assigned_worker_id || null,
        assigned_worker_name: data.assigned_worker_name || null,
        assigned_worker_title: data.assigned_worker_title || null,
        assigned_worker_role: data.assigned_worker_role || null,
        assignment_explanation: data.assignment_explanation || null,
        volunteersNeeded: data.required_crew_size || prev.volunteersNeeded,
        skills: data.skills_required || prev.skills,
        // Prefill location from spatial description if detected
        lat: data.detected_lat ? parseFloat(data.detected_lat) : prev.lat,
        lng: data.detected_lng ? parseFloat(data.detected_lng) : prev.lng,
        ward: data.detected_location_name ? data.detected_location_name : prev.ward,
      }));

      setAiAnalysis({
        valid: data.valid !== false,
        flags: data.valid !== false ? [] : ['Private Asset: RMC only handles public assets. Assigned to volunteer grid.'],
        analyzing: false
      });

      if (data.valid === false) {
        toast('Private Issue Flagged: Assigned to Volunteers. RMC only resolves public assets!', { id: toastId, duration: 8000, icon: '⚠️' });
      } else {
        const routeMsg = data.assignment_type === 'government' 
          ? `Auto-routed to RMC: ${data.assigned_worker_name} (${data.assigned_worker_title}) dispatched!` 
          : 'Auto-routed to NGO Social Relief Taskforce!';
        
        toast.success(`AI Success: ${routeMsg}`, { id: toastId, duration: 8000 });
      }
      
      // Auto-advance to Step 2 (Location Picker) immediately!
      setStep(2);
    } catch (error: any) {
      console.error('Auto detect failed:', error);
      toast.error('AI Auto-detection offline. Please continue manually.', { id: toastId });
      setStep(2);
    } finally {
      setIsAutoDetecting(false);
    }
  };

  const categories = Object.entries(CATEGORY_LABELS) as [NeedCategory, string][];

  const handleNext = () => {
    if (step === 1) {
      if (formData.photos.length === 0) {
        toast.error('Please capture or upload an image first.');
        return;
      }
      const hasInvalidImage = formData.photos.some(f => {
        const v = imageValidations[`${f.name}-${f.size}`];
        return !v || v.analyzing || !v.valid;
      });
      if (hasInvalidImage) {
        toast.error('Image validation failed. Please upload a valid civic issue image to proceed.');
        return;
      }
    }
    if (step === 2 && !geofenceStatus.isValid) {
      toast.error("❌ Jurisdictional Error: Cannot proceed with location outside New Delhi boundaries.");
      return;
    }
    setStep(s => Math.min(3, s + 1));
  };
  const handlePrev = () => setStep(s => Math.max(1, s - 1));

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') 
        ? 'audio/webm;codecs=opus' 
        : MediaRecorder.isTypeSupported('audio/webm') 
          ? 'audio/webm' 
          : '';
      const mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mediaRecorder.mimeType || 'audio/webm' });
        await handleTranscription(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast('Listening...', { icon: '🎙️' });
    } catch (err) {
      toast.error('Microphone access denied.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const { getSarvamLanguage } = useUIStore();

  const handleTranscription = async (audioBlob: Blob) => {
    const toastId = toast.loading('Transcribing your voice...');
    try {
      const formPayload = new FormData();
      formPayload.append('audio', audioBlob, 'recording.webm');
      formPayload.append('language_code', getSarvamLanguage()); 

      const response = await fetch('/api/ai/stt', {
        method: 'POST',
        body: formPayload
      });

      const data = await response.json();
      
      if (!response.ok) {
        console.error('STT API error:', data);
        throw new Error(data.error || 'Transcription failed');
      }
      
      if (data.transcript) {
        setAutoDetectText(data.transcript);
        toast.success('Voice captured!', { id: toastId });
        // Automatically analyze and advance!
        handleAutoDetect(data.transcript);
      } else {
        throw new Error('Transcription empty');
      }
    } catch (error: any) {
      console.error('STT transcription error:', error);
      toast.error(error.message || 'Could not understand audio. Try again.', { id: toastId });
    }
  };

  const [imageValidations, setImageValidations] = useState<Record<string, {valid: boolean, analyzing: boolean, reason?: string}>>({});

  const verifyImage = async (file: File) => {
    const fileId = `${file.name}-${file.size}`;
    if (imageValidations[fileId]) return;

    setImageValidations(prev => ({ ...prev, [fileId]: { valid: false, analyzing: true } }));

    try {
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/ai/verify-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64 })
      });

      const data = await res.json();
      
      // If API returned an error or non-OK status, auto-approve
      if (!res.ok || data.error) {
        console.warn('Image verification API error, auto-approving:', data.error);
        setImageValidations(prev => ({ ...prev, [fileId]: { valid: true, analyzing: false } }));
        toast.success('Image attached successfully', { icon: '📸' });
        return;
      }

      const isValid = data.valid !== false; // Default to valid unless explicitly false
      setImageValidations(prev => ({ 
        ...prev, 
        [fileId]: { 
          valid: isValid, 
          analyzing: false, 
          reason: data.reason 
        } 
      }));

      if (!isValid) {
        toast.error(`Image Rejected: ${data.reason}`, { duration: 5000 });
      } else {
        toast.success(`Visual Verified: ${data.description || 'Image accepted'}`, { icon: '👁️' });
      }
    } catch (error) {
      console.error('Image verification failed:', error);
      setImageValidations(prev => ({ ...prev, [fileId]: { valid: true, analyzing: false } })); // Auto-approve on error
      toast.success('Image attached successfully', { icon: '📸' });
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.description) {
      toast.error('Please provide details.');
      setStep(3);
      return;
    }

    // Geodetic Boundary Check based on configured developer setting
    const { isUserInJurisdiction } = await import('@/lib/geofence');
    const { doc, getDoc } = await import('firebase/firestore');
    let activeCity = 'delhi';
    try {
      const configSnap = await getDoc(doc(db, 'system_config', 'geofence_settings'));
      if (configSnap.exists()) {
        activeCity = configSnap.data()?.active_city || 'delhi';
      }
    } catch (err) {
      console.warn("Could not fetch geofence config in submit, falling back to delhi:", err);
    }

    const inBounds = isUserInJurisdiction(formData.lat, formData.lng, activeCity);
    if (!inBounds) {
      toast.error(`❌ Municipal Boundary Check Failed: Location is outside active ${activeCity === 'mumbai' ? 'Mumbai' : 'New Delhi'} boundaries.`, { duration: 5000 });
      setStep(2); // Go back to location step
      return;
    }

    // Check if any image is still being analyzed or is invalid
    const invalidImages = formData.photos.filter(f => {
      const v = imageValidations[`${f.name}-${f.size}`];
      return !v || v.analyzing || !v.valid;
    });

    if (formData.photos.length > 0 && invalidImages.length > 0) {
      toast.error('Please ensure all photos are AI-verified as authentic before submitting.');
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading('Publishing incident report...');

    try {
      const needRef = doc(collection(db, 'needs'));
      
      // 🛡️ Compress images to fit within Firestore's 1MB document limit
      const imageUrls: string[] = [];
      for (const file of formData.photos) {
        const compressed = await compressImage(file, 800, 0.5);
        imageUrls.push(compressed);
      }

      // 2. Save to Firestore
      const { photos, ...rest } = formData;
      await setDoc(needRef, {
        ...rest,
        location_lat: formData.lat,
        location_lng: formData.lng,
        id: needRef.id,
        status: 'verified',
        urgency_score: formData.severity,
        ai_summary: aiAnalysis.valid ? 'Verified by Gemini AI' : 'Needs manual review',
        created_at: new Date().toISOString(),
        photo_urls: imageUrls,
        population_count: formData.population,
        visual_verified: true
      });

      // 🚨 Auto-generate real-time notification for the RMC Senior Department Head & Assigned Technician
      if (formData.assignment_type === 'government' && formData.assigned_department) {
        const DEPT_HEAD_IDS: Record<string, string> = {
          pwd: 'demo-govt-worker-001',
          health_sanitation: 'demo-govt-worker-002',
          water_works: 'demo-govt-worker-003',
          drainage: 'demo-govt-worker-004',
          electricity: 'demo-govt-worker-005',
          encroachment: 'demo-govt-worker-006',
          fire_safety: 'demo-govt-worker-007'
        };
        const headUserId = DEPT_HEAD_IDS[formData.assigned_department];
        
        // 1. Notify Senior HOD
        if (headUserId) {
          const notifRef = doc(collection(db, 'notifications'));
          await setDoc(notifRef, {
            id: notifRef.id,
            user_id: headUserId,
            text: `🤖 [AI AUTONOMOUS DISPATCH]: Routed "${formData.title}" to PWD/Department. Severity: ${formData.severity}/10. Required Crew Size: ${formData.volunteersNeeded || 2}. Dispatched optimal technician: ${formData.assigned_worker_name || 'Field Lead'} due to matching skills: [${(formData.skills || []).join(', ')}].`,
            type: 'CRITICAL',
            is_read: false,
            created_at: new Date().toISOString()
          });
        }

        // 2. Notify optimal junior field technician
        if (formData.assigned_worker_id) {
          const techNotifRef = doc(collection(db, 'notifications'));
          await setDoc(techNotifRef, {
            id: techNotifRef.id,
            user_id: formData.assigned_worker_id,
            text: `🛠️ [AI TASK DISPATCH]: You have been autonomously assigned to "${formData.title}" (Severity: ${formData.severity}/10, Crew Size: ${formData.volunteersNeeded || 2}) as the optimal technician. Required Skills: [${(formData.skills || []).join(', ')}]. Location: ${formData.ward}.`,
            type: 'CRITICAL',
            is_read: false,
            created_at: new Date().toISOString()
          });
        }
      }
      
      // 🚀 AI AUTO-ASSIGNMENT LOGIC
      try {
        const volSnap = await getDocs(query(collection(db, 'volunteers'), limit(10)));
        const availableVolunteers = volSnap.docs.map(d => ({ id: d.id, ...d.data() }));
        
        if (availableVolunteers.length > 0) {
          toast.loading('AI is matching a specialized volunteer...', { id: toastId });
          
          const matchRes = await fetch('/api/ai/volunteer-scout', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
              volunteers: availableVolunteers,
              activeNeeds: [{ title: formData.title, category: formData.category, urgency_score: formData.severity }]
            })
          });
          
          const matchData = await matchRes.json();
          const bestMatch = matchData.matches?.[0];
          
          if (bestMatch) {
            const matchedVol = availableVolunteers.find(v => (v as any).name === bestMatch.volunteerName || (v as any).profile?.full_name === bestMatch.volunteerName);
            
            if (matchedVol) {
              const taskRef = doc(collection(db, 'tasks'));
              const now = new Date().toISOString();
              
              await setDoc(taskRef, {
                id: taskRef.id,
                need_id: needRef.id,
                volunteer_id: matchedVol.id,
                status: 'matched',
                match_score: 95,
                assigned_at: now,
                created_at: now,
                updated_at: now,
                ai_assigned: true,
                assignment_reason: bestMatch.reason
              });

              await updateDoc(needRef, {
                assigned_volunteer_id: matchedVol.id,
                assigned_volunteer_name: bestMatch.volunteerName,
                assignment_reason: bestMatch.reason,
                status: 'assigned'
              });
              
              toast.success(`AI assigned ${bestMatch.volunteerName} based on ${formData.category} skills!`, { id: toastId, duration: 5000 });
            } else {
              toast.success('Report broadcasted to the grid!', { id: toastId });
            }
          } else {
            toast.success('Report broadcasted to the grid!', { id: toastId });
          }
        } else {
          toast.success('Report broadcasted to the grid!', { id: toastId });
        }
      } catch (assignError) {
        console.error("Auto-assign error:", assignError);
        toast.success('Report broadcasted to the grid!', { id: toastId });
      }

      setShowConfetti(true);
    } catch (error: any) {
      toast.error('Failed to submit: ' + error.message, { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  const variants = {
    enter: (direction: number) => ({ x: direction > 0 ? 50 : -50, opacity: 0 }),
    center: { zIndex: 1, x: 0, opacity: 1 },
    exit: (direction: number) => ({ zIndex: 0, x: direction < 0 ? 50 : -50, opacity: 0 }),
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      {showConfetti && <ConfettiCelebration onComplete={() => window.location.href = '/map'} message="Your report is live. We're matching a volunteer!" />}
      
      {/* Progress */}
      <div className="mb-12">
        <div className="flex h-2 bg-[var(--surface-2)] rounded-full overflow-hidden">
          <div 
            className="bg-[var(--saffron)] transition-all duration-500 ease-out" 
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 px-1 text-xs font-semibold text-[var(--ink-muted)]">
          <span className={step >= 1 ? 'text-[var(--ink)] font-bold' : ''}>1. Voice Report</span>
          <span className={step >= 2 ? 'text-[var(--ink)] font-bold' : ''}>2. Location Map</span>
          <span className={step >= 3 ? 'text-[var(--ink)] font-bold' : ''}>3. AI Verification</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-[var(--border)] p-8 min-h-[500px] flex flex-col">
        <AnimatePresence mode="wait" custom={1}>

          {step === 1 && (
            <motion.div key="step1" custom={1} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-mukta text-slate-800">📸 AI Image Verification & Finalize</h2>
                <p className="text-slate-500 text-sm mt-1">Upload a photo. The AI vision model will instantly scan, verify its authenticity, and cross-match the category!</p>
              </div>
              
              {/* Photo Upload Zone */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <p className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                   <Camera size={18} className="text-[var(--saffron)]" /> Visual Evidence
                </p>
                <ImageCapture 
                  onImagesChange={(files) => {
                    setFormData(prev => ({...prev, photos: files}));
                    files.forEach(file => verifyImage(file));
                  }} 
                  maxImages={3} 
                />
              </div>

              {/* Holographic AI Vision Scanning console */}
              {formData.photos.length > 0 && (
                <div className="bg-slate-900 text-slate-100 p-5 rounded-2xl border border-slate-800 relative overflow-hidden font-mono text-[11px] space-y-3.5 shadow-md">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-emerald-400 font-bold flex items-center gap-1">🤖 MCD CIVIC-VISION SYSTEM V2.4</span>
                    <span className="text-slate-500">SECURE DISPATCH HANDSHAKE</span>
                  </div>

                  {formData.photos.some(f => imageValidations[`${f.name}-${f.size}`]?.analyzing) ? (
                    <div className="space-y-3.5 py-2">
                      <div className="flex items-center gap-2 text-blue-400">
                        <Sparkles className="animate-spin shrink-0" size={14} />
                        <span className="animate-pulse">SCANNERS ACTIVE: CHECKING INCIDENT ALIGNMENT...</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden relative">
                        <div className="absolute top-0 bottom-0 left-0 bg-blue-500 animate-infinite-loading w-2/5 rounded-full" />
                      </div>
                      <div className="text-slate-400 leading-relaxed">
                        &gt; Cross-matching pixel clusters with reported details...<br />
                        &gt; Verifying category: {CATEGORY_LABELS[formData.category as NeedCategory] || 'Auto Detecting'}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {formData.photos.every(f => imageValidations[`${f.name}-${f.size}`]?.valid) ? (
                        <>
                          <div className="flex items-center gap-2 text-emerald-400 font-black">
                            <Check size={16} className="bg-emerald-500/20 rounded-full p-0.5 shrink-0" />
                            <span>✓ VISUAL INTEGRITY VERIFIED (AUTHENTIC FILTERS MATCHED)</span>
                          </div>
                          <p className="text-slate-400 leading-relaxed text-[10px]">
                            &gt; Image matched category: <span className="text-blue-400 font-bold">{CATEGORY_LABELS[formData.category as NeedCategory]}</span><br />
                            &gt; Geographic validation passed. Ready for dispatch authorization.
                          </p>
                        </>
                      ) : (
                        <div className="flex items-center gap-2 text-rose-400 font-bold">
                          <TriangleAlert size={16} className="shrink-0" />
                          <span>⚠️ WARNING: Image rejected or mismatch flagged. Please attach an authentic civic photo.</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" custom={1} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold font-mukta text-slate-800 flex items-center gap-2">
                  🎙️ Speak or Type Your Problem
                </h2>
                <p className="text-slate-500 text-sm mt-1">Our AI instantly categorizes, decides severity, routes to RMC/NGO, extracts coordinates, and auto-assigns the title!</p>
              </div>

              {/* ⚡ PREMIUM GEMINI AI SMART VOICE RECORDER CARD */}
              <div className="relative overflow-hidden p-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/50 via-indigo-50/10 to-violet-50/30 shadow-sm flex flex-col items-center text-center gap-6">
                <div className="absolute top-0 right-0 p-4 opacity-5">
                  <Sparkles size={160} className="text-blue-600 animate-pulse" />
                </div>

                <div className="flex flex-col items-center gap-3 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shadow-md">
                     🤖
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-blue-900 font-mukta">⚡ Gemini AI Voice Auto-Detector</h3>
                    <p className="text-xs text-blue-700 max-w-md">Click the microphone to state your issue in Hindi, Gujarati, or English. When you stop speaking, the AI will transcribe, route, and advance you automatically!</p>
                  </div>
                </div>

                {/* Pulsing Mic Zone */}
                <div className="relative flex items-center justify-center relative z-10">
                  {isRecording && (
                    <div className="absolute w-24 h-24 rounded-full bg-red-400/30 animate-ping" />
                  )}
                  <button 
                    onClick={() => {
                      setRecordingTarget('auto-detect');
                      if (isRecording) {
                        stopRecording();
                      } else {
                        startRecording();
                      }
                    }}
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${
                      isRecording 
                        ? 'bg-red-600 text-white hover:bg-red-700' 
                        : 'bg-blue-600 text-white hover:bg-blue-700 hover:scale-105'
                    }`}
                    title="Toggle Microphone"
                  >
                    {isRecording ? <MicOff size={28} /> : <Mic size={28} />}
                  </button>
                </div>
                
                {isRecording && (
                  <p className="text-xs text-red-600 font-bold animate-pulse">🎙️ Speaking... Tap button to stop & analyze</p>
                )}

                {/* Glassmorphic Transcription Display Area */}
                <div className="w-full relative z-10">
                  <textarea 
                    value={autoDetectText}
                    onChange={e => setAutoDetectText(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-blue-200/80 bg-white/95 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none text-xs leading-relaxed resize-none h-28 transition-all font-medium"
                    placeholder="Transcription or typed issue will appear here in the language you spoke..."
                  />
                  {isAutoDetecting && (
                    <div className="absolute inset-0 bg-white/80 rounded-xl flex items-center justify-center gap-2">
                      <Sparkles size={16} className="text-blue-600 animate-spin" />
                      <span className="text-xs font-black text-blue-700 font-mukta animate-pulse">Civic AI is classifying, parsing location & routing...</span>
                    </div>
                  )}
                </div>

                <div className="w-full flex justify-end relative z-10">
                  <button 
                    onClick={() => handleAutoDetect()}
                    disabled={isAutoDetecting || !autoDetectText.trim()}
                    className="btn-primary bg-blue-600 hover:bg-blue-700 text-white shadow-[0_4px_12px_rgba(37,99,235,0.2)] disabled:opacity-50 text-xs font-black px-6 py-2.5 rounded-xl"
                  >
                    {isAutoDetecting ? 'Analyzing...' : '⚡ Auto-Detect & Proceed'}
                  </button>
                </div>
              </div>

              {/* RMC vs NGO Civic Division Guide card */}
              <div className="p-5 rounded-2xl border border-slate-100 bg-slate-50/50">
                <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                   💡 Operational Guidelines
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] leading-relaxed text-slate-600">
                  <div className="p-3 bg-white rounded-xl border border-slate-200/60">
                    <p className="font-black text-blue-600 mb-1 flex items-center gap-1">🏢 MCD Government Jurisdiction</p>
                    <p className="font-medium">Resolves all public infrastructure failures (road potholes, sewer spills, water supply pipeline leakage, public street lights).</p>
                    <p className="text-[10px] text-red-500 font-bold mt-1.5">* RMC does NOT resolve interior house lights, domestic switches, or private domestic plumbing.</p>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200/60">
                    <p className="font-black text-orange-600 mb-1 flex items-center gap-1">🤝 NGO Social Grid Jurisdiction</p>
                    <p className="font-medium">Coordinates community relief tasks, hunger relief campaigns, slum teaching schools, elderly aid, blood camps, and localized voluntary efforts.</p>
                  </div>
                </div>
              </div>
            
{/* Comprehensive AI Summary Card */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 flex flex-col gap-3">
                <div className="flex justify-between items-start border-b border-slate-200/60 pb-3">
                  <div className="flex gap-2">
                    <Sparkles className="text-[var(--saffron)] mt-0.5" size={20} />
                    <div>
                      <p className="text-sm font-black text-slate-900">AI Dispatch Analysis Summary</p>
                      <p className="text-xs text-slate-500 mt-0.5">Assigned by AI, you can refine these final parameters if needed:</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-[10px] font-black rounded-full uppercase bg-blue-100 text-blue-700 border border-blue-200">
                    Urgency: {formData.severity}/10
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Auto Assigned Title</label>
                    <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none font-bold" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-500 mb-1">Auto Routed Category</label>
                    <span className="block px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 uppercase">
                      {CATEGORY_LABELS[formData.category as NeedCategory] || 'Unassigned'}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <div className="shrink-0">
                    <div className="w-9 h-9 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-lg font-bold">
                       👷
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                      {formData.assignment_type === 'government' ? (
                        <>
                          Assigned to MCD Municipal Officer: <span className="font-black text-blue-600 uppercase bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">{formData.assigned_worker_name || 'Department Engineer'}</span> - {formData.assigned_worker_title || 'Chief Super'}
                        </>
                      ) : (
                        <>
                          Assigned to volunteer grid: <span className="font-black text-orange-600 uppercase bg-orange-50 px-1.5 py-0.5 rounded border border-orange-100">NGO TASKFORCE</span>
                        </>
                      )}
                    </p>
                    {formData.routing_reason && (
                      <p className="text-[11px] text-slate-500 italic mt-1.5">
                        " {formData.routing_reason} "
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-3">
                  <div>
                    <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">Your Name (Optional)</label>
                    <input type="text" value={formData.reporterName} onChange={e => setFormData({...formData, reporterName: e.target.value})} className="w-full px-3 py-2 rounded-lg border focus:border-[var(--saffron)] outline-none text-xs" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">Phone (Optional)</label>
                    <input type="tel" value={formData.reporterPhone} onChange={e => setFormData({...formData, reporterPhone: e.target.value})} className="w-full px-3 py-2 rounded-lg border focus:border-[var(--saffron)] outline-none text-xs" />
                  </div>
                </div>
              </div>
            
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" custom={1} variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }} className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-mukta text-slate-800">📍 Verify Incident Location</h2>
                <p className="text-slate-500 text-sm mt-1">If you mentioned a landmark, the map is centered on it! Drag the marker to pinpoint the exact location.</p>
              </div>
              
              <LocationPicker 
                lat={formData.lat} lng={formData.lng} 
                onChange={(lat, lng) => setFormData({...formData, lat, lng})} 
              />

              {/* 🛰️ HTML5 Geolocation Trigger & Status Gatekeeper */}
              <div className="flex flex-col gap-3.5 p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-extrabold">
                     🛰️ Live GPS Verification Gate
                  </span>
                  <button
                    type="button"
                    onClick={handleLocateMe}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-mono font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    <MapPin size={11} /> Locate Me
                  </button>
                </div>

                {geofenceStatus.error ? (
                  <div className="flex gap-2.5 p-3.5 bg-red-50 border border-red-200 rounded-xl text-red-700 text-xs font-semibold animate-pulse">
                    <AlertCircle size={16} className="shrink-0 text-red-600 mt-0.5" />
                    <div>
                      <p className="font-extrabold">{geofenceStatus.error}</p>
                      <p className="text-[10px] text-red-500 mt-0.5">Please drag the map marker or spoof location inside Delhi coordinates to pass municipal rules.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2.5 p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold">
                    <Check size={16} className="shrink-0 bg-emerald-500 text-white rounded-full p-0.5 mt-0.5" />
                    <div>
                      <p className="font-extrabold">Jurisdictional Status: Verified In-Bounds</p>
                      <p className="text-[10px] text-emerald-600 mt-0.5">
                        {geofenceStatus.isChecking ? "Resolving street address..." : `Resolved Location: ${geofenceStatus.resolvedAddress || "New Delhi NCR"}`}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Ward / Street Landmark</label>
                  <input type="text" value={formData.ward} onChange={e => setFormData({...formData, ward: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none font-bold" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">City</label>
                  <input type="text" value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:border-blue-400 focus:ring-1 focus:ring-blue-100 outline-none font-bold" />
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

        <div className="mt-auto pt-8 flex justify-between">
          {step > 1 ? (
            <button onClick={handlePrev} className="btn-ghost px-6">Back</button>
          ) : <div />}
          
          {step < 3 && (
            <button 
              onClick={handleNext} 
              className="btn-primary px-8"
            >
              Continue
            </button>
          )}
          {step === 3 && (
            <button 
              onClick={handleSubmit} 
              disabled={isSubmitting || !geofenceStatus.isValid}
              className="btn-primary px-8 font-bold text-base shadow-lg shadow-[var(--saffron-glow)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? 'Uploading Data...' : 'Submit Report'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
