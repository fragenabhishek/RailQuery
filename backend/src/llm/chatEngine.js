/**
 * RailQuery Chat Engine
 * Now powered by Google Gemini AI for accurate train information!
 * Falls back to static data if Gemini is unavailable
 */

import { parseIntent, INTENTS } from './intentParser.js';
import { queryGemini, queryGeminiWithSearch } from './geminiService.js';
import {
  searchTrains,
  getTrainTimetable,
  getStationSchedule,
  getStationTrains,
  getLiveStatus,
  analyzeDelay,
  predictDelay,
  getDelayReasons
} from '../tools/index.js';

// Store conversation history for Gemini context
const conversationHistory = new Map();

/**
 * Process a chat message and return response
 * Uses Gemini AI as primary source, falls back to static data
 */
export async function processChat(message, sessionId = null) {
  const startTime = Date.now();
  
  // Parse the intent for routing
  const parsed = parseIntent(message);
  
  let response;
  let source = 'gemini';
  
  try {
    // Get conversation history for this session
    const history = sessionId ? (conversationHistory.get(sessionId) || []) : [];
    
    // Try Gemini first for all queries
    const geminiResult = await queryGemini(message, history);
    
    if (geminiResult.success) {
      // Gemini responded successfully
      response = {
        success: true,
        message: geminiResult.message,
        source: 'gemini-ai',
        intent: parsed.intent
      };
      
      // Update conversation history
      if (sessionId) {
        if (!conversationHistory.has(sessionId)) {
          conversationHistory.set(sessionId, []);
        }
        const hist = conversationHistory.get(sessionId);
        hist.push({ role: 'user', content: message });
        hist.push({ role: 'assistant', content: geminiResult.message });
        
        // Keep only last 10 messages for context
        if (hist.length > 20) {
          conversationHistory.set(sessionId, hist.slice(-20));
        }
      }
    } else {
      // Gemini failed, fall back to static data
      console.log('[ChatEngine] Gemini unavailable, using static data');
      source = 'static-data';
      response = await handleWithStaticData(parsed);
    }
    
  } catch (error) {
    console.error('[ChatEngine] Error:', error);
    source = 'static-data';
    response = await handleWithStaticData(parsed);
  }
  
  const processingTime = Date.now() - startTime;
  
  return {
    query: message,
    intent: parsed.intent,
    confidence: parsed.confidence,
    response,
    source,
    processingTime: `${processingTime}ms`,
    timestamp: new Date().toISOString(),
    sessionId
  };
}

/**
 * Handle query with static data (fallback)
 */
async function handleWithStaticData(parsed) {
  try {
    switch (parsed.intent) {
      case INTENTS.LIVE_STATUS:
        return handleLiveStatus(parsed);
        
      case INTENTS.TRAIN_SEARCH:
        return handleTrainSearch(parsed);
        
      case INTENTS.TRAINS_BETWEEN:
        return handleTrainsBetween(parsed);
        
      case INTENTS.TIMETABLE:
        return handleTimetable(parsed);
        
      case INTENTS.STATION_INFO:
        return handleStationInfo(parsed);
        
      case INTENTS.DELAY_ANALYSIS:
        return handleDelayAnalysis(parsed);
        
      case INTENTS.DELAY_PREDICTION:
        return handleDelayPrediction(parsed);
        
      case INTENTS.DELAY_REASONS:
        return handleDelayReasons();
        
      case INTENTS.PNR_STATUS:
        return handlePNRStatus(parsed);
        
      case INTENTS.GREETING:
        return handleGreeting();
        
      case INTENTS.HELP:
        return handleHelp();
        
      default:
        return handleUnknown(parsed);
    }
  } catch (error) {
    return {
      success: false,
      message: '⚠️ System error occurred. Please try again.',
      error: error.message
    };
  }
}

/**
 * Handle live status queries
 */
function handleLiveStatus(parsed) {
  const trainId = parsed.entities.trainNumber || parsed.entities.trainName;
  
  if (!trainId) {
    return {
      success: false,
      message: '🎫 कृपया ट्रेन नंबर बताएं। Please provide a train number.\n\nExample: "Where is train 12301?" or "Track Rajdhani Express"'
    };
  }
  
  return getLiveStatus(trainId);
}

/**
 * Handle train search queries
 */
function handleTrainSearch(parsed) {
  if (parsed.entities.trainNumber) {
    return searchTrains({ trainNumber: parsed.entities.trainNumber });
  }
  
  if (parsed.entities.trainName) {
    return searchTrains({ trainName: parsed.entities.trainName });
  }
  
  return {
    success: false,
    message: '🔍 कृपया ट्रेन नंबर या नाम बताएं। Please provide a train number or name.\n\nExample: "Find train 12301" or "Search Rajdhani"'
  };
}

/**
 * Handle trains between stations queries
 */
function handleTrainsBetween(parsed) {
  const { sourceStation, destinationStation } = parsed.entities;
  
  if (!sourceStation || !destinationStation) {
    return {
      success: false,
      message: '🚉 कृपया दोनों स्टेशन बताएं। Please provide both source and destination stations.\n\nExample: "Trains from Delhi to Mumbai" or "NDLS to BCT trains"'
    };
  }
  
  return searchTrains({ 
    source: sourceStation, 
    destination: destinationStation 
  });
}

/**
 * Handle timetable queries
 */
