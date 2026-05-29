const admin = require('firebase-admin');
require('dotenv').config({ path: '.env.local' });

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY
        ? process.env.FIREBASE_PRIVATE_KEY.replace(/['"]/g, '').replace(/\\n/g, '\n')
        : undefined,
    }),
  });
}

const db = admin.firestore();

async function run() {
  const snapshot = await db.collection('needs').get();
  console.log(`Scanning ${snapshot.size} total tasks for missing is_simulated flags...`);
  
  const batch = db.batch();
  let updated = 0;

  snapshot.docs.forEach(doc => {
    const data = doc.data();
    
    // Check if it looks like a simulated task from handleSeedSimulation
    const isOldSimulated = 
      (data.routing_reason && data.routing_reason.includes('Command AI')) ||
      (data.landmark && data.landmark.includes('Zone')) ||
      (data.title && [
        "Massive Pothole Cluster", "Road Surface Cave-in", "Damaged Divider/Signage",
        "Illegal Garbage Dump", "Bio-Hazard Spill", "Blocked Public Toilet",
        "Main Supply Pipe Burst", "Valve Station Malfunction", "Contaminated Supply",
        "Sewer Line Blockage", "Open Manhole Danger", "Storm Water Drain Clog",
        "Live Wire Snapped", "Transformer Blowout", "Streetlight Grid Failure",
        "Illegal Slum Extension", "Commercial Setup on Road",
        "Commercial Building Smoke", "Chemical Spill Hazard"
      ].includes(data.title));

    // If it looks simulated but doesn't have the flag, add it
    if (isOldSimulated && !data.is_simulated) {
      batch.update(doc.ref, { is_simulated: true });
      updated++;
      console.log(`Flagged task ${doc.id} (${data.title}) as simulated.`);
    }
  });

  if (updated > 0) {
    await batch.commit();
    console.log(`Successfully retroactively flagged ${updated} old tasks with is_simulated: true.`);
  } else {
    console.log("No missing simulated flags found.");
  }
}

run().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
