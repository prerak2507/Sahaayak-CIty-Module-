'use client';

import { useState, useRef, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Check, MapPin, Mic, MicOff, AlertCircle, Sparkles, X, ChevronRight, CheckCircle2 } from 'lucide-react';
import { CATEGORY_LABELS, CATEGORY_COLORS, NeedCategory } from '@/types';
import { db } from '@/lib/firebase/config';
import { collection, doc, setDoc, getDoc } from 'firebase/firestore';
import { ConfettiCelebration } from '@/components/shared/ConfettiCelebration';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/stores/authStore';
import { useRouter } from 'next/navigation';

// Disable SSR for map
const LocationPicker = dynamic(() => import('@/components/map/LocationPicker'), { ssr: false, loading: () => <div className="h-[300px] w-full bg-[var(--surface-2)] animate-pulse rounded-xl" /> });

// Compress image helper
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

const fetchAddress = async (lat: number, lng: number): Promise<string> => {
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`);
    const data = await res.json();
    return data.display_name || "Unknown Location";
  } catch (e) {
    return `Coordinates: ${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
};

export default function ReportPage() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  // Data state
  const [photoData, setPhotoData] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState<{ lat: number; lng: number; address: string } | null>(null);
  const [category, setCategory] = useState<NeedCategory>('roads_potholes');
  
  // Voice input state
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        
        recognitionRef.current.onresult = (event: any) => {
          let transcript = '';
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setDescription(prev => prev + " " + transcript.trim());
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
        };
      }
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.error("Speech recognition is not supported in this browser.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const base64 = await compressImage(file, 800, 0.7);
      setPhotoData(base64);
      
      // Step 1: Initial AI Analysis
      const res = await fetch('/api/ai/verify-image', {
        method: 'POST',
        body: JSON.stringify({ imageBase64: base64 })
      });
      const data = await res.json();
      
      if (data.valid === false) {
        toast.error("AI Rejected: " + data.reason);
        setPhotoData(null);
      } else {
        setDescription(data.description || "");
        if (data.category && data.category !== 'other') {
          setCategory(data.category);
        }
        toast.success("AI generated a description!");
        setStep(2);
      }
    } catch (err) {
      toast.error("Failed to process image");
    } finally {
      setIsUploading(false);
    }
  };

  const verifyAndProceedToLocation = async () => {
    if (!description.trim()) {
      toast.error("Description cannot be empty");
      return;
    }

    setIsUploading(true);
    try {
      const res = await fetch('/api/ai/cross-verify-report', {
        method: 'POST',
        body: JSON.stringify({ imageBase64: photoData, userDescription: description })
      });
      const data = await res.json();
      
      if (!data.valid) {
        toast.error("Verification Failed: Your description does not match the image. Please correct it.");
      } else {
        toast.success("Description verified by AI!");
        setStep(3);
        // Auto detect location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(async (pos) => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            const address = await fetchAddress(lat, lng);
            setLocation({ lat, lng, address });
          });
        }
      }
    } catch (err) {
      toast.error("Failed to verify description");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (!location) {
      toast.error("Please set a location");
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Dynamic Geofence Check from Jury Control Panel
      const configSnap = await getDoc(doc(db, 'system_config', 'geofence_settings'));
      const activeCity = configSnap.exists() ? configSnap.data().active_city : 'delhi';

      if (activeCity !== 'global') {
        let allowedRegion;
        if (activeCity === 'rajkot') {
          allowedRegion = { latMin: 22.10, latMax: 22.45, lngMin: 70.60, lngMax: 71.00 };
        } else {
          // Default to Delhi NCR
          allowedRegion = { latMin: 28.40, latMax: 28.88, lngMin: 76.83, lngMax: 77.34 };
        }

        const isInsideRegion = location.lat >= allowedRegion.latMin && location.lat <= allowedRegion.latMax && location.lng >= allowedRegion.lngMin && location.lng <= allowedRegion.lngMax;
        
        if (!isInsideRegion) {
          setIsSubmitting(false);
          toast.error(`Submissions are currently restricted to the ${activeCity.toUpperCase()} region by the Jury Panel.`);
          return;
        }
      }
      const reportId = `REP-${Date.now()}`;
      let dept = 'pwd';
      if (category === 'garbage_sanitation') dept = 'health_sanitation';
      else if (category === 'drainage_sewerage') dept = 'drainage';
      else if (category === 'water_supply') dept = 'water_works';
      else if (category === 'electricity_streetlights') dept = 'electricity';
      else if (category === 'encroachment') dept = 'encroachment';
      else if (category === 'fire_safety') dept = 'fire_safety';

      await setDoc(doc(db, "needs", reportId), {
        id: reportId,
        title: description.substring(0, 50) + "...",
        description,
        description_lang: 'auto',
        category: 'government',
        issue_type: category,
        assigned_department: dept,
        status: 'reported',
        location_lat: location.lat,
        location_lng: location.lng,
        latitude: location.lat,
        longitude: location.lng,
        location_address: location.address,
        upvotes: 0,
        urgency_score: 5,
        severity_rating: 5,
        reported_by: user?.id || 'anonymous',
        created_at: new Date().toISOString(),
        photo_urls: [photoData],
      });

      setShowConfetti(true);
      setStep(4);
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit report");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 pt-24">
      {showConfetti && <ConfettiCelebration onComplete={() => { setShowConfetti(false); router.push('/citizen/dashboard'); }} />}
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* How it works info */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-800 font-mukta mb-2">Smart Community Reporting</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sahaayak uses AI to verify your reports instantly. Once submitted, your report goes to the <strong>Community Validation Map</strong>. 
                It requires <strong className="text-blue-600">25 upvotes</strong> from local citizens before it is officially escalated to government authorities!
              </p>
            </div>
          </div>
        </div>

        {/* Steps Tracker */}
        <div className="flex justify-between items-center mb-8 px-4 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 -z-10 transition-all duration-500" style={{ width: `${(step - 1) * 33}%` }} />
          
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${step >= i ? 'bg-blue-600 text-white shadow-md shadow-blue-200' : 'bg-slate-100 text-slate-400 border-2 border-white'}`}>
              {step > i ? <Check size={14} /> : i}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden relative">
          
          <AnimatePresence mode="wait">
            
            {/* STEP 1: UPLOAD */}
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8 md:p-12 text-center">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-500">
                  <Camera size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-800 font-mukta mb-3">Snap a Photo of the Issue</h3>
                <p className="text-slate-500 text-sm mb-8 max-w-md mx-auto">
                  Take a clear photo of the infrastructure or social issue. Our AI will automatically analyze it and describe the problem.
                </p>
                
                <div className="relative">
                  <input type="file" accept="image/*" capture="environment" onChange={handleImageUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" disabled={isUploading} />
                  <button className={`w-full py-4 rounded-2xl font-bold text-white transition-all shadow-sm flex items-center justify-center gap-2 ${isUploading ? 'bg-slate-400' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5'}`}>
                    {isUploading ? (
                      <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> AI Analyzing Image...</>
                    ) : (
                      <><Camera size={20} /> Open Camera / Gallery</>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: EDIT & VOICE */}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8">
                <h3 className="text-xl font-black text-slate-800 font-mukta mb-2">Review AI Description</h3>
                <p className="text-slate-500 text-sm mb-6">
                  Edit the description below in your own language. You can also use voice typing!
                </p>

                {photoData && (
                  <div className="mb-6 rounded-2xl overflow-hidden h-40 bg-slate-100 relative">
                    <img src={photoData} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="relative mb-6">
                  <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full h-32 p-4 rounded-2xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none text-slate-700"
                    placeholder="Describe the issue..."
                  />
                  <button 
                    onClick={toggleListening}
                    className={`absolute bottom-4 right-4 p-3 rounded-xl flex items-center gap-2 shadow-sm transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
                  >
                    {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Category</label>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value as NeedCategory)}
                    className="w-full p-4 rounded-xl border border-slate-200 bg-slate-50"
                  >
                    {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                      <option key={key} value={key}>{label}</option>
                    ))}
                  </select>
                </div>

                <button 
                  onClick={verifyAndProceedToLocation}
                  disabled={isUploading}
                  className="w-full py-4 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  {isUploading ? "Cross-Verifying with AI..." : "Verify & Continue"} <ChevronRight size={18} />
                </button>
              </motion.div>
            )}

            {/* STEP 3: LOCATION */}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-8">
                <h3 className="text-xl font-black text-slate-800 font-mukta mb-2">Pin the Location</h3>
                <p className="text-slate-500 text-sm mb-6">
                  We've auto-detected your location. Adjust the pin exactly where the issue is.
                </p>

                <div className="rounded-2xl overflow-hidden border border-slate-200 mb-6 relative z-0">
                  <LocationPicker
                    lat={location?.lat || 28.6139}
                    lng={location?.lng || 77.2090}
                    onChange={async (lat, lng) => {
                      setLocation({ lat, lng, address: "Fetching address..." });
                      const addr = await fetchAddress(lat, lng);
                      setLocation({ lat, lng, address: addr });
                    }}
                  />
                </div>

                {location?.address && (
                  <p className="text-sm font-medium text-slate-600 mb-6 bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center gap-2">
                    <MapPin size={16} className="text-blue-500" /> {location.address}
                  </p>
                )}

                <button 
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl font-bold text-white bg-blue-600 hover:bg-blue-700 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Submitting to Community..." : "Submit Report for Validation"}
                </button>
              </motion.div>
            )}

            {/* STEP 4: SUCCESS */}
            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-8 md:p-12 text-center">
                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-3xl font-black text-slate-800 font-mukta mb-4">Report Submitted!</h3>
                <p className="text-slate-600 mb-8 max-w-sm mx-auto leading-relaxed">
                  Your report has been successfully sent to the Community Validation Map. 
                  <br/><br/>
                  Once it receives <strong className="text-blue-600">25 upvotes</strong> from local citizens, it will be automatically dispatched to the authorities.
                </p>
                <button 
                  onClick={() => { setStep(1); setPhotoData(null); setDescription(""); }}
                  className="px-8 py-3 rounded-xl font-bold text-blue-600 bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  Report Another Issue
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
