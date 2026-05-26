const admin = require('firebase-admin');
const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

if (!admin.apps.length) {
  try {
    const serviceAccountPath = path.resolve(__dirname, '../service-account-key.json');
    if (fs.existsSync(serviceAccountPath)) {
      const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
    } else {
      admin.initializeApp();
    }
  } catch (err) {
    console.error("Firebase admin init failed:", err);
    admin.initializeApp();
  }
}

const db = admin.firestore();

async function seed() {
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

    const batch = db.batch();
    let count = 0;
    
    // Add to Delhi
    for (const need of mockNeeds) {
      const ref = db.collection('needs').doc();
      batch.set(ref, need);
      count++;
    }
    
    // Add to Rajkot
    for (const need of mockNeeds) {
      const ref = db.collection('needs').doc();
      batch.set(ref, {
        ...need,
        city: 'Rajkot',
        title: need.title.replace('Delhi', 'Rajkot')
      });
      count++;
    }

    await batch.commit();
    console.log(`Successfully seeded ${count} demo incidents into Firestore.`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seed();
