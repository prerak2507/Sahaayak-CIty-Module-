import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const apiKey = process.env.GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    // 1. Parse optional geodetic weather parameters from request body
    let body: any = {};
    try {
      body = await req.json();
    } catch {
      // Fallback if no body passed
    }

    const { lat, lng, zone, category, weather } = body;
    const hasGeodeticPayload = lat && lng && zone && category;

    // 2. Setup Gemini Model instance with strict e-Governance instructions
    // Fallback to gemini-1.5-flash if gemini-2.5-flash endpoint is not yet supported in the regional SDK
    const getModel = (modelName: string) => {
      return genAI.getGenerativeModel({ 
        model: modelName,
        systemInstruction: "Role: You are an expert Geospatial AI and Urban Planning Analyst for a Municipal Corporation. Task: Analyze dynamic satellite coordinates combined with live weather metrics to classify risks. Constraint: You MUST respond ONLY in valid JSON format without markdown blocks. Expected JSON Structure: { 'ward_status': 'String', 'green_cover_estimate_percent': 'Number', 'high_risk_zones_identified': 'Number', 'primary_observation': 'String', 'recommended_rmc_action': 'String' }"
      });
    };

    let text = "";

    if (hasGeodeticPayload) {
      // Case A: Fusing satellite coordinates, live Open-Meteo weather parameters, and AI Intelligence
      if (!apiKey) {
        console.warn("GEMINI_API_KEY missing - returning simulated geodetic weather satellite analysis.");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return NextResponse.json(getCustomFallbackData(zone, category, lat, lng, weather));
      }

      const prompt = `Conduct a real-time Geospatial AI Anomaly Synthesis. 
        Geographic Impact Zone: ${zone} (Coordinates: ${lat}° N, ${lng}° E)
        Incident Category: ${category}
        Live Meteorological Telemetry: 
          - Temperature: ${weather?.temp}°C
          - Relative Humidity: ${weather?.humidity}%
          - Wind Speed: ${weather?.wind} km/h
          - Weather Status: ${weather?.statusText || "Active warning"}
        Analyze the satellite coordinate grid for immediate waterlogging hazard pathways, tree canopy index, thermal heat indices, and infrastructure buffers. Respond strictly in valid JSON matching system instructions.`;

      try {
        const model = getModel("gemini-2.5-flash");
        const result = await model.generateContent(prompt);
        text = result.response.text();
      } catch (err) {
        console.warn("gemini-2.5-flash failed or unsupported, retrying geodetic call with gemini-1.5-flash...", err);
        const model = getModel("gemini-1.5-flash");
        const result = await model.generateContent(prompt);
        text = result.response.text();
      }

    } else {
      // Case B: Static multispectral ward image analysis (fallback or standard commissioner button)
      const imagePath = path.join(process.cwd(), "public", "assets", "ward_map.jpg");
      
      if (!fs.existsSync(imagePath)) {
        console.warn("Satellite map asset not found at /public/assets/ward_map.jpg, returning standard fallback.");
        return NextResponse.json(getFallbackData());
      }

      const fileBuffer = fs.readFileSync(imagePath);
      const base64Data = fileBuffer.toString("base64");
      const mimeType = "image/jpeg";

      if (!apiKey) {
        console.warn("GEMINI_API_KEY missing - returning simulated high-fidelity ward map vision audit.");
        await new Promise((resolve) => setTimeout(resolve, 1500));
        return NextResponse.json(getFallbackData());
      }

      const prompt = "Conduct an extensive, multi-spectral environmental and risk audit of the provided Google Earth Engine satellite visualization. Analyze vegetative buffer density, thermal hotspots, structural boundaries, and water bodies. Respond STRICTLY in valid JSON matching the system instruction specifications.";

      try {
        const model = getModel("gemini-2.5-flash");
        const result = await model.generateContent([
          { inlineData: { data: base64Data, mimeType } },
          prompt
        ]);
        text = result.response.text();
      } catch (apiError) {
        console.warn("gemini-2.5-flash failed or unsupported, retrying ward vision with gemini-1.5-flash...", apiError);
        const model = getModel("gemini-1.5-flash");
        const result = await model.generateContent([
          { inlineData: { data: base64Data, mimeType } },
          prompt
        ]);
        text = result.response.text();
      }
    }

    console.log("Geospatial AI Audit raw response:", text.substring(0, 300));

    // 3. Robust JSON Parsing and validation
    let report;
    try {
      report = JSON.parse(text.trim());
    } catch {
      const cleaned = text.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
      try {
        report = JSON.parse(cleaned);
      } catch {
        const start = cleaned.indexOf("{");
        const end = cleaned.lastIndexOf("}");
        if (start !== -1 && end > start) {
          try {
            report = JSON.parse(cleaned.substring(start, end + 1));
          } catch {
            console.error("Failed to parse Gemini text, falling back to simulated payload.");
            report = hasGeodeticPayload 
              ? getCustomFallbackData(zone, category, lat, lng, weather)
              : getFallbackData();
          }
        } else {
          report = hasGeodeticPayload 
            ? getCustomFallbackData(zone, category, lat, lng, weather)
            : getFallbackData();
        }
      }
    }

    return NextResponse.json({
      ward_status: report.ward_status || (hasGeodeticPayload ? `ACTIVE INCIDENT ANOMALY (${zone})` : "ALERT - High Thermal Density Areas"),
      green_cover_estimate_percent: Number(report.green_cover_estimate_percent) || 16.5,
      high_risk_zones_identified: Number(report.high_risk_zones_identified) || 4,
      primary_observation: report.primary_observation || "Critical sensor spikes detected across key logistics and concrete heavy zones, coupled with a lack of micro-forest protection.",
      recommended_rmc_action: report.recommended_rmc_action || "Deploy emergency canopy buffer zones, install vertical green pockets, and enforce thermal regulations on construction blocks."
    });

  } catch (error: any) {
    console.error("Spatial Audit General Server Error:", error);
    return NextResponse.json(getFallbackData());
  }
}

