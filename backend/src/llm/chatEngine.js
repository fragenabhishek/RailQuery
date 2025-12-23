/**
 * RailQuery Chat Engine
 * Processes chat messages and generates railway-counter-style responses
 */

import { parseIntent, INTENTS } from './intentParser.js';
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

/**
 * Process a chat message and return response
 */
export async function processChat(message, sessionId = null) {
  const startTime = Date.now();
  
  // Parse the intent
  const parsed = parseIntent(message);
  
  // Process based on intent
  let response;
  
  try {
    switch (parsed.intent) {
      case INTENTS.LIVE_STATUS:
        response = handleLiveStatus(parsed);
        break;
        
      case INTENTS.TRAIN_SEARCH:
        response = handleTrainSearch(parsed);
        break;
        
      case INTENTS.TRAINS_BETWEEN:
        response = handleTrainsBetween(parsed);
        break;
        
      case INTENTS.TIMETABLE:
        response = handleTimetable(parsed);
        break;
        
      case INTENTS.STATION_INFO:
        response = handleStationInfo(parsed);
        break;
        
      case INTENTS.DELAY_ANALYSIS:
        response = handleDelayAnalysis(parsed);
        break;
        
      case INTENTS.DELAY_PREDICTION:
        response = handleDelayPrediction(parsed);
        break;
        
      case INTENTS.DELAY_REASONS:
        response = handleDelayReasons();
        break;
        
      case INTENTS.PNR_STATUS:
        response = handlePNRStatus(parsed);
        break;
        
      case INTENTS.GREETING:
        response = handleGreeting();
        break;
        
      case INTENTS.HELP:
        response = handleHelp();
        break;
        
      default:
        response = handleUnknown(parsed);
    }
  } catch (error) {
    response = {
      success: false,
      message: '⚠️ System error occurred. Please try again.',
      error: error.message
    };
  }
  
  const processingTime = Date.now() - startTime;
  
  return {
    query: message,
    intent: parsed.intent,
    confidence: parsed.confidence,
    response,
    processingTime: `${processingTime}ms`,
    timestamp: new Date().toISOString(),
    sessionId
  };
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
  
  // PNR status would require external API
  // For now, return a placeholder response
  return {
    success: true,
    message: `🎫 PNR STATUS: ${pnrNumber}`,
    note: '⚠️ PNR status requires connection to IRCTC API. This is a demo response.',
    pnr: {
      pnrNumber,
      status: 'DEMO - Connect to IRCTC API for real status',
      trainNumber: '12301',
      trainName: 'Howrah Rajdhani Express',
      boardingPoint: 'NDLS',
      destination: 'HWH',
      dateOfJourney: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      class: '3A',
      chartStatus: 'NOT PREPARED',
      passengers: [
        { number: 1, bookingStatus: 'CNF/B1/23', currentStatus: 'CNF/B1/23' }
      ]
    }
  };
}

/**
 * Handle greeting
 */
function handleGreeting() {
  return {
    success: true,
    message: `
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║   🚂 RAILQUERY - AI रेल सूचना                                     ║
║   AI-Powered Indian Railway Enquiry System                       ║
║                                                                  ║
║   https://railquery.in | https://railquery.ai                    ║
║                                                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║   नमस्ते! RailQuery में आपका स्वागत है।                            ║
║   Welcome! I'm your AI-powered Railway Assistant.                ║
║                                                                  ║
║   I can help you with:                                           ║
║   • 🚂 Live Train Status    • 📋 Train Schedules                 ║
║   • 🔍 Find Trains          • 📊 Delay Analysis                  ║
║   • 🏛️ Station Information  • 🎫 PNR Status                      ║
║                                                                  ║
║   Just ask naturally - "Where is Rajdhani?" or "Trains to Mumbai"║
║                                                                  ║
║   Type 'help' for detailed commands.                             ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
    `,
    suggestions: [
      'Where is train 12301?',
      'Trains from Delhi to Mumbai',
      'Schedule of Rajdhani Express',
      'Delay analysis of 12951'
    ]
  };
}

/**
 * Handle help request
 */
function handleHelp() {
  return {
    success: true,
    message: `
╔══════════════════════════════════════════════════════════════════╗
║                    📚 RAILQUERY HELP GUIDE                       ║
║                    https://railquery.ai                          ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  🚂 LIVE STATUS                                                  ║
║  ─────────────                                                   ║
║  • "Where is train 12301?"                                       ║
║  • "Track Rajdhani Express"                                      ║
║  • "Is 12951 running on time?"                                   ║
║                                                                  ║
║  🔍 TRAIN SEARCH                                                 ║
║  ─────────────                                                   ║
║  • "Trains from Delhi to Mumbai"                                 ║
║  • "Find train 12001"                                            ║
║  • "NDLS to BCT trains"                                          ║
║                                                                  ║
║  📋 TIMETABLE                                                    ║
║  ──────────                                                      ║
║  • "Schedule of 12301"                                           ║
║  • "Rajdhani timetable"                                          ║
║  • "Route of Shatabdi Express"                                   ║
║                                                                  ║
║  🏛️ STATION INFO                                                 ║
║  ─────────────                                                   ║
║  • "Trains at NDLS"                                              ║
║  • "Arrivals at New Delhi"                                       ║
║  • "Departures at Mumbai Central"                                ║
║                                                                  ║
║  📊 DELAY ANALYSIS                                               ║
║  ───────────────                                                 ║
║  • "Delay analysis of 12301"                                     ║
║  • "Is Rajdhani usually on time?"                                ║
║  • "Why do trains get delayed?"                                  ║
║                                                                  ║
║  🎫 PNR STATUS                                                   ║
║  ───────────                                                     ║
║  • "PNR status 1234567890"                                       ║
║  • "Check PNR 1234567890"                                        ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
    `,
    quickCommands: {
      liveStatus: ['12301', '12951', '12001', '22435'],
      popularRoutes: ['Delhi to Mumbai', 'Howrah to Delhi', 'Chennai to Bangalore'],
      stations: ['NDLS', 'BCT', 'HWH', 'MAS', 'SBC']
    }
  };
}

/**
 * Handle unknown queries
 */
function handleUnknown(parsed) {
  return {
    success: false,
    message: `
╔══════════════════════════════════════════════════════════════════╗
║  ⚠️ समझ नहीं आया। I didn't understand your query.                ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║  Please try one of these formats:                                ║
║                                                                  ║
║  • "Where is train 12301?"                                       ║
║  • "Trains from Delhi to Mumbai"                                 ║
║  • "Schedule of 12951"                                           ║
║  • "Trains at New Delhi station"                                 ║
║                                                                  ║
║  Type 'help' for complete command list.                          ║
║  Visit https://railquery.ai for more info.                       ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
    `,
    suggestions: [
      'Where is train 12301?',
      'Trains from Delhi to Mumbai',
      'Schedule of Rajdhani Express',
      'help'
    ],
    receivedQuery: parsed.originalQuery
  };
}

export default { processChat };
