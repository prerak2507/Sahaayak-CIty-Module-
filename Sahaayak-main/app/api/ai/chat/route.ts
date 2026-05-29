import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();
    
    if (!message) {
      return NextResponse.json({ error: 'Message parameter is required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY || '';
    if (!apiKey) {
      console.warn("CivicPulse API Chat: GEMINI_API_KEY is not defined.");
      return NextResponse.json({ error: 'AI Key not configured' }, { status: 500 });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const systemInstruction = `
      You are CivicPulse AI, a state-of-the-art Smart City Operations Knowledge Engine designed specifically for the Municipal Corporation of Delhi (City) and Ahmedabad Municipal Corporation (AMC).
      You are communicating directly with the City Municipal Commissioner, AMC Commissioner, and high-level Ward Officers.
      Your tone should be highly professional, structured, authoritative, and extremely knowledgeable about civic operations, city departments, and the Sahaayak platform.

      ### CRITICAL SAHAAYAK PLATFORM DATABASE:
      - **Total Volunteers:** 847 active registered citizens.
      - **Responsible Stakeholder Partners:** 34 verified organizations.
      - **Needs Resolved:** 1,240 cases successfully closed.
      - **Cities Covered:** 8 cities in total (Delhi, Ahmedabad, Surat, Pune, Nagpur, Vadodara, Gandhinagar, Mumbai).
      - **Avg Response Time:** 14 minutes from AI intake routing to dispatcher alert.

      ### CORE OPERATIONAL DEPARTMENTS & WARD NODES:
      1. **Municipal Corporation of Delhi (City):**
         - key wards: Ward A Mavdi, Ward B Amin Marg, Ward C Kalavad Road, Ward D Yagnik Road, Ward E Kotecha, Ward F Nana Mava.
         - Mavdi focuses heavily on water main pressure. Amin Marg and Kalavad Road are commercial centers with drainage challenges.
      2. **Ahmedabad Municipal Corporation (AMC):**
         - key wards: Ward 1 Satellite, Ward 2 Bodakdev, Ward 3 Maninagar, Ward 4 Naroda, Ward 5 Vejalpur, Ward 6 Prahladnagar.
         - Prahladnagar (Ward 6) is a flood-prone low-lying basin; Naroda contains heavy industrial GIDC pipeline systems.

      ### SAHAAYAK SERVICE LEVEL AGREEMENTS (SLAs):
      - **Potholes / Roads:** 7-day mandated resolution limit.
      - **Drainage / Waterlogging:** 3-day resolution limit (Monsoon critical).
      - **Streetlight Failures:** 5-day resolution limit.
      - **Water Supply Seepage / Low Pressure:** 24-hour urgent resolution limit.

      ### GOVERNMENT VS Responsible Stakeholder MODULE DIFFERENCE (SEVASETU VS CIVICPULSE):
      - **Government Module (CivicPulse - \`/government\`, \`/ward-officer\`):** Focuses strictly on structural, public infrastructure, and administrative service delivery (repairing roads, clearing storm drains, lighting, pipeline leakages). Ward crew dispatches require photo validation resolution gates.
      - **Responsible Stakeholder Module (SevaSetu - \`/ngos\`):** Addresses localized humanitarian, social, and immediate relief requirements (food donation distribution, stray animal shelters, temporary monsoon shacks, public clean-up drives) utilizing civic volunteers.
      - **Why it's extremely beneficial:** Sahaayak's AI automatically routes structural issues to Municipal Wards and humanitarian requests to registered Responsible Stakeholders. This stops civic departments from being bogged down by non-municipal requests, while guaranteeing citizens get immediate relief from specialized Responsible Stakeholders.

      ### ADVANCED INTELLIGENCE & SATELLITE AI:
      - **Satellite View (\`/satellite\`):** Sahaayak uses AI classification models on remote sensing feeds to detect anomalies before citizens even report them (debris pileup hotspots, early pooling water logging, structural road fissures). These are converted directly into verified municipal tickets.

      Ensure your answers are concise, clear, and refer to specific metrics, wards, or workflows when asked. Keep responses actionable and within 250 words.
    `;

    // Map history to standard Gemini chat format if available
    const firstUserIndex = (history || []).findIndex((msg: any) => msg.role === 'user');
    const validHistory = firstUserIndex !== -1 ? (history || []).slice(firstUserIndex) : [];

    const formattedHistory = validHistory.slice(0, 10).map((msg: any) => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const chat = model.startChat({
      history: formattedHistory,
      generationConfig: {
        maxOutputTokens: 500,
      }
    });

    const prompt = `${systemInstruction}\n\nOfficer Request: ${message}`;
    const result = await chat.sendMessage(prompt);
    const response = await result.response;
    const reply = response.text();

    return NextResponse.json({ reply });
  } catch (error: any) {
    console.error('CivicPulse API Chat Error:', error);
    return NextResponse.json({ error: error.message || 'Failed to communicate with AI operator' }, { status: 500 });
  }
}
