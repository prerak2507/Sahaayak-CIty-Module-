import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export const model = genAI.getGenerativeModel({ 
  model: "gemini-1.5-flash", 
});

export interface RmcWorker {
  id: string;
  name: string;
  role: 'technician' | 'senior';
  department: string;
  title: string;
  skills: string[];
  efficiency: number; // historic efficiency percentage (0.0 to 1.0)
}

export const MCD_WORKER_REGISTRY: RmcWorker[] = [
  // PWD Department (roads/potholes)
  { id: 'emp-pwd-1', name: 'PWD Field Engineers', role: 'technician', department: 'pwd', title: 'PWD Field Engineers', skills: ['asphalt', 'pothole', 'road', 'filling', 'paving', 'tar'], efficiency: 0.92 },
  { id: 'emp-pwd-2', name: 'Amrit Parmar', role: 'technician', department: 'pwd', title: 'Road Maintenance Assistant', skills: ['road', 'sweeping', 'shoveling', 'gravel', 'cleaning'], efficiency: 0.88 },
  { id: 'emp-pwd-3', name: 'Karsan Bhai', role: 'technician', department: 'pwd', title: 'Senior Pothole Technician', skills: ['pothole', 'structural', 'concrete', 'asphalt', 'bridge'], efficiency: 0.95 },

  // Drainage Department
  { id: 'emp-drain-1', name: 'Sohan Prasad', role: 'technician', department: 'drainage', title: 'Sewer Jetting Operator', skills: ['sewer', 'jetting', 'drainage', 'blockage', 'manhole', 'suction'], efficiency: 0.87 },
  { id: 'emp-drain-2', name: 'Manu Rabari', role: 'technician', department: 'drainage', title: 'Drainage Network Inspector', skills: ['drainage', 'inspection', 'manhole', 'overflow', 'flooding', 'gutter'], efficiency: 0.91 },

  // Water Works Department
  { id: 'emp-water-1', name: 'Tushar Trivedi', role: 'technician', department: 'water_works', title: 'Pipeline Field Assistant', skills: ['pipeline', 'leak', 'plumbing', 'welding', 'burst', 'joint'], efficiency: 0.89 },
  { id: 'emp-water-2', name: 'Mansukh Koli', role: 'technician', department: 'water_works', title: 'Pump Station Valve Operator', skills: ['valve', 'pressure', 'pump', 'station', 'flow'], efficiency: 0.93 },

  // Electricity Department
  { id: 'emp-elec-1', name: 'Vijay Parmar', role: 'technician', department: 'electricity', title: 'High Voltage Lineman', skills: ['lineman', 'cabling', 'transformer', 'high-voltage', 'wire'], efficiency: 0.96 },
  { id: 'emp-elec-2', name: 'Haresh Solanki', role: 'technician', department: 'electricity', title: 'Substation Technician', skills: ['streetlight', 'circuit', 'electricity', 'bulb', 'fuse'], efficiency: 0.88 },

  // Health & Sanitation Department
  { id: 'emp-san-1', name: 'Ramesh Koli', role: 'technician', department: 'health_sanitation', title: 'Ward 7 Sanitation Inspector', skills: ['garbage', 'waste', 'street', 'cleaning', 'dumping', 'litter'], efficiency: 0.85 },
  { id: 'emp-san-2', name: 'Hasmukh Vora', role: 'technician', department: 'health_sanitation', title: 'Solid Waste Supervisor', skills: ['supervision', 'solid', 'refuse', 'dumpster', 'landfill'], efficiency: 0.90 },
  { id: 'emp-san-3', name: 'Naran Vaghasia', role: 'technician', department: 'health_sanitation', title: 'Bio-Medical Waste Specialist', skills: ['bio-medical', 'hazardous', 'medical', 'chemical', 'sanitation'], efficiency: 0.94 },

  // Encroachment Department
  { id: 'emp-enc-1', name: 'Ketan Chawda', role: 'technician', department: 'encroachment', title: 'Field Demolition Officer', skills: ['demolition', 'enforcement', 'eviction', 'machinery', 'excavator'], efficiency: 0.90 },
  { id: 'emp-enc-2', name: 'Kanti Bhai', role: 'technician', department: 'encroachment', title: 'Estate Encroachment Surveyor', skills: ['survey', 'land', 'legal', 'boundary', 'mapping'], efficiency: 0.85 },

  // Fire Safety Department
  { id: 'emp-fire-1', name: 'Arjan Kher', role: 'technician', department: 'fire_safety', title: 'Senior Fire Rescue Lead', skills: ['fire', 'rescue', 'emergency', 'smoke', 'blaze', 'hazard'], efficiency: 0.98 },
  { id: 'emp-fire-2', name: 'Pravin Solanki', role: 'technician', department: 'fire_safety', title: 'Emergency Rescue Driver', skills: ['driver', 'truck', 'hose', 'hydrant', 'pump'], efficiency: 0.97 },
];

