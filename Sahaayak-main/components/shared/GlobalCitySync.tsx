'use client';

import { useEffect } from 'react';
import { db } from '@/lib/firebase/config';
import { doc, onSnapshot } from 'firebase/firestore';
import { useGovtStore } from '@/stores/govtStore';

export function GlobalCitySync() {
  const setActiveCity = useGovtStore(s => s.setActiveCity);

  useEffect(() => {
    // Listen to the jury panel geofence settings globally
    const unsubscribe = onSnapshot(doc(db, 'system_config', 'geofence_settings'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data?.active_city) {
          // Normalize to handle 'delhi' or 'rajkot' mapping safely
          let newCity = data.active_city.toLowerCase();
          if (newCity === 'delhi' || newCity === 'rajkot') {
            setActiveCity(newCity as 'delhi' | 'rajkot');
          }
        }
      }
    });

    return () => unsubscribe();
  }, [setActiveCity]);

  return null;
}
