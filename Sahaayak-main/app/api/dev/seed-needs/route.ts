import { NextResponse } from 'next/server';
import { db as adminDb } from '@/lib/firebase/admin';

export async function GET() {
  try {
    const mockNeeds = [
      {
        title: `Waterlogging on Main Road`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 9,
        status: 'in_progress',
        assigned_department: 'pwd',
        assigned_worker_name: 'Rahul Sharma',
        description: 'Severe waterlogging disrupting traffic flow.',
        created_at: new Date().toISOString()
      },
      {
        title: `Sewer Line Blockage in Sector 4`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 8,
        status: 'open',
        assigned_department: 'water',
        assigned_worker_name: 'Vikram Singh',
        description: 'Sewer overflowing onto the street.',
        created_at: new Date(Date.now() - 3600000).toISOString()
      },
      {
        title: `Pothole Cluster near Bypass`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 6,
        status: 'open',
        assigned_department: 'pwd',
        assigned_worker_name: 'Priya Patel',
        description: 'Multiple deep potholes causing vehicle damage.',
        created_at: new Date(Date.now() - 7200000).toISOString()
      },
      {
        title: `Streetlight Power Failure`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 8,
        status: 'open',
        assigned_department: 'electrical',
        assigned_worker_name: 'Amit Kumar',
        description: 'Entire block is dark, safety hazard.',
        created_at: new Date(Date.now() - 86400000).toISOString()
      },
      {
        title: `Illegal Dump near Park`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 7,
        status: 'open',
        assigned_department: 'waste',
        assigned_worker_name: 'Suresh Verma',
        description: 'Large pile of garbage dumped overnight.',
        created_at: new Date(Date.now() - 172800000).toISOString()
      },
      {
        title: `Major Pipe Leakage`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 10,
        status: 'in_progress',
        assigned_department: 'water',
        assigned_worker_name: 'Neha Gupta',
        description: 'Main supply pipe burst, flooding area.',
        created_at: new Date(Date.now() - 1800000).toISOString()
      },
      {
        title: `Broken Bridge Railing`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 9,
        status: 'open',
        assigned_department: 'pwd',
        assigned_worker_name: 'Rahul Sharma',
        description: 'Railing collapsed, dangerous for pedestrians.',
        created_at: new Date(Date.now() - 43200000).toISOString()
      },
      {
        title: `Dengue Outbreak Risk - Standing Water`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 8,
        status: 'open',
        assigned_department: 'health',
        assigned_worker_name: 'Dr. Meera Iyer',
        description: 'Stagnant water near school breeding mosquitoes.',
        created_at: new Date(Date.now() - 1200000).toISOString()
      },
      {
        title: `Fallen Tree Blocking Highway`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 9,
        status: 'open',
        assigned_department: 'traffic',
        assigned_worker_name: 'Rajesh Khanna',
        description: 'Large banyan tree fell across 3 lanes.',
        created_at: new Date(Date.now() - 600000).toISOString()
      },
      {
        title: `Transformer Sparking`,
        category: 'government',
        city: 'Delhi',
        urgency_score: 10,
        status: 'open',
        assigned_department: 'electrical',
        assigned_worker_name: 'Amit Kumar',
        description: 'High voltage transformer sparking dangerously.',
        created_at: new Date(Date.now() - 300000).toISOString()
      }
    ];

    const batch = adminDb.batch();
    
    // Add to Delhi
    for (const need of mockNeeds) {
      const ref = adminDb.collection('needs').doc();
      batch.set(ref, need);
    }
    
    // Add some to Rajkot
    for (const need of mockNeeds) {
      const ref = adminDb.collection('needs').doc();
      batch.set(ref, {
        ...need,
        city: 'Rajkot'
      });
    }

    await batch.commit();

    return NextResponse.json({ success: true, message: 'Seeded 20 demo incidents (Delhi/Rajkot) for City Matrix.' });
  } catch (error: any) {
    console.error(error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
