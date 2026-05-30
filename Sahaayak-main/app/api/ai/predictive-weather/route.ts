import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { city, temperature, precipitation_probability, wind_speed, current_condition } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY missing - using mocked predictive weather response");
      return NextResponse.json({
        riskLevel: precipitation_probability > 50 ? "High" : "Low",
        analysis: "Simulated AI Analysis due to missing API key.",
        recommendations: ["Check local drains", "Ensure pumps are operational"]
      });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `You are a highly advanced Civic Infrastructure AI analyzing live weather telemetry for the city of ${city}.
    
    Current Weather Data:
    - Temperature: ${temperature}°C
    - Precipitation Probability: ${precipitation_probability}%
    - Wind Speed: ${wind_speed} km/h
    - Condition: ${current_condition}

    Analyze the weather data and predict the imminent risk of drainage blockages, sewer overflows, or infrastructure damage in this city within the next 12 hours. 
    Focus heavily on disaster relief readiness.
    
    If precipitation is high (>50%), warn about specific low-elevation clogging, open manhole dangers, and recommend proactive vacuum truck deployment.
    If precipitation is low, analyze standard operational risks (e.g., solid waste accumulation drying up and blocking grates).

    Return ONLY a JSON object (no markdown, no code blocks):
    {
      "riskLevel": "Low" | "Medium" | "High" | "Critical",
      "analysis": "A crisp, authoritative 2-3 sentence paragraph explaining the predictive analysis.",
      "recommendations": ["A specific proactive measure", "Another proactive measure"]
    }`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    let analysis;
    try {
      const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start !== -1 && end > start) {
        analysis = JSON.parse(cleaned.substring(start, end + 1));
      } else {
        throw new Error("No JSON found");
      }
    } catch {
      console.error("Could not parse predictive weather response:", text);
      analysis = { 
        riskLevel: "Medium", 
        analysis: "AI telemetry encountered parsing instability. Standard readiness protocols advised.", 
        recommendations: ["Maintain standard patrol"] 
      };
    }

    return NextResponse.json(analysis);
  } catch (error: any) {
    console.error("Error generating predictive weather analysis:", error);
    return NextResponse.json({ 
      riskLevel: "Medium", 
      analysis: "Unable to establish secure uplink with Civic Intelligence Core.", 
      recommendations: ["Manual infrastructure inspection required"] 
    });
  }
}
