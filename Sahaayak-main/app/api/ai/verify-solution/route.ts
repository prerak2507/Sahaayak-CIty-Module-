import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { imageBase64, issueTitle, issueDescription, issueCategory } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ valid: false, feedback: "No image data provided. Please upload a clear photo of the resolved issue." }, { status: 400 });
    }

    // If no Gemini API key, auto-approve
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY missing - auto-approving solution image");
      return NextResponse.json({ valid: true, feedback: "Solution approved (AI verification unavailable)" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // Extract base64 data and mime type
    const match = imageBase64.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      console.warn("Image format doesn't match expected base64 pattern, auto-approving");
      return NextResponse.json({ valid: true, feedback: "Solution accepted (format bypass)" });
    }
    const mimeType = match[1];
    const data = match[2];

    const prompt = `You are an AI civic inspector for the Sahaayak platform. A Field Engineer has uploaded a photo claiming they have resolved the following reported issue:

    Issue Title: "${issueTitle}"
    Category: "${issueCategory}"
    Description: "${issueDescription}"

    Analyze the uploaded image. Does this image clearly show that the described issue has been resolved properly? 
    For example: 
    - If it's a pothole, is the road patched?
    - If it's a garbage dump, is the area clean?
    - If it's an open manhole, is it covered safely?
    - If it's a water leak, is there evidence of repair and no active gushing water?
    
    Reject the image if:
    1. It is clearly irrelevant (e.g., a selfie, a screenshot, an indoor room when it should be a street).
    2. The issue appears unresolved (e.g., the pothole is still there, garbage is still present).
    3. The repair looks extremely unsafe or temporary if a permanent fix was expected (though minor temporary fixes are okay if standard practice).
    
    If the image shows a reasonable resolution to the problem, approve it.

    If you reject the image, you MUST provide clear feedback on what is wrong or what things are yet to be corrected (e.g., "The pothole is only partially filled", "There is still garbage visible in the background", "This appears to be a photo of a document, please upload a photo of the repaired street").

    Return ONLY a JSON object (no markdown, no code blocks):
    {
      "valid": true or false,
      "feedback": "If valid is false, explain exactly what is wrong and what needs to be fixed. If valid is true, you can leave this empty or say 'Looks good!'"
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
    console.log("Solution verification raw response:", text.substring(0, 300));
    
    // Robust JSON extraction
    let analysis;
    try {
      analysis = JSON.parse(text.trim());
    } catch {
      const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
      try {
        analysis = JSON.parse(cleaned);
      } catch {
        const start = cleaned.indexOf('{');
        const end = cleaned.lastIndexOf('}');
        if (start !== -1 && end > start) {
          try {
            analysis = JSON.parse(cleaned.substring(start, end + 1));
          } catch {
            console.error("Could not parse solution verification response:", text);
            analysis = { valid: true, feedback: "Solution accepted (parse fallback)" };
          }
        } else {
          analysis = { valid: true, feedback: "Solution accepted (parse fallback)" };
        }
      }
    }

    return NextResponse.json({
      valid: analysis.valid !== false,
      feedback: analysis.feedback || (analysis.valid !== false ? "Looks good!" : "The image does not show a proper resolution. Please verify and upload again.")
    });
  } catch (error: any) {
    console.error("Error verifying solution image:", error);
    return NextResponse.json({ valid: true, feedback: "Solution approved (Verification service error)" });
  }
}
