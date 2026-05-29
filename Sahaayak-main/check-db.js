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
  console.log(`Total tasks: ${snapshot.size}`);
  
  snapshot.docs.slice(0, 3).forEach(doc => {
    console.log(`\nTask ID: ${doc.id}`);
    console.log(JSON.stringify(doc.data(), null, 2));
  });
}

run().then(() => process.exit(0)).catch(e => { console.error(e); process.exit(1); });
