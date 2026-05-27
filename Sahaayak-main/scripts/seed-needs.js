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
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') : undefined
        })
      });
    }
  } catch (err) {
    console.error("Firebase admin init failed:", err);
    process.exit(1);
  }
}

const db = admin.firestore();

async function seed() {
  try {
    const mockNeeds = [
      // PWD
      { title: `Waterlogging on Main Road`, category: 'government', city: 'Delhi', urgency_score: 9, status: 'open', assigned_department: 'pwd', assigned_worker_name: '', description: 'Severe waterlogging disrupting traffic flow.', created_at: new Date().toISOString() },
      { title: `Pothole Cluster near Bypass`, category: 'government', city: 'Delhi', urgency_score: 6, status: 'open', assigned_department: 'pwd', assigned_worker_name: '', description: 'Multiple deep potholes causing vehicle damage.', created_at: new Date(Date.now() - 7200000).toISOString() },
      { title: `Broken Bridge Railing`, category: 'government', city: 'Delhi', urgency_score: 9, status: 'open', assigned_department: 'pwd', assigned_worker_name: '', description: 'Railing collapsed, dangerous for pedestrians.', created_at: new Date(Date.now() - 43200000).toISOString() },
      { title: `Highway Sinkhole`, category: 'government', city: 'Delhi', urgency_score: 10, status: 'open', assigned_department: 'pwd', assigned_worker_name: '', description: 'Large sinkhole forming on fast lane.', created_at: new Date(Date.now() - 1000000).toISOString() },
      
      // DRAINAGE
      { title: `Sewer Line Blockage in Sector 4`, category: 'government', city: 'Delhi', urgency_score: 8, status: 'open', assigned_department: 'drainage', assigned_worker_name: '', description: 'Sewer overflowing onto the street.', created_at: new Date(Date.now() - 3600000).toISOString() },
      { title: `Collapsed Storm Drain`, category: 'government', city: 'Delhi', urgency_score: 7, status: 'open', assigned_department: 'drainage', assigned_worker_name: '', description: 'Storm drain caved in after heavy rain.', created_at: new Date(Date.now() - 5000000).toISOString() },
      { title: `Open Manhole Hazard`, category: 'government', city: 'Delhi', urgency_score: 10, status: 'open', assigned_department: 'drainage', assigned_worker_name: '', description: 'Manhole cover missing near a primary school.', created_at: new Date(Date.now() - 200000).toISOString() },
      
      // ELECTRICITY
      { title: `Streetlight Power Failure`, category: 'government', city: 'Delhi', urgency_score: 8, status: 'open', assigned_department: 'electricity', assigned_worker_name: '', description: 'Entire block is dark, safety hazard.', created_at: new Date(Date.now() - 86400000).toISOString() },
      { title: `Transformer Sparking`, category: 'government', city: 'Delhi', urgency_score: 10, status: 'open', assigned_department: 'electricity', assigned_worker_name: '', description: 'High voltage transformer sparking dangerously.', created_at: new Date(Date.now() - 300000).toISOString() },
      { title: `Fallen High Tension Wire`, category: 'government', city: 'Delhi', urgency_score: 10, status: 'open', assigned_department: 'electricity', assigned_worker_name: '', description: 'Live wire snapped and fell across road.', created_at: new Date(Date.now() - 150000).toISOString() },
      
      // HEALTH & SANITATION
      { title: `Illegal Dump near Park`, category: 'government', city: 'Delhi', urgency_score: 7, status: 'open', assigned_department: 'health_sanitation', assigned_worker_name: '', description: 'Large pile of garbage dumped overnight.', created_at: new Date(Date.now() - 172800000).toISOString() },
      { title: `Dengue Outbreak Risk - Standing Water`, category: 'government', city: 'Delhi', urgency_score: 8, status: 'open', assigned_department: 'health_sanitation', assigned_worker_name: '', description: 'Stagnant water near school breeding mosquitoes.', created_at: new Date(Date.now() - 1200000).toISOString() },
      { title: `Overflowing Community Bin`, category: 'government', city: 'Delhi', urgency_score: 6, status: 'open', assigned_department: 'health_sanitation', assigned_worker_name: '', description: 'Garbage spilling into the streets.', created_at: new Date(Date.now() - 8000000).toISOString() },
      
      // WATER WORKS
      { title: `Major Pipe Leakage`, category: 'government', city: 'Delhi', urgency_score: 10, status: 'open', assigned_department: 'water_works', assigned_worker_name: '', description: 'Main supply pipe burst, flooding area.', created_at: new Date(Date.now() - 1800000).toISOString() },
      { title: `Contaminated Water Supply`, category: 'government', city: 'Delhi', urgency_score: 9, status: 'open', assigned_department: 'water_works', assigned_worker_name: '', description: 'Yellowish water coming from residential taps.', created_at: new Date(Date.now() - 3600000).toISOString() },
      { title: `Broken Water Pump Station`, category: 'government', city: 'Delhi', urgency_score: 8, status: 'open', assigned_department: 'water_works', assigned_worker_name: '', description: 'Pumping station #4 has failed.', created_at: new Date(Date.now() - 7000000).toISOString() },
      
      // ENCROACHMENT
      { title: `Illegal Structure Encroaching Road`, category: 'government', city: 'Delhi', urgency_score: 7, status: 'open', assigned_department: 'encroachment', assigned_worker_name: '', description: 'Commercial shop extending into the public pedestrian pathway.', created_at: new Date(Date.now() - 600000).toISOString() },
      { title: `Unsafe Building Demolition Area`, category: 'government', city: 'Delhi', urgency_score: 9, status: 'open', assigned_department: 'encroachment', assigned_worker_name: '', description: 'Pending demolition site is unsecured.', created_at: new Date(Date.now() - 1500000).toISOString() },
      { title: `Squatters on Public Park`, category: 'government', city: 'Delhi', urgency_score: 5, status: 'open', assigned_department: 'encroachment', assigned_worker_name: '', description: 'Temporary tents set up illegally inside municipal park.', created_at: new Date(Date.now() - 4000000).toISOString() },
      
      // FIRE SAFETY
      { title: `Chemical Spill in Industrial Estate`, category: 'government', city: 'Delhi', urgency_score: 10, status: 'open', assigned_department: 'fire_safety', assigned_worker_name: '', description: 'Hazardous chemicals leaked requiring emergency containment and foam.', created_at: new Date(Date.now() - 100000).toISOString() },
      { title: `Residential Building Fire Risk`, category: 'government', city: 'Delhi', urgency_score: 9, status: 'open', assigned_department: 'fire_safety', assigned_worker_name: '', description: 'Exposed wires near highly flammable warehouse materials.', created_at: new Date(Date.now() - 500000).toISOString() },
      { title: `Transformer Oil Fire`, category: 'government', city: 'Delhi', urgency_score: 10, status: 'open', assigned_department: 'fire_safety', assigned_worker_name: '', description: 'Transformer exploded causing an oil fire.', created_at: new Date(Date.now() - 50000).toISOString() }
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
    const rajkotDeptMap = {
      'pwd': 'rmc_roads',
      'health_sanitation': 'rmc_solid_waste',
      'water_works': 'rmc_water',
      'drainage': 'rmc_drainage',
      'electricity': 'pgvcl',
      'encroachment': 'rmc_roads', // fallback
      'fire_safety': 'rmc_water'   // fallback
    };
    
    for (const need of mockNeeds) {
      const ref = db.collection('needs').doc();
      batch.set(ref, {
        ...need,
        city: 'Rajkot',
        title: need.title.replace('Delhi', 'Rajkot'),
        assigned_department: rajkotDeptMap[need.assigned_department] || need.assigned_department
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