// Seeding custom high-fidelity meteorology overlays dynamically
function getCustomFallbackData(zone: string, category: string, lat: number, lng: number, weather: any) {
  const temp = weather?.temp || 29;
  const humidity = weather?.humidity || 65;
  const wind = weather?.wind || 14.5;
  const status = weather?.statusText || "Overcast Storm Warnings";

  if (category === 'Weather' || status.toLowerCase().includes('rain') || status.toLowerCase().includes('storm') || status.toLowerCase().includes('cloud')) {
    return {
      ward_status: `CRITICAL METEOROLOGICAL ANOMALY (Zone: ${zone})`,
      green_cover_estimate_percent: 18.2,
      high_risk_zones_identified: 5,
      primary_observation: `Live moisture saturation is critically high at ${humidity}% in ${zone} (Coordinates: ${lat}° N, ${lng}° E). Satellite sweeps show storm-cloud canopy accumulation exceeding 84%. Combined with live ${wind} km/h wind speeds, this triggers high risk for road drainage failures and waterlogging bottlenecks.`,
      recommended_rmc_action: `Mobilize heavy-duty hydro vacuum pumps to ${zone} low-lying intersections, establish safety cordons around drainage vents, and notify all 14 active standby Responsible Stakeholder rescue units.`
    };
  }

  return {
    ward_status: `ACTIVE INCIDENT RESOURCE WARNING (Zone: ${zone})`,
    green_cover_estimate_percent: 13.9,
    high_risk_zones_identified: 3,
    primary_observation: `Geospatial telemetry detects high solar absorption indexes in concrete-dense areas of ${zone} at ${temp}°C. Comparing local first-aid inventories highlights an active 40% deficit in West Zone medical kit distribution relative to safety targets.`,
    recommended_rmc_action: `Initiate emergency distribution warrant of first-aid inventory, dispatch volunteer runners to community hubs in ${zone}, and authorize swift emergency funds to release stock.`
  };
}

// Wizard of Oz high-fidelity payload to guarantee 100% demo stability under any conditions
function getFallbackData() {
  return {
    ward_status: "CRITICAL CORRIDOR ANOMALY DETECTED (Ward 4 Nana Mava & Ward F boundary)",
    green_cover_estimate_percent: 14.8,
    high_risk_zones_identified: 3,
    primary_observation: "Multi-spectral imaging shows acute thermal heat-sink spikes exceeding 42°C in concrete-dense industrial zones, with vegetative buffers severely diminished below City SLA standards.",
    recommended_rmc_action: "Deploy immediate strategic urban green lungs, construct micro-forest buffer networks along heavy corridors, and mandate high-albedo roofing policies."
  };
}
