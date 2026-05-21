import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { imageBase64, editedDescription } = await req.json();

    if (!imageBase64 || !editedDescription) {
      return NextResponse.json({ valid: false, reason: "Missing image or description data" }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ valid: true, reason: "Auto-approved (API Key missing)" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const match = imageBase64.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return NextResponse.json({ valid: true, reason: "Image format bypass" });
    }
    const mimeType = match[1];
    const data = match[2];

    const prompt = `You are a strict anti-fraud AI for a civic reporting system.
    A user has uploaded the attached image and provided the following description:
    "${editedDescription}"

    Your task:
    1. Check if the provided description accurately matches what is visible in the image.
    2. If the user is claiming something that is clearly NOT in the image (e.g., claiming a massive fire when the image is just a puddle, or claiming a pothole when the image is a selfie), reject it.
    3. If the description is a reasonable interpretation of the image, approve it.

    Return ONLY a JSON object (no markdown):
    {
      "valid": true or false,
      "reason": "If invalid, explain why the description doesn't match the image. If valid, leave empty."
    }`;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data,
          mimeType,
        },
      },
    ]);

    const text = result.response.text();
    let analysis;
    
    try {
      const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
      analysis = JSON.parse(cleaned);
    } catch {
      // Fallback if parsing fails
      analysis = { valid: true, reason: "Parsing failed, auto-approved" };
    }

    return NextResponse.json({
      valid: analysis.valid !== false,
      reason: analysis.reason || ""
    });

  } catch (error: any) {
    console.error("Re-verify error:", error);
    return NextResponse.json({ valid: true, reason: "Error during verification, auto-approved" });
  }
}