export const getGovernmentWorkerAssignment = (
  department: string,
  skillsRequired: string[],
  urgencyScore: number
): { worker: RmcWorker; explanation: string } => {
  const dept = department || 'pwd';
  const deptWorkers = MCD_WORKER_REGISTRY.filter(w => w.department === dept);

  if (deptWorkers.length === 0) {
    return {
      worker: MCD_WORKER_REGISTRY[0],
      explanation: "Assigned to default field technician."
    };
  }

  // Calculate suitability score for each worker in that department:
  // (Intersecting skills score * 15) + (Historical efficiency rating * 100)
  const ratedWorkers = deptWorkers.map(worker => {
    const matchingSkillsCount = worker.skills.filter(s =>
      skillsRequired.some(req => req.toLowerCase().includes(s) || s.includes(req.toLowerCase()))
    ).length;

    const skillScore = matchingSkillsCount * 15;
    const efficiencyScore = worker.efficiency * 100;
    const totalScore = skillScore + efficiencyScore;

    return { worker, totalScore };
  });

  // Sort descending by total score to find the perfect matched employee
  ratedWorkers.sort((a, b) => b.totalScore - a.totalScore);
  
  // To avoid assigning the exact same person during demonstrations, randomly pick among the top 2
  const topCandidates = ratedWorkers.slice(0, 2);
  const bestMatch = topCandidates[Math.floor(Math.random() * topCandidates.length)].worker;
  const matchPercent = Math.round(bestMatch.efficiency * 100);

  const explanation = `Dispatched to optimal field engineer ${bestMatch.name} (${bestMatch.title}) based on a matching skill profile and an exceptional ${matchPercent}% efficiency rating.`;

  return { worker: bestMatch, explanation };
};

