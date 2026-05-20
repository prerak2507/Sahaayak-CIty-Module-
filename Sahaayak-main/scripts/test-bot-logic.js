// Test script to validate:
// 1. Gemini 2.5 Flash API key is now working
// 2. validateDescriptionText function logic
// 3. Keyword fallback categorization
// 4. Image analysis prompt

const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load env
const env = {};
if (fs.existsSync('.env.local')) {
  const envFileContent = fs.readFileSync('.env.local', 'utf8');
  envFileContent.split('\n').forEach(line => {
    const parts = line.split('=');
    if (parts.length >= 2) {
      const key = parts[0].trim();
      let val = parts.slice(1).join('=').trim();
      if (val.startsWith('"') && val.endsWith('"')) val = val.substring(1, val.length - 1);
      env[key] = val;
    }
  });
}

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

// ==========================================
// Test 1: validateDescriptionText
// ==========================================
function validateDescriptionText(text) {
  const trimmed = (text || "").trim();
  if (!trimmed) return { valid: false, reason: "Description cannot be empty." };

  const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}\u{200d}\u{2600}-\u{27BF}]/u;
  if (emojiRegex.test(trimmed)) {
    return { valid: false, reason: "Emojis and symbols are not allowed." };
  }
  if (trimmed.length < 8) return { valid: false, reason: "Too short." };

  const cleanWords = trimmed.toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
    .split(/\s+/)
    .filter(w => w.length > 0);

  if (cleanWords.length < 3) return { valid: false, reason: "Less than 3 words." };

  const JUNK_WORDS = new Set([
    'sachi', 'mei', 'issue', 'hei', 'ye', 'hai', 'sach', 'me',
    'really', 'its', 'an', 'is', 'a', 'the', 'yes', 'no', 'ok', 'okay', 'true', 'false',
    'hello', 'hi', 'hey', 'test', 'testing', 'please', 'plz', 'help', 'solve', 'fix', 'work',
    'this', 'that', 'it', 'there', 'here', 'problem', 'complaint', 'bot', 'assistant', 'working',
    'properly', 'proper', 'friend', 'wrote', 'write', 'say', 'saying', 'done', 'perfect',
    'good', 'bad', 'awesome', 'great', 'cool', 'fine', 'no problem', 'thanks', 'thank', 'you',
    'my', 'mine', 'our', 'us', 'we', 'i', 'me', 'he', 'she', 'they', 'them', 'him', 'her',
    'am', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did',
    'but', 'and', 'or', 'so', 'as', 'to', 'for', 'with', 'in', 'on', 'at', 'by', 'of', 'about'
  ]);

  const allJunk = cleanWords.every(word => JUNK_WORDS.has(word));
  if (allJunk) return { valid: false, reason: "All words are conversational junk." };

  const lowerTrimmed = trimmed.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim();
  const junkPhrases = [
    'sachi mei issue hei ye', 'sachi me issue hai ye', 'sach me issue hai', 'sachi mei issue',
    'really issue', 'this is an issue', 'its working properly', 'testing this bot'
  ];
  if (junkPhrases.includes(lowerTrimmed)) return { valid: false, reason: "Exact junk phrase matched." };

  return { valid: true };
}

console.log("\n========================================");
console.log("  TEST 1: validateDescriptionText()");
console.log("========================================");

const testCases = [
  { input: "Sachi mei issue hei ye",          expect: false, label: "Hinglish junk phrase" },
  { input: "💧💦 leaking pipe",                 expect: false, label: "Emojis in description" },
  { input: "water",                            expect: false, label: "Single word" },
  { input: "please help",                      expect: false, label: "Generic greeting" },
  { input: "Water is constantly leaking from the basin tap.", expect: true,  label: "Valid civic description" },
  { input: "Tap is constantly leaking",        expect: true,  label: "Short but valid" },
  { input: "garbage pile blocking road",       expect: true,  label: "Valid garbage description" },
  { input: "test",                             expect: false, label: "Literal 'test'" },
  { input: "hello please fix issue",           expect: false, label: "Junk words only" },
  { input: "streetlight not working near park", expect: true, label: "Valid electricity description" },
];

let passed = 0;
let failed = 0;
testCases.forEach(({ input, expect: expectedValid, label }) => {
  const result = validateDescriptionText(input);
  const ok = result.valid === expectedValid;
  const status = ok ? "✅ PASS" : "❌ FAIL";
  if (ok) passed++; else failed++;
  console.log(`${status} [${label}]`);
  if (!ok) console.log(`       Input: "${input}" | Expected: ${expectedValid} | Got: ${result.valid} | Reason: ${result.reason}`);
});
console.log(`\nResults: ${passed}/${testCases.length} passed\n`);

