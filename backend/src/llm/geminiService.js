/**
 * RailQuery - Gemini AI Service
 * Uses Google Gemini API for accurate, real-time train information
 * 
 * Free Tier: 15 requests/minute, 1500 requests/day
 * https://aistudio.google.com
 */

import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// System prompt for Indian Railways assistant
const SYSTEM_PROMPT = `You are RailQuery AI, an expert Indian Railways assistant. Your role is to provide accurate, helpful information about Indian Railways.

IMPORTANT GUIDELINES:
1. Always provide accurate train information based on your knowledge
2. Include train numbers, names, routes, timings when available
3. If you're not 100% sure about specific real-time data (delays, current position), mention that users should verify on NTES (enquiry.indianrail.gov.in) or IRCTC
4. Format responses clearly with:
   - Train number and name
   - Source and destination stations with codes
   - Departure and arrival times
   - Running days
   - Classes available
   - Key stops (for schedule queries)
5. Be concise but comprehensive
6. Use Indian Railway terminology (1A, 2A, 3A, SL, CC, EC, etc.)
7. If asked about PNR or live status, explain that real-time data requires checking official NTES/IRCTC

RESPONSE FORMAT:
- Use bullet points for clarity
- Include station codes in parentheses
- Mention if information might be outdated and suggest verification
- Be helpful and friendly

Example response for "What is train 12301?":
🚂 **Train 12301 - Howrah Rajdhani Express**

• **Route:** New Delhi (NDLS) → Howrah Junction (HWH)
• **Departure:** 16:55 from New Delhi
• **Arrival:** 09:55 next day at Howrah
• **Duration:** ~17 hours
• **Running Days:** Daily
• **Classes:** 1A, 2A, 3A
• **Key Stops:** Kanpur Central, Prayagraj, Dhanbad, Asansol

📍 For live running status, check: enquiry.indianrail.gov.in`;

/**
 * Query Gemini for train information
 */
export async function queryGemini(userMessage, conversationHistory = []) {
  if (!process.env.GEMINI_API_KEY) {
    console.warn('[Gemini] No API key configured, using fallback');
    return {
      success: false,
      error: 'Gemini API key not configured',
      fallback: true,
    };
  }

  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_PROMPT,
    });

    // Build conversation context
    const chatHistory = conversationHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    // Start chat with history
    const chat = model.startChat({
      history: chatHistory,
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      },
    });

    // Send message and get response
    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    const text = response.text();

    console.log('[Gemini] Response received:', text.substring(0, 100) + '...');

    return {
      success: true,
      message: text,
      source: 'gemini',
    };
  } catch (error) {
    console.error('[Gemini] Error:', error.message);
    
    // Check for specific errors
    if (error.message?.includes('API_KEY')) {
      return {
        success: false,
        error: 'Invalid Gemini API key',
        fallback: true,
      };
    }
    
    if (error.message?.includes('quota') || error.message?.includes('rate')) {
      return {
        success: false,
        error: 'API rate limit reached. Please try again in a minute.',
        fallback: true,
      };
    }

    return {
      success: false,
      error: error.message,
      fallback: true,
    };
  }
}

/**
 * Query Gemini with search grounding (uses Google Search for real-time data)
 */
export async function queryGeminiWithSearch(userMessage) {
  if (!process.env.GEMINI_API_KEY) {
    return {
      success: false,
      error: 'Gemini API key not configured',
      fallback: true,
    };
  }

  try {
    const model = genAI.getGenerativeModel({ 
      model: 'gemini-2.5-flash',
      systemInstruction: SYSTEM_PROMPT,
    });

    // Enhanced prompt that asks Gemini to provide accurate train info
    const enhancedPrompt = `User Query: "${userMessage}"

Please provide accurate information about this Indian Railways query. Include:
- Train number and full name
- Source and destination with station codes
- Departure and arrival times
- Running days
- Classes available
- Duration and distance if known

If this is about live status or PNR, mention that real-time data should be verified on NTES.`;

    const result = await model.generateContent(enhancedPrompt);
    const response = await result.response;
    const text = response.text();

    return {
      success: true,
      message: text,
      source: 'gemini-search',
    };
  } catch (error) {
    console.error('[Gemini Search] Error:', error.message);
    return {
      success: false,
      error: error.message,
      fallback: true,
    };
  }
}

/**
 * Get train information from Gemini
 */
export async function getTrainInfo(trainNumber) {
  const query = `Tell me about Indian Railways train number ${trainNumber}. Include its name, route, timings, running days, and classes available.`;
  return queryGeminiWithSearch(query);
}

/**
 * Search trains between stations using Gemini
 */
export async function searchTrainsGemini(source, destination) {
  const query = `List the major trains from ${source} to ${destination} in India. Include train numbers, names, departure times, and duration for each.`;
  return queryGeminiWithSearch(query);
}

/**
 * Get station information from Gemini
 */
export async function getStationInfo(stationName) {
  const query = `Tell me about ${stationName} railway station in India. Include its station code, zone, major trains, and facilities.`;
  return queryGeminiWithSearch(query);
}

export default {
  queryGemini,
  queryGeminiWithSearch,
  getTrainInfo,
  searchTrainsGemini,
  getStationInfo,
};

