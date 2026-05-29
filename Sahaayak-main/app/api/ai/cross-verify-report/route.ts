import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { imageBase64, userDescription } = await req.json();

    if (!imageBase64 || !userDescription) {
      return NextResponse.json({ valid: false, reason: "Missing image or description" });
    }

    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY missing - auto-approving cross-verification");
      return NextResponse.json({ valid: true });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const match = imageBase64.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return NextResponse.json({ valid: true });
    }
    const mimeType = match[1];
    const data = match[2];

    const prompt = `You are a strict municipal AI inspector. You are given an image and a user-provided description of a civic/social issue.
    Your job is to verify that the user's description accurately reflects what is in the image.
    The issue could be municipal (potholes, garbage, broken streetlights) or Responsible Stakeholder-related (injured animals, homeless in need of shelter, illegal tree cutting).
    
    User Description: "${userDescription}"

    Rules:
    1. If the description matches the visual context of the image, approve it (valid: true).
    2. If the user describes something completely unrelated (e.g. image is a tree, but description says "broken water pipe"), reject it (valid: false).
    3. Reject selfies, purely private indoor issues (e.g. "my sink is broken"), screenshots, or memes.
    4. If the language is not English (e.g. Hindi, Marathi), translate it internally to understand, but do NOT return the translation. Just verify if the meaning matches the image.
    
    Return ONLY a JSON object (no markdown, no code blocks):
    {
      "valid": true or false,
      "reason": "reason for rejection if valid is false, empty string if valid"
    }`;

    const result = await model.generateContent([
      prompt,
      { inlineData: { data, mimeType } },
    ]);

    const text = result.response.text();
    let analysis;
    try {
      const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}');
      if (start !== -1 && end > start) {
        analysis = JSON.parse(cleaned.substring(start, end + 1));
      } else {
        analysis = JSON.parse(cleaned);
      }
    } catch {
      console.error("Parse error in cross-verification");
      analysis = { valid: true, reason: "" };
    }

    return NextResponse.json({
      valid: analysis.valid !== false,
      reason: analysis.reason || ""
    });
  } catch (error) {
    console.error("Cross verification error:", error);
    return NextResponse.json({ valid: true, reason: "" });
  }
}
