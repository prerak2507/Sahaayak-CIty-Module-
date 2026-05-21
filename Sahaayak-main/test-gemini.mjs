import { GoogleGenerativeAI } from "@google/generative-ai";

async function test() {
  const genAI = new GoogleGenerativeAI("AIzaSyDnvwKJO1zJU73xnVmkzdcvmO4oK8ee_NY");
  
  try {
    console.log("Testing gemini-2.5-flash...");
    const model25 = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result25 = await model25.generateContent("Say hello");
    console.log("2.5 Result:", result25.response.text());
  } catch (e) {
    console.error("gemini-2.5-flash failed:", e.message);
  }

  try {
    console.log("\nTesting gemini-1.5-flash...");
    const model15 = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result15 = await model15.generateContent("Say hello");
    console.log("1.5 Result:", result15.response.text());
  } catch (e) {
    console.error("gemini-1.5-flash failed:", e.message);
  }
}

test();
