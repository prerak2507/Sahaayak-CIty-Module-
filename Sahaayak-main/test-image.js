const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');

async function test() {
  const genAI = new GoogleGenerativeAI("AIzaSyDnvwKJO1zJU73xnVmkzdcvmO4oK8ee_NY");
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  try {
    // Create a 1x1 pixel base64 png
    const base64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
    
    const prompt = `Analyze this image for a civic incident reporting platform (Sahaayak). 
    Determine if this is a REAL, AUTHENTIC photograph of a civic issue, emergency, or social need (e.g., potholes, accidents, elderly people needing help, medical issues, fire, flood, etc.).
    Reject images that are:
    1. Screenshots of other apps/websites or random text/chat screens (e.g., messages saying "hi", "i love you", etc.).
    2. Artificial/Generated art or cartoons.
    3. Obviously fake or irrelevant (e.g., a selfie in a room with no context).
    4. Explicit, inappropriate, intimate, romantic, or sexual content in any form.
    5. Containing foul language, abuse, or profanity in the visual text.

    Be strict on rejecting intimacy, explicit content, and spam. If it could reasonably be related to a civic need (pothole, flood, fire, stray animals, garbage), approve it.

    Return ONLY a JSON object (no markdown, no code blocks):
    {
      "valid": true or false,
      "description": "short description of what is seen",
      "confidence": number between 0 and 1,
      "reason": "reason for rejection if valid is false, empty string if valid",
      "category": "one of the following exact string values: 'roads_potholes', 'garbage_sanitation', 'drainage_sewerage', 'water_supply', 'electricity_streetlights', 'encroachment', 'fire_safety', 'disaster_relief', 'medical', 'food', 'shelter', 'water_sanitation', 'elderly_care', 'mental_health', 'child_welfare', 'livelihood', 'other'"
    }`;

    console.log("Calling model with image...");
    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64,
          mimeType: "image/png",
        },
      },
    ]);
    console.log(result.response.text());
  } catch (error) {
    console.error("Error calling gemini-2.5-flash:");
    console.error(error);
  }
}
test();