// ==========================================
// Test 2: Keyword Fallback
// ==========================================
console.log("========================================");
console.log("  TEST 2: Keyword Fallback Categorization");
console.log("========================================");

function classifyFallback(captionText) {
  const captionLower = captionText.toLowerCase();
  const containsAny = (str, keywords) => keywords.some(k => str.includes(k));
  if (containsAny(captionLower, ['water', 'leak', 'pipe', 'basin', 'tap', 'faucet', 'plumb', 'flush', 'spill', 'dripping', 'flow'])) return 'water_supply';
  if (containsAny(captionLower, ['garbage', 'trash', 'waste', 'dump', 'sanitation', 'litter', 'dustbin', 'refuse', 'rubbish', 'filth'])) return 'garbage_sanitation';
  if (containsAny(captionLower, ['drain', 'sewer', 'manhole', 'gutter', 'drainage', 'sewage', 'overflow', 'blockage'])) return 'drainage_sewerage';
  if (containsAny(captionLower, ['light', 'wire', 'electricity', 'power', 'streetlight', 'cable', 'pole', 'current', 'outage'])) return 'electricity_streetlights';
  if (containsAny(captionLower, ['encroach', 'illegal', 'block', 'occupy', 'sidewalk', 'pathway', 'obstruction', 'shop'])) return 'encroachment';
  if (containsAny(captionLower, ['fire', 'smoke', 'blaze', 'hazard', 'gas', 'cylinder', 'explosion'])) return 'fire_safety';
  if (containsAny(captionLower, ['pothole', 'road', 'crack', 'pavement', 'street', 'asphalt', 'tar', 'path'])) return 'roads_potholes';
  return 'roads_potholes'; // default
}

const captionTests = [
  { caption: "Tap is constantly leaking #issue",         expect: 'water_supply',            label: "Basin/tap leak" },
  { caption: "Water flowing from basin #issue",          expect: 'water_supply',            label: "Water from basin" },
  { caption: "Garbage pile on the street #issue",        expect: 'garbage_sanitation',      label: "Garbage pile" },
  { caption: "Manhole open on roadside #issue",          expect: 'drainage_sewerage',       label: "Open manhole" },
  { caption: "Street light broken near school #issue",   expect: 'electricity_streetlights', label: "Streetlight broken" },
  { caption: "Illegal shop blocking footpath #issue",    expect: 'encroachment',            label: "Encroachment" },
  { caption: "Pothole on main road #issue",              expect: 'roads_potholes',          label: "Pothole" },
];

let kpassed = 0;
captionTests.forEach(({ caption, expect: expectedCat, label }) => {
  const got = classifyFallback(caption);
  const ok = got === expectedCat;
  if (ok) kpassed++; else {
    console.log(`❌ FAIL [${label}] Expected: ${expectedCat}, Got: ${got}`);
  }
  console.log(`${ok ? '✅ PASS' : '❌ FAIL'} [${label}] → ${got}`);
});
console.log(`\nResults: ${kpassed}/${captionTests.length} passed\n`);

// ==========================================
// Test 3: Gemini API Live Test
// ==========================================
console.log("========================================");
console.log("  TEST 3: Gemini 2.5 Flash API Live Test");
console.log("========================================");

async function testGemini() {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      generationConfig: { responseMimeType: "application/json" }
    });
    const prompt = `You are a civic issue categorizer. Given a description, categorize it. Return ONLY JSON: {"category": "water_supply" | "roads_potholes" | "garbage_sanitation" | "drainage_sewerage" | "electricity_streetlights" | "encroachment" | "fire_safety", "confidence": number}. Description: "Water is leaking from a basin tap constantly."`;
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    console.log("✅ Gemini API is ACTIVE!");
    console.log("   Raw Response:", text);
    try {
      const parsed = JSON.parse(text.trim());
      console.log("   Parsed:", JSON.stringify(parsed, null, 2));
      if (parsed.category === 'water_supply') {
        console.log("✅ Category correctly identified as water_supply!");
      } else {
        console.log(`⚠️  Category returned as '${parsed.category}' (expected water_supply)`);
      }
    } catch(e) {
      console.log("⚠️  JSON parse failed:", e.message, "| Raw:", text);
    }
  } catch (err) {
    console.log("❌ Gemini API Error:", err.message.substring(0, 200));
  }
}

testGemini().then(() => {
  console.log("\n========================================");
  console.log("  ALL TESTS COMPLETE");
  console.log("========================================\n");
});