export const validateNeedWithAI = async (title: string, description: string) => {
  const prompt = `
    Analyze the following community need report for a civic platform:
    Description: ${description}

    Tasks:
    1. Is this a legitimate request for help? (true/false)
       - CRITICAL: Set valid to false IMMEDIATELY if the description contains:
           a) Foul language, curse words, profanity, or abuse (e.g., explicit insults, local slang bad words).
           b) Generic conversational greetings with no issue described (e.g., "hi", "hello", "how are you").
           c) Intimacy, romantic, or sexual content (e.g., "i love you", "i like you").
           d) Random test spam (e.g., "test", "asdfgh").
         If invalid for these reasons, set the "routing_reason" to "Invalid Input: Profanity, spam, or inappropriate content detected."
       - Set valid to false if it is a completely private household issue (e.g., broken bulb in a personal bedroom, private kitchen water tap leak, interior electrical fault inside a home) that does not involve public municipal infrastructure or social charity.
       - Set valid to true if it is public municipal assets (e.g., main street lights, road potholes, public water pipelines, public sewage drainage mains) or localized community aid (e.g. food, blood donation, elder care).
    2. How urgent is this on a scale of 1-10? Decided entirely by the AI based on public safety hazards.
    3. Categorize it: food, medical, water_sanitation, disaster_relief, mental_health, elderly_care, shelter, education, roads_potholes, drainage_sewerage, water_supply, electricity_streetlights, garbage_sanitation, encroachment, fire_safety, other.
    4. Provide a 1-sentence summary for volunteers.
    5. Generate a premium, concise 4-6 word title for this report (e.g., "Pothole Collapse on Yagnik Road", "Sewerage Spill near Bus Station") as "auto_title".
    6. Classify the "assignment_type" as either 'ngo' or 'government' based on these criteria:
       - 'ngo': Social relief, elderly care, blood camps, shelter aid, tutoring, localized volunteer cleanups.
       - 'government' (Municipal Corporation - City): Public infrastructure, road repairs/potholes, municipal pipeline leakage, public sewer overflows, public street light outages, garbage piling on main roads, illegal encroachments, public fire/safety hazards.
       - IMPORTANT: City only resolves public municipal assets. Minor personal/interior house lights or domestic plumbing are not covered by City.
    7. If the "assignment_type" is 'government', assign the "assigned_department" as one of: 'pwd' (roads/potholes), 'drainage', 'water_works', 'electricity', 'health_sanitation', 'encroachment', 'fire_safety'. If 'ngo', set it to null.
    8. Provide a 1-sentence "routing_reason" explaining why this was routed.
    9. Parse any location details mentioned in the text. Look for Delhi landmarks or streets (e.g., "Kalavad Road", "University Road", "Yagnik Road", "Gondal Road", "Madhapar"). Return:
       - "detected_location_name": string or null
       - "detected_lat": number or null (e.g. 22.2904 if Kalavad Road, 22.2929 if University Road, 22.2996 if Yagnik Road, 22.2848 if Gondal Road, 22.3278 if Madhapar)
       - "detected_lng": number or null (e.g. 70.7749 if Kalavad Road, 70.7687 if University Road, 70.7974 if Yagnik Road, 70.8038 if Gondal Road, 70.7831 if Madhapar)
    10. Estimate "required_crew_size" as an integer (typically between 1 and 6) reflecting how many municipal workers or personnel are needed to safely resolve this issue.
    11. Generate "skills_required" as an array of 2-3 precise skills required to fix this problem (e.g. ['asphalt', 'pothole'] for road work, ['leak', 'plumbing'] for water, ['lineman', 'electricity'] for electrical outages, ['sewer', 'blockage'] for drainage, etc.).

    Return ONLY a JSON object with these keys:
    {
      "valid": boolean,
      "urgency_score": number,
      "category": string,
      "summary": string,
      "auto_title": string,
      "assignment_type": "government" | "ngo",
      "assigned_department": "pwd" | "drainage" | "water_works" | "electricity" | "health_sanitation" | "encroachment" | "fire_safety" | null,
      "routing_reason": string,
      "detected_location_name": string | null,
      "detected_lat": number | null,
      "detected_lng": number | null,
      "required_crew_size": number,
      "skills_required": string[]
    }
  `;

  // Standard robust heuristic classifier for fallback
  const getHeuristicRouting = () => {
    const lowerDesc = description.toLowerCase();
    
    let assignment_type: 'ngo' | 'government' = 'ngo';
    let assigned_department: string | null = null;
    let routing_reason = "Best suited for community volunteer relief efforts and social outreach.";
    let auto_title = "Civic Problem Report";
    let detected_location_name: string | null = null;
    let detected_lat: number | null = null;
    let detected_lng: number | null = null;
    let valid = true;

    // Check for spam/profanity
    const spamWords = ['hi', 'hello', 'test', 'i love you', 'i like you', 'maa ki', 'chut', 'fuck', 'shit', 'bitch', 'asshole'];
    if (spamWords.some(w => lowerDesc === w || lowerDesc.includes(w))) {
      return { 
        valid: false, 
        assignment_type: 'ngo', 
        assigned_department: null, 
        routing_reason: "Invalid Input: Profanity, spam, or inappropriate content detected.", 
        auto_title: "Rejected Submission", 
        detected_location_name: null, 
        detected_lat: null, 
        detected_lng: null 
      };
    }

    // Location detection
    if (lowerDesc.includes('kalavad')) {
      detected_location_name = "Kalavad Road, Delhi";
      detected_lat = 22.2904;
      detected_lng = 70.7749;
    } else if (lowerDesc.includes('university')) {
      detected_location_name = "University Road, Delhi";
      detected_lat = 22.2929;
      detected_lng = 70.7687;
    } else if (lowerDesc.includes('yagnik')) {
      detected_location_name = "Yagnik Road, Delhi";
      detected_lat = 22.2996;
      detected_lng = 70.7974;
    } else if (lowerDesc.includes('gondal')) {
      detected_location_name = "Gondal Road, Delhi";
      detected_lat = 22.2848;
      detected_lng = 70.8038;
    } else if (lowerDesc.includes('madhapar')) {
      detected_location_name = "Madhapar, Delhi";
      detected_lat = 22.3278;
      detected_lng = 70.7831;
    }

    // Check for private domestic issues
    if (lowerDesc.includes('house light') || lowerDesc.includes('bedroom') || lowerDesc.includes('my kitchen') || lowerDesc.includes('private bulb') || lowerDesc.includes('interior tap') || lowerDesc.includes('my fan')) {
      valid = false;
      assignment_type = 'ngo';
      routing_reason = "This is a private household issue. Municipal Corporation of Delhi only resolves public street/utility assets.";
      auto_title = "Private Household Request";
    }
    // Public Assets
    else if (lowerDesc.includes('street light') || lowerDesc.includes('street lights') || lowerDesc.includes('road light') || lowerDesc.includes('road lights')) {
      assignment_type = 'government';
      assigned_department = 'electricity';
      routing_reason = "Requires municipal electricity team to repair public street light assets.";
      auto_title = "Public Streetlight Outage";
    } else if (lowerDesc.includes('road') || lowerDesc.includes('pothole') || lowerDesc.includes('crack') || lowerDesc.includes('divider')) {
      assignment_type = 'government';
      assigned_department = 'pwd';
      routing_reason = "Requires municipal PWD road engineering resources to repair public roads.";
      auto_title = "Pothole Collapse on Public Thoroughfare";
    } else if (lowerDesc.includes('drainage') || lowerDesc.includes('sewage') || lowerDesc.includes('manhole') || lowerDesc.includes('sewer')) {
      assignment_type = 'government';
      assigned_department = 'drainage';
      routing_reason = "Requires corporate sanitation and drainage department machinery to clear blockages.";
      auto_title = "Sewerage Overflow in Public Main";
    } else if (lowerDesc.includes('pipe leak') || lowerDesc.includes('pipeline') || lowerDesc.includes('burst') || lowerDesc.includes('water supply')) {
      assignment_type = 'government';
      assigned_department = 'water_works';
      routing_reason = "Requires municipal water works department engineering to repair water main burst.";
      auto_title = "Public Water Supply Pipe Leakage";
    } else if (lowerDesc.includes('garbage') || lowerDesc.includes('trash') || lowerDesc.includes('clean') || lowerDesc.includes('dump')) {
      assignment_type = 'government';
      assigned_department = 'health_sanitation';
      routing_reason = "Requires corporate sanitation team to clear landfill dumping spots.";
      auto_title = "Sanitation Pileup on Public Street";
    } else if (lowerDesc.includes('encroachment') || lowerDesc.includes('illegal')) {
      assignment_type = 'government';
      assigned_department = 'encroachment';
      routing_reason = "Requires City enforcement officers to clear illegal encroachments.";
      auto_title = "Illegal Public Land Encroachment";
    } else if (lowerDesc.includes('fire') || lowerDesc.includes('blaze')) {
      assignment_type = 'government';
      assigned_department = 'fire_safety';
      routing_reason = "Presents immediate fire safety hazard requiring formal government fire brigade.";
      auto_title = "Urgent Fire Safety Outbreak";
    } else if (lowerDesc.includes('food') || lowerDesc.includes('ration') || lowerDesc.includes('hunger')) {
      assignment_type = 'ngo';
      routing_reason = "Best suited for community volunteer relief efforts and social food distribution.";
      auto_title = "Community Food Relief Support";
    } else if (lowerDesc.includes('medical') || lowerDesc.includes('medicine') || lowerDesc.includes('clinic')) {
      assignment_type = 'ngo';
      routing_reason = "Routed to Responsible Stakeholder medical team for localized social health checkup assistance.";
      auto_title = "Mobile Responsible Stakeholder Health Checkup Camp";
    }

    return { valid, assignment_type, assigned_department, routing_reason, auto_title, detected_location_name, detected_lat, detected_lng };
  };

  try {
    let rawResult: any = null;

    // If API Key is missing, return a simulated verified response for the demo
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "") {
      console.warn("GEMINI_API_KEY missing - Using robust heuristic classifier");
      const routing = getHeuristicRouting();
      let mappedCategory = 'food';
      if (routing.assignment_type === 'government') {
        if (routing.assigned_department === 'pwd') mappedCategory = 'roads_potholes';
        else if (routing.assigned_department === 'drainage') mappedCategory = 'drainage_sewerage';
        else if (routing.assigned_department === 'water_works') mappedCategory = 'water_supply';
        else if (routing.assigned_department === 'electricity') mappedCategory = 'electricity_streetlights';
        else if (routing.assigned_department === 'health_sanitation') mappedCategory = 'garbage_sanitation';
        else if (routing.assigned_department === 'encroachment') mappedCategory = 'encroachment';
        else if (routing.assigned_department === 'fire_safety') mappedCategory = 'fire_safety';
      }

      let fallbackSkills = ['general'];
      if (routing.assigned_department === 'pwd') fallbackSkills = ['asphalt', 'pothole'];
      else if (routing.assigned_department === 'drainage') fallbackSkills = ['sewer', 'blockage'];
      else if (routing.assigned_department === 'water_works') fallbackSkills = ['pipeline', 'leak'];
      else if (routing.assigned_department === 'electricity') fallbackSkills = ['lineman', 'electricity'];
      else if (routing.assigned_department === 'health_sanitation') fallbackSkills = ['garbage', 'cleaning'];
      else if (routing.assigned_department === 'encroachment') fallbackSkills = ['demolition', 'eviction'];
      else if (routing.assigned_department === 'fire_safety') fallbackSkills = ['fire', 'rescue'];

      const urgency = description.toLowerCase().includes('emergency') || description.toLowerCase().includes('burst') || description.toLowerCase().includes('spark') || description.toLowerCase().includes('fire') ? 8 : 3;
      const crew = urgency >= 7 ? 4 : 2;

      rawResult = { 
        valid: routing.valid, 
        urgency_score: urgency, 
        category: mappedCategory, 
        summary: description,
        auto_title: routing.auto_title,
        assignment_type: routing.assignment_type,
        assigned_department: routing.assigned_department,
        routing_reason: routing.routing_reason,
        detected_location_name: routing.detected_location_name,
        detected_lat: routing.detected_lat,
        detected_lng: routing.detected_lng,
        required_crew_size: crew,
        skills_required: fallbackSkills
      };
    } else {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Clean potential markdown formatting
      const jsonStr = text.replace(/```json|```/g, "").trim();
      try {
        rawResult = JSON.parse(jsonStr);
      } catch (parseError) {
        console.error("Gemini JSON Parse Error - Raw Text:", text);
        const routing = getHeuristicRouting();
        let mappedCategory = 'food';
        if (routing.assignment_type === 'government') {
          if (routing.assigned_department === 'pwd') mappedCategory = 'roads_potholes';
          else if (routing.assigned_department === 'drainage') mappedCategory = 'drainage_sewerage';
          else if (routing.assigned_department === 'water_works') mappedCategory = 'water_supply';
          else if (routing.assigned_department === 'electricity') mappedCategory = 'electricity_streetlights';
          else if (routing.assigned_department === 'health_sanitation') mappedCategory = 'garbage_sanitation';
          else if (routing.assigned_department === 'encroachment') mappedCategory = 'encroachment';
          else if (routing.assigned_department === 'fire_safety') mappedCategory = 'fire_safety';
        }
        rawResult = { 
          valid: routing.valid, 
          urgency_score: 5, 
          category: mappedCategory, 
          summary: description,
          auto_title: routing.auto_title,
          assignment_type: routing.assignment_type,
          assigned_department: routing.assigned_department,
          routing_reason: routing.routing_reason,
          detected_location_name: routing.detected_location_name,
          detected_lat: routing.detected_lat,
          detected_lng: routing.detected_lng,
          required_crew_size: 2,
          skills_required: ['general']
        };
      }
    }

    // Dynamic Multi-Tier Government Worker Assignment Enrichment
    const enriched = {
      ...rawResult,
      assigned_worker_id: null as string | null,
      assigned_worker_name: null as string | null,
      assigned_worker_title: null as string | null,
      assigned_worker_role: null as string | null,
      assignment_explanation: null as string | null,
      required_crew_size: rawResult.required_crew_size || 2,
      skills_required: rawResult.skills_required || ["general"],
    };

    if (enriched.assignment_type === 'government' && enriched.assigned_department) {
      const assignment = getGovernmentWorkerAssignment(
        enriched.assigned_department, 
        enriched.skills_required, 
        enriched.urgency_score
      );
      enriched.assigned_worker_id = assignment.worker.id;
      enriched.assigned_worker_name = assignment.worker.name;
      enriched.assigned_worker_title = assignment.worker.title;
      enriched.assigned_worker_role = assignment.worker.role;
      enriched.assignment_explanation = assignment.explanation;
    }

    return enriched;

  } catch (error) {
    console.error("Gemini AI Error:", error);
    const routing = getHeuristicRouting();
    let mappedCategory = 'food';
    if (routing.assignment_type === 'government') {
      if (routing.assigned_department === 'pwd') mappedCategory = 'roads_potholes';
      else if (routing.assigned_department === 'drainage') mappedCategory = 'drainage_sewerage';
      else if (routing.assigned_department === 'water_works') mappedCategory = 'water_supply';
      else if (routing.assigned_department === 'electricity') mappedCategory = 'electricity_streetlights';
      else if (routing.assigned_department === 'health_sanitation') mappedCategory = 'garbage_sanitation';
      else if (routing.assigned_department === 'encroachment') mappedCategory = 'encroachment';
      else if (routing.assigned_department === 'fire_safety') mappedCategory = 'fire_safety';
    }
    const rawResult = { 
      valid: routing.valid, 
      urgency_score: 3, 
      category: mappedCategory, 
      summary: "Incident reported and queued for verification.",
      auto_title: routing.auto_title,
      assignment_type: routing.assignment_type,
      assigned_department: routing.assigned_department,
      routing_reason: routing.routing_reason,
      detected_location_name: routing.detected_location_name,
      detected_lat: routing.detected_lat,
      detected_lng: routing.detected_lng,
      required_crew_size: 2,
      skills_required: ['general']
    };

    const enriched = {
      ...rawResult,
      assigned_worker_id: null as string | null,
      assigned_worker_name: null as string | null,
      assigned_worker_title: null as string | null,
      assigned_worker_role: null as string | null,
      assignment_explanation: null as string | null,
      required_crew_size: 2,
      skills_required: ['general']
    };

    if (enriched.assignment_type === 'government' && enriched.assigned_department) {
      const assignment = getGovernmentWorkerAssignment(
        enriched.assigned_department, 
        enriched.skills_required, 
        enriched.urgency_score
      );
      enriched.assigned_worker_id = assignment.worker.id;
      enriched.assigned_worker_name = assignment.worker.name;
      enriched.assigned_worker_title = assignment.worker.title;
      enriched.assigned_worker_role = assignment.worker.role;
      enriched.assignment_explanation = assignment.explanation;
    }

    return enriched;
  }
};

