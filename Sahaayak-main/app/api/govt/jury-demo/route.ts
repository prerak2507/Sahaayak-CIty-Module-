import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { db } from '@/lib/firebase/config';
import { collection, addDoc, query, where, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { DEPARTMENT_EMPLOYEES } from '@/lib/data/govt-data';

// 🏢 Fail-Safe High-Fidelity New Delhi Fallbacks for 100% Demo Resilience
const FALLBACKS: Record<string, any> = {
  waterlogging: {
    title: "Minto Bridge Underpass Monsoon Waterlogging Alert",
    description: "Severe waterlogging has flooded the Minto Bridge underpass to a depth of 4.5 feet following a heavy monsoon downpour. Drainage pumps are completely submerged and inoperable, resulting in a total traffic gridlock across Connaught Place Outer Circle, Deen Dayal Upadhyaya Marg, and ITO intersection. Dynamic PWD traffic diversions have been initiated.",
    assigned_department: "drainage",
    secondary_department: "pwd",
    urgency_score: 10,
    latitude: 28.6329,
    longitude: 77.2238,
    landmark: "Minto Bridge Underpass",
    routing_reason: "AI autonomous dispatch routed to Sewerage & Drainage (Primary) for pump extraction operations and PWD Roads (Secondary) for structural underpass inspection and traffic barricading."
  },
  aqi: {
    title: "Severe AQI Spike & Smog Gridlock at Anand Vihar ISBT",
    description: "The ambient air quality index (AQI) has breached the critical threshold of 488+ ('Severe+') at Anand Vihar ISBT and Maharajpur border. Extreme particulate concentration (PM2.5 & PM10) aggravated by municipal road dust, local crop residue, and low boundary layer heights. Commuters are experiencing acute breathing issues and severely degraded visibility.",
    assigned_department: "health_sanitation",
    secondary_department: "pwd",
    urgency_score: 9,
    latitude: 28.6468,
    longitude: 77.3160,
    landmark: "Anand Vihar ISBT & Metro Hub",
    routing_reason: "AI autonomous dispatch routed to Sanitation (Primary) for urgent deployment of high-pressure anti-smog water sprayers and vacuum sweepers, and PWD (Secondary) to manage vehicular dust suppression."
  },
  frothing: {
    title: "Toxic Chemical Frothing & Industrial Spill in Yamuna River",
    description: "A thick blanket of toxic white foam (surfactants and phosphates) has covered the surface of the Yamuna River near the Kalindi Kunj Barrage. Industrial waste discharges and untreated municipal sewer outfalls upstream are causing extreme eutrophication, threatening raw water intake at the downstream Okhla Water Filtration Plant.",
    assigned_department: "water_works",
    secondary_department: "drainage",
    urgency_score: 9,
    latitude: 28.5462,
    longitude: 77.3160,
    landmark: "Kalindi Kunj Yamuna Barrage",
    routing_reason: "AI autonomous dispatch routed to Water Works (Primary) to implement immediate filtration counter-measures and raw water quality tests, and Drainage (Secondary) to seal chemical industrial sewerage inflows upstream."
  }
};

export async function POST(request: Request) {
  let executionLogs: string[] = [];
  executionLogs.push(`[${new Date().toISOString()}] [SYSTEM] Telemetry ping received by Delhi Command Center.`);
  
  try {
    const body = await request.json();
    const { scenario, action } = body;
    
    if (action === 'simulate_sos') {
      const docRef = await addDoc(collection(db, 'needs'), {
        title: "LIVE CRITICAL EMERGENCY SOS (Simulated)",
        description: `SOS: Live physical violence/assault distress reported via simulated WhatsApp intercept. GPS Verified.`,
        category: "fire_safety",
        assignment_type: "government",
        assigned_department: "fire_safety",
        urgency_score: 10.0,
        latitude: 28.6329,
        longitude: 77.2238,
        landmark: "Simulated SOS Location",
        routing_reason: "CRITICAL SOS BYPASS - Direct emergency dispatch SMS routed to Police PCR Van 14.",
        status: "active",
        created_at: new Date().toISOString(),
        city: "New Delhi",
        is_sos: true,
        phone_number: "9876543210"
      });
      await addDoc(collection(db, 'telemetry_logs'), { message: "[EMERGENCY OVERRIDE] Active violence detected. Civic dispatch aborted.", type: "error", timestamp: new Date().toISOString() });
      await addDoc(collection(db, 'telemetry_logs'), { message: "[SMS SIMULATION] Dispatching exact GPS coordinates to New Delhi Police Control Room.", type: "dispatcher", timestamp: new Date().toISOString() });
      return NextResponse.json({ success: true, documentId: docRef.id });
    }

    if (action === 'purge_all') {
      await addDoc(collection(db, 'telemetry_logs'), { message: "[SYSTEM] Wiping Firestore /active_issues... Resetting worker states... Complete.", type: "system", timestamp: new Date().toISOString() });
      const q = query(collection(db, 'needs'));
      const snapshot = await getDocs(q);
      await Promise.all(snapshot.docs.map(docSnap => deleteDoc(doc(db, 'needs', docSnap.id))));
      const logSnapshot = await getDocs(collection(db, 'telemetry_logs'));
      await Promise.all(logSnapshot.docs.map(docSnap => deleteDoc(doc(db, 'telemetry_logs', docSnap.id))));
      return NextResponse.json({ success: true });
    }

    if (action) {
      return NextResponse.json({ success: true });
    }

    if (!scenario || !['waterlogging', 'aqi', 'frothing'].includes(scenario)) {
      return NextResponse.json({ error: "Invalid or missing scenario trigger." }, { status: 400 });
    }

    executionLogs.push(`[${new Date().toISOString()}] [SYSTEM] Locked target simulation scenario: "${scenario.toUpperCase()}".`);
    
    let generatedData: any = null;
    let methodUsed = "AI_GENERATED";

    // 🔑 Attempt to invoke the secure server-side Gemini AI engine
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      executionLogs.push(`[${new Date().toISOString()}] [AI ENGINE] Secure API Key detected. Initializing Gemini 2.5 Flash...`);
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const systemInstruction = `Role: You are an emergency municipal dispatcher for New Delhi, India. 
Task: Generate a hyper-realistic infrastructure crisis JSON payload. 
GEOGRAPHIC CONSTRAINT: You MUST use real, accurate coordinates (Latitude/Longitude) and exact famous street/landmark names in Delhi that correspond to the crisis. 
- If waterlogging: use coordinates for Minto Bridge or ITO. 
- If severe pollution: use coordinates for Anand Vihar or Bawana. 
- If traffic gridlock: use coordinates for Ashram Chowk or DND Flyway. 
Do not use generic addresses. The data must perfectly map to a real Delhi location.`;

        const model = genAI.getGenerativeModel({ 
          model: "gemini-1.5-flash",
          systemInstruction: systemInstruction,
          generationConfig: {
            temperature: 0.1,
            responseMimeType: "application/json"
          }
        });

        const prompt = `Generate a hyper-realistic, highly detailed incident report in JSON format representing the following Delhi crisis scenario: "${scenario}".
Your response MUST be a single valid JSON object matching the following structure:
{
  "title": "Highly descriptive, specific title in English mentioning the landmark and the emergency",
  "description": "A very detailed, 2-3 sentence technical description of the municipal emergency, mentioning Delhi landmarks, the specific impact, and traffic/health blockages",
  "urgency_score": 9,
  "latitude": 28.6329,
  "longitude": 77.2238,
  "landmark": "Exact New Delhi landmark name",
  "routing_reason": "Technical autonomous routing reason explaining the choice of assigned departments",
  "assigned_department": "drainage",
  "secondary_department": "pwd"
}

Specific rules for the JSON:
1. "assigned_department" and "secondary_department" MUST be selected from this set of MCD departments: 'pwd', 'health_sanitation', 'water_works', 'drainage', 'electricity', 'encroachment', 'fire_safety'.
2. For scenario 'waterlogging': set assigned_department to 'drainage' and secondary_department to 'pwd'. Landmark coordinates must be around Minto Bridge underpass (approx Lat 28.6329, Lng 77.2238) or ITO.
3. For scenario 'aqi': set assigned_department to 'health_sanitation' and secondary_department to 'pwd' (or 'fire_safety'). Landmark coordinates must be around Anand Vihar ISBT (approx Lat 28.6468, Lng 77.3160) or Bawana.
4. For scenario 'frothing': set assigned_department to 'water_works' and secondary_department to 'drainage'. Landmark coordinates must be around Kalindi Kunj Yamuna Barrage (approx Lat 28.5462, Lng 77.3160) or ITO Barrage.
5. "latitude" and "longitude" MUST be numeric floating-point values, not strings.
6. Return only the raw JSON. Do not wrap it in markdown blockticks like \`\`\`json.`;

        executionLogs.push(`[${new Date().toISOString()}] [AI ENGINE] Dispatching request payload to Gemini neural network...`);
        const result = await model.generateContent(prompt);

        const textResponse = result.response.text().trim();
        executionLogs.push(`[${new Date().toISOString()}] [AI ENGINE] Response received from Gemini network (length: ${textResponse.length} chars).`);

        // Clean any markdown wrapper formatting just in case
        let cleanJson = textResponse;
        if (cleanJson.startsWith('```')) {
          cleanJson = cleanJson.replace(/^```(json)?/, '').replace(/```$/, '').trim();
        }

        generatedData = JSON.parse(cleanJson);
        executionLogs.push(`[${new Date().toISOString()}] [AI ENGINE] Successfully parsed structural JSON from Gemini. Coordinates locked: [${generatedData.latitude}, ${generatedData.longitude}].`);
      } catch (aiErr: any) {
        executionLogs.push(`[${new Date().toISOString()}] [WARNING] Gemini API invocation/parsing failed: ${aiErr.message}`);
        executionLogs.push(`[${new Date().toISOString()}] [FIRESHELD-RESOLVER] Activating high-fidelity geodetic offline fallback...`);
        generatedData = FALLBACKS[scenario];
        methodUsed = "OFFLINE_FALLBACK";
      }
    } else {
      executionLogs.push(`[${new Date().toISOString()}] [WARNING] process.env.GEMINI_API_KEY is not defined in system environment.`);
      executionLogs.push(`[${new Date().toISOString()}] [FIRESHELD-RESOLVER] Activating high-fidelity geodetic offline fallback...`);
      generatedData = FALLBACKS[scenario];
      methodUsed = "OFFLINE_FALLBACK";
    }

    // 👷 3. Autonomous Crew Dispatcher Integration (Match database field workers)
    const primaryDept = generatedData.assigned_department || "pwd";
    const secondaryDept = generatedData.secondary_department || null;

    const primaryEmployees = DEPARTMENT_EMPLOYEES[primaryDept] || [];
    const matchedPrimaryEmp = primaryEmployees[0] || null;

    let matchedSecondaryEmp = null;
    if (secondaryDept) {
      const secondaryEmployees = DEPARTMENT_EMPLOYEES[secondaryDept] || [];
      matchedSecondaryEmp = secondaryEmployees[0] || null;
    }

    executionLogs.push(`[${new Date().toISOString()}] [CREW DISPATCHER] Commencing autonomous field engineer profiling...`);
    if (matchedPrimaryEmp) {
      executionLogs.push(`[${new Date().toISOString()}] [CREW DISPATCHER] Matched Primary Specialist: ${matchedPrimaryEmp.name} (${matchedPrimaryEmp.title}).`);
    }
    if (matchedSecondaryEmp) {
      executionLogs.push(`[${new Date().toISOString()}] [CREW DISPATCHER] Matched Dual-Field Collaborator: ${matchedSecondaryEmp.name} (${matchedSecondaryEmp.title}).`);
    }

    // Append full dispatcher profiles to Firestore node
    const firestoreNode = {
      title: generatedData.title,
      description: generatedData.description,
      category: "government",
      assigned_department: primaryDept,
      secondary_department: secondaryDept,
      urgency_score: Number(generatedData.urgency_score) || 8,
      latitude: Number(generatedData.latitude) || 28.6139,
      longitude: Number(generatedData.longitude) || 77.2090,
      landmark: generatedData.landmark || "New Delhi Hub",
      routing_reason: matchedPrimaryEmp
        ? `Autonomously dispatched to Primary HOD Specialist ${matchedPrimaryEmp.name} (${matchedPrimaryEmp.title})${matchedSecondaryEmp ? ` in dual-field collaboration with ${matchedSecondaryEmp.name} (${matchedSecondaryEmp.title})` : ''} via Delhi Command AI Optimizer.`
        : generatedData.routing_reason,
      status: matchedPrimaryEmp ? "dispatched" : "pending",
      created_at: new Date().toISOString(),

      // Primary Dispatch Employee details
      assigned_worker_name: matchedPrimaryEmp ? matchedPrimaryEmp.name : null,
      assigned_worker_title: matchedPrimaryEmp ? matchedPrimaryEmp.title : null,
      assigned_worker_avatar: matchedPrimaryEmp ? matchedPrimaryEmp.avatar : null,

      // Secondary Dispatch Employee details
      secondary_worker_name: matchedSecondaryEmp ? matchedSecondaryEmp.name : null,
      secondary_worker_title: matchedSecondaryEmp ? matchedSecondaryEmp.title : null,
      secondary_worker_avatar: matchedSecondaryEmp ? matchedSecondaryEmp.avatar : null
    };

    // 💾 4. Save to Firestore Needs Collection
    executionLogs.push(`[${new Date().toISOString()}] [FIRESTORE] Writing geodetic incident document to 'needs' collection...`);
    const docRef = await addDoc(collection(db, 'needs'), firestoreNode);
    executionLogs.push(`[${new Date().toISOString()}] [SUCCESS] Seeding complete! Document ID: ${docRef.id}.`);

    return NextResponse.json({
      success: true,
      documentId: docRef.id,
      method: methodUsed,
      incident: firestoreNode,
      logs: executionLogs
    });

  } catch (error: any) {
    executionLogs.push(`[${new Date().toISOString()}] [CRITICAL ERROR] Thread terminated abruptly: ${error.message}`);
    return NextResponse.json({
      success: false,
      error: error.message,
      logs: executionLogs
    }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  let executionLogs = [];
  executionLogs.push(`[${new Date().toISOString()}] [PURGE-INIT] Initiating sector-wide simulation cleanup...`);
  try {
    const q = query(collection(db, 'needs'), where('category', '==', 'government'));
    const snapshot = await getDocs(q);
    
    executionLogs.push(`[${new Date().toISOString()}] [PURGE-SCAN] Found ${snapshot.size} active simulation nodes to delete.`);
    
    const deletePromises = snapshot.docs.map(docSnap => deleteDoc(doc(db, 'needs', docSnap.id)));
    await Promise.all(deletePromises);
    
    executionLogs.push(`[${new Date().toISOString()}] [PURGE-COMPLETE] All active simulation nodes successfully deleted.`);
    
    return NextResponse.json({
      success: true,
      logs: executionLogs
    });
  } catch (error: any) {
    executionLogs.push(`[${new Date().toISOString()}] [CRITICAL PURGE ERROR] Cleanup aborted: ${error.message}`);
    return NextResponse.json({
      success: false,
      error: error.message,
      logs: executionLogs
    }, { status: 500 });
  }
}