function handleTimetable(parsed) {
  const trainId = parsed.entities.trainNumber || parsed.entities.trainName;
  
  if (!trainId) {
    return {
      success: false,
      message: '📋 कृपया ट्रेन नंबर बताएं। Please provide a train number.\n\nExample: "Schedule of 12301" or "Rajdhani timetable"'
    };
  }
  
  return getTrainTimetable(trainId);
}

/**
 * Handle station info queries
 */
function handleStationInfo(parsed) {
  const stationId = parsed.entities.stationCode || parsed.entities.sourceStation;
  
  if (!stationId) {
    return {
      success: false,
      message: '🏛️ कृपया स्टेशन का नाम बताएं। Please provide a station name or code.\n\nExample: "Trains at NDLS" or "Arrivals at New Delhi"'
    };
  }
  
  return getStationTrains(stationId);
}

/**
 * Handle delay analysis queries
 */
function handleDelayAnalysis(parsed) {
  const trainId = parsed.entities.trainNumber || parsed.entities.trainName;
  
  if (!trainId) {
    return {
      success: false,
      message: '📊 कृपया ट्रेन नंबर बताएं। Please provide a train number for delay analysis.\n\nExample: "Delay analysis of 12301"'
    };
  }
  
  return analyzeDelay(trainId);
}

/**
 * Handle delay prediction queries
 */
function handleDelayPrediction(parsed) {
  const trainNumber = parsed.entities.trainNumber;
  
  if (!trainNumber) {
    return {
      success: false,
      message: '🔮 कृपया ट्रेन नंबर बताएं। Please provide a train number for delay prediction.\n\nExample: "Will train 12301 be on time?"'
    };
  }
  
  return predictDelay(trainNumber);
}

/**
 * Handle delay reasons query
 */
function handleDelayReasons() {
  return getDelayReasons();
}

/**
 * Handle PNR status queries
 */
function handlePNRStatus(parsed) {
  const pnrNumber = parsed.entities.pnrNumber;
  
  if (!pnrNumber) {
    return {
      success: false,
      message: '🎫 कृपया 10 अंकों का PNR नंबर दें। Please provide a 10-digit PNR number.\n\nExample: "PNR status 1234567890"'
    };
  }
  
  return {
    success: true,
    message: `🎫 **PNR STATUS: ${pnrNumber}**\n\n⚠️ PNR status requires real-time IRCTC data.\n\n📍 Please check your PNR at:\n• https://www.irctc.co.in\n• https://enquiry.indianrail.gov.in/ntes/\n• IRCTC mobile app`,
    note: 'PNR status requires IRCTC API integration'
  };
}

/**
 * Handle greeting
 */
function handleGreeting() {
  return {
    success: true,
    message: `🚂 **Welcome to RailQuery AI!** 🙏

नमस्ते! I'm your AI-powered Indian Railway assistant, now powered by **Google Gemini**!

I can help you with:
• 🚂 **Train Information** - "What is train 12581?"
• 📍 **Live Status** - "Where is Rajdhani Express?"
• 🔍 **Find Trains** - "Trains from Delhi to Mumbai"
• 📋 **Schedules** - "Schedule of train 12301"
• 🏛️ **Station Info** - "Tell me about New Delhi station"
• 📊 **Delay Info** - "Is Shatabdi usually on time?"

Just ask naturally in English or Hindi! 

📍 For booking: https://www.irctc.co.in
📍 For live status: https://enquiry.indianrail.gov.in`,
    suggestions: [
      'What is train 12581?',
      'Trains from Delhi to Mumbai',
      'Tell me about Rajdhani Express',
      'Schedule of train 12301'
    ]
  };
}

/**
 * Handle help request
 */
function handleHelp() {
  return {
    success: true,
    message: `📚 **RailQuery AI Help Guide**

**🚂 Train Information**
• "What is train 12581?"
• "Tell me about Rajdhani Express"
• "Train 12301 details"

**🔍 Find Trains**
• "Trains from Delhi to Mumbai"
• "How to go from Chennai to Bangalore?"
• "NDLS to BCT trains"

**📋 Schedules & Routes**
• "Schedule of train 12301"
• "Route of Shatabdi Express"
• "Timings of Vande Bharat"

**🏛️ Station Information**
• "Tell me about New Delhi station"
• "Trains at Howrah"
• "What is station code for Mumbai?"

**📊 Delay & Analysis**
• "Is Rajdhani usually on time?"
• "Delay patterns of train 12951"
• "Why do trains get delayed?"

**Tips:**
• You can ask in natural English or Hindi
• Include train numbers for accurate results
• For live status, I'll direct you to NTES

🔗 **Useful Links:**
• IRCTC: https://www.irctc.co.in
• NTES: https://enquiry.indianrail.gov.in`,
    suggestions: [
      'What is train 12581?',
      'Trains from Delhi to Chennai',
      'Tell me about Howrah station',
      'Delay analysis of 12301'
    ]
  };
}

/**
 * Handle unknown queries
 */
function handleUnknown(parsed) {
  return {
    success: false,
    message: `❓ I'm not sure how to help with that.

**Try asking:**
• "What is train 12581?"
• "Trains from Delhi to Mumbai"
• "Schedule of Rajdhani Express"
• "Tell me about New Delhi station"

Or type **'help'** for complete guide.

📍 For live train status: https://enquiry.indianrail.gov.in`,
    suggestions: [
      'What is train 12581?',
      'Trains from Delhi to Mumbai',
      'help'
    ],
    receivedQuery: parsed.originalQuery
  };
}

export default { processChat };