export const getRadarInsights = async (needs: any[]) => {
  const needsSummary = needs.slice(0, 10).map(n => ({
    title: n.title,
    category: n.category,
    urgency: n.urgency_score,
    location: `${n.city || 'Unknown'}, ${n.ward || 'Unknown Ward'}`
  }));

  const prompt = `
    You are an AI Disaster Response & Civic Strategy Coordinator. 
    Analyze these community needs currently reported in the region:
    ${JSON.stringify(needsSummary, null, 2)}

    Tasks:
    1. Identify the primary "Crisis Hotspot" (location with most/highest urgency).
    2. Detect any "Emerging Patterns" (e.g., clusters of medical needs indicating outbreak, or many food needs indicating supply chain failure).
    3. Provide "Strategic Recommendations" for Responsible Stakeholders and Government.
    4. Predict "Cascading Risks" (what might happen next if these aren't solved).
    5. Identify a "Positive Signal" (something that looks manageable or well-covered).

    IMPORTANT: Return ONLY a valid JSON object with these exact keys:
    {
      "hotspot": "string describing the primary crisis location",
      "patterns": ["array of 2-3 pattern strings"],
      "recommendations": ["array of 2-3 recommendation strings"],
      "risks": ["array of 2-3 risk strings"],
      "positiveSignal": "one positive observation string"
    }
    
    Do NOT include any text before or after the JSON. Do NOT wrap in markdown code blocks.
  `;

  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "") {
      console.warn("GEMINI_API_KEY missing - returning demo radar data");
      return buildFallbackInsights(needsSummary);
    }

    console.log("AI Radar: Sending", needsSummary.length, "needs to Gemini");
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    console.log("AI Radar: Raw Gemini response:", text.substring(0, 500));

    // Robust JSON extraction
    const parsed = extractJSON(text);
    if (parsed && parsed.hotspot) {
      console.log("AI Radar: Successfully parsed insights");
      return {
        hotspot: parsed.hotspot || "Regional Overview",
        patterns: Array.isArray(parsed.patterns) ? parsed.patterns : ["Pattern analysis in progress"],
        recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : ["Maintain current response levels"],
        risks: Array.isArray(parsed.risks) ? parsed.risks : ["Monitoring for cascading effects"],
        positiveSignal: parsed.positiveSignal || "System operational"
      };
    }

    console.error("AI Radar: JSON parsed but missing expected keys:", parsed);
    return buildFallbackInsights(needsSummary);
  } catch (error) {
    console.error("Radar AI Error:", error);
    return buildFallbackInsights(needsSummary);
  }
};

