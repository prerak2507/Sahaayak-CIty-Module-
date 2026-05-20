const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load env
const envContent = fs.readFileSync('.env.local', 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const parts = line.split('=');
  if (parts.length >= 2) {
    const key = parts[0].trim();
    let val = parts.slice(1).join('=').trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.substring(1, val.length - 1);
    env[key] = val;
  }
});

const apiKey = env.GEMINI_API_KEY;
console.log('API Key (first 20 chars):', apiKey ? apiKey.substring(0, 20) + '...' : 'MISSING');
console.log('API Key length:', apiKey ? apiKey.length : 0);

const genAI = new GoogleGenerativeAI(apiKey);

async function testTextOnly() {
  console.log('\n--- Test 1: Simple text request ---');
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });
    const result = await model.generateContent('Classify this civic issue: "Water is leaking from a basin tap". Return JSON: {"category": "string", "description": "string", "confidence": number}');
    const text = result.response.text();
    console.log('SUCCESS! Response:', text);
    return true;
  } catch (err) {
    console.log('FAILED!');
    console.log('Error name:', err.constructor.name);
    console.log('Error message:', err.message);
    if (err.status) console.log('HTTP Status:', err.status);
    if (err.statusText) console.log('Status Text:', err.statusText);
    if (err.errorDetails) console.log('Error Details:', JSON.stringify(err.errorDetails, null, 2));
    return false;
  }
}

async function testWithDummyImage() {
  console.log('\n--- Test 2: Image analysis request (1x1 white pixel PNG) ---');
  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      generationConfig: { responseMimeType: 'application/json' }
    });
    
    // Minimal 1x1 white PNG
    const dummyPng = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';
    
    const result = await model.generateContent([
      { text: 'What do you see in this image? Return JSON: {"description": "string", "type": "string"}' },
      { inlineData: { data: dummyPng, mimeType: 'image/png' } }
    ]);
    const text = result.response.text();
    console.log('SUCCESS! Response:', text);
    return true;
  } catch (err) {
    console.log('FAILED!');
    console.log('Error name:', err.constructor.name);
    console.log('Error message:', err.message);
    if (err.status) console.log('HTTP Status:', err.status);
    if (err.statusText) console.log('Status Text:', err.statusText);
    if (err.errorDetails) console.log('Error Details:', JSON.stringify(err.errorDetails, null, 2));
    return false;
  }
}

async function main() {
  const t1 = await testTextOnly();
  const t2 = await testWithDummyImage();
  console.log('\n=== RESULTS ===');
  console.log('Text-only:', t1 ? 'PASS' : 'FAIL');
  console.log('Image analysis:', t2 ? 'PASS' : 'FAIL');
}

main();