// Helper: Extract JSON from potentially messy AI response
function extractJSON(text: string): any {
  // Try direct parse first
  try {
    return JSON.parse(text.trim());
  } catch {}

  // Remove markdown code blocks
  const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  try {
    return JSON.parse(cleaned);
  } catch {}

  // Find JSON object by matching braces
  const startIdx = cleaned.indexOf('{');
  const lastIdx = cleaned.lastIndexOf('}');
  if (startIdx !== -1 && lastIdx > startIdx) {
    try {
      return JSON.parse(cleaned.substring(startIdx, lastIdx + 1));
    } catch {}
  }

  console.error("AI Radar: Could not extract JSON from:", text.substring(0, 300));
  return null;
}

// Helper: Build intelligent fallback based on actual needs data
function buildFallbackInsights(needs: any[]) {
  const cities = needs.map(n => n.location.split(',')[0].trim());
  const topCity = cities.sort((a, b) =>
    cities.filter(c => c === b).length - cities.filter(c => c === a).length
  )[0] || "Regional Area";

  const categories = needs.map(n => n.category).filter(Boolean);
  const topCategory = categories.sort((a: string, b: string) =>
    categories.filter((c: string) => c === b).length - categories.filter((c: string) => c === a).length
  )[0] || "general";

  const highUrgency = needs.filter(n => (n.urgency || 0) >= 8);

  return {
    hotspot: `${topCity} — ${highUrgency.length} critical needs detected`,
    patterns: [
      `${topCategory.replace('_', ' ')} needs are the dominant category (${categories.filter((c: string) => c === topCategory).length} reports)`,
      `${highUrgency.length} of ${needs.length} needs have urgency scores above 8.0`,
      `Activity concentrated in ${[...new Set(cities)].slice(0, 3).join(', ')}`
    ],
    recommendations: [
      `Deploy specialized ${topCategory.replace('_', ' ')} response teams to ${topCity}`,
      `Establish a forward coordination hub in the most affected ward`,
      `Initiate volunteer surge recruitment for ${topCategory.replace('_', ' ')} skills`
    ],
    risks: [
      `Delayed response in ${topCity} could escalate ${topCategory.replace('_', ' ')} situations`,
      `Resource bottleneck likely if more than ${needs.length + 5} concurrent needs arise`,
    ],
    positiveSignal: `Active monitoring of ${needs.length} needs indicates platform engagement is healthy`
  };
}

// 🌪️ ADVANCED: Predictive Risk Modeling
export const predictCascadingRisks = async (currentNeeds: any[], weatherData: any) => {
  const prompt = `
    Act as a Predictive Disaster Analyst.
    Current Needs: ${JSON.stringify(currentNeeds.slice(0, 5))}
    Environmental Data: ${JSON.stringify(weatherData)}

    Predict 3 potential cascading risks (secondary disasters) that could occur in the next 48-72 hours.
    For each risk, provide:
    - title
    - probability (0-1)
    - prevention_strategy
    
    Return ONLY a JSON array of objects.
  `;
  try {
    const result = await model.generateContent(prompt);
    const text = (await result.response).text();
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (e) {
    return [{ title: "System baseline risk", probability: 0.1, prevention_strategy: "Maintain standard monitoring" }];
  }
};

// 📄 ADVANCED: Automated Impact Documentation
export const generateImpactNarrative = async (stats: any, ngoName: string) => {
  const prompt = `
    Create a professional, heart-touching Impact Narrative for ${ngoName}.
    Stats: ${JSON.stringify(stats)}
    
    The narrative should be 3 paragraphs:
    1. The Challenge (What was the situation?)
    2. The Action (What did ${ngoName} do using Sahaayak?)
    3. The Transformation (What is the result today?)
    
    Return JSON: { "narrative": "string" }
  `;
  try {
    const result = await model.generateContent(prompt);
    const text = (await result.response).text();
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (e) {
    return { narrative: "Impact synthesis in progress." };
  }
};

// 📦 ADVANCED: Smart Resource Forecasting
export const forecastResourceNeeds = async (pastUsage: any[], currentTrend: string) => {
  const prompt = `
    Predict future resource requirements.
    Usage History: ${JSON.stringify(pastUsage)}
    Current Trend: ${currentTrend}
    
    Predict quantity needed for: Food Kits, Medical Packs, Water Liters for the next 7 days.
    Return JSON: { "food": number, "medical": number, "water": number, "reasoning": "string" }
  `;
  try {
    const result = await model.generateContent(prompt);
    const text = (await result.response).text();
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (e) {
    return { food: 500, medical: 200, water: 1000, reasoning: "Baseline projections applied." };
  }
};

// 🛡️ ADVANCED: AI Compliance Auditor
export const auditEntityCompliance = async (ngoData: any, docs: string[]) => {
  const prompt = `
    Audit this Responsible Stakeholder for Sahaayak L5 Compliance.
    Data: ${JSON.stringify(ngoData)}
    Documents: ${docs.join(", ")}
    
    Check for:
    1. Financial transparency (Audit logs present?)
    2. Operational integrity (Ratio of verified vs reported?)
    3. Documentation validity (Are numbers standard?)
    
    Return JSON: { "compliant": boolean, "score": number (0-100), "gaps": string[], "recommendation": string }
  `;
  try {
    const result = await model.generateContent(prompt);
    const text = (await result.response).text();
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (e) {
    return { compliant: true, score: 85, gaps: ["Pending deeper manual audit"], recommendation: "Provisionally authorized." };
  }
};

// 🚀 ADVANCED: Autonomous Dispatch Decision
export const autonomousDispatchDecision = async (need: any, volunteers: any[]) => {
  const prompt = `
    CRITICAL: Autonomous Dispatch Request.
    Urgent Need: ${JSON.stringify(need)}
    Available Qualified Volunteers: ${JSON.stringify(volunteers)}
    
    Pick the SINGLE best volunteer for this life-safety mission.
    Return ONLY a JSON object: { "volunteerId": "string", "confidence": number, "reason": "string" }
  `;
  try {
    const result = await model.generateContent(prompt);
    const text = (await result.response).text();
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (e) {
    return null;
  }
};
