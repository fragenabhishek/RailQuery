/**
 * Intent Parser
 * Parses natural language queries into structured intents
 */

// Intent definitions
export const INTENTS = {
  LIVE_STATUS: 'live_status',
  TRAIN_SEARCH: 'train_search',
  TRAINS_BETWEEN: 'trains_between',
  TIMETABLE: 'timetable',
  STATION_INFO: 'station_info',
  DELAY_ANALYSIS: 'delay_analysis',
  DELAY_PREDICTION: 'delay_prediction',
  DELAY_REASONS: 'delay_reasons',
  PNR_STATUS: 'pnr_status',
  GREETING: 'greeting',
  HELP: 'help',
  UNKNOWN: 'unknown'
};

// Pattern definitions for intent detection
const intentPatterns = [
  // Live status
  {
    intent: INTENTS.LIVE_STATUS,
    patterns: [
      /where\s+is\s+(train\s+)?(\d{4,5}|\w+)/i,
      /track(ing)?\s+(train\s+)?(\d{4,5}|\w+)/i,
      /live\s+status\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /running\s+status\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /current\s+(location|position|status)\s+(of\s+)?(train\s+)?/i,
      /kahan\s+(hai|h)\s+(train\s+)?/i, // Hindi
      /train\s+(\d{4,5})\s+(kahan|kidhar)/i,
      /is\s+(train\s+)?(\d{4,5}|\w+)\s+(running|on\s+time|late|delayed)/i,
      /status\s+of\s+(\d{4,5})/i
    ]
  },
  
  // Train search
  {
    intent: INTENTS.TRAIN_SEARCH,
    patterns: [
      /find\s+train\s+(\d{4,5})/i,
      /search\s+train\s+(\d{4,5}|\w+)/i,
      /train\s+(number\s+)?(\d{4,5})$/i,
      /show\s+train\s+(\d{4,5}|\w+)/i,
      /(\d{4,5})\s+train\s+details/i,
      /details\s+of\s+(train\s+)?(\d{4,5}|\w+)/i,
      /^(\d{4,5})$/i
    ]
  },
  
  // Trains between stations
  {
    intent: INTENTS.TRAINS_BETWEEN,
    patterns: [
      /trains?\s+from\s+(\w+)\s+to\s+(\w+)/i,
      /trains?\s+between\s+(\w+)\s+and\s+(\w+)/i,
      /(\w+)\s+to\s+(\w+)\s+trains?/i,
      /how\s+to\s+(go|travel|reach)\s+from\s+(\w+)\s+to\s+(\w+)/i,
      /(\w+)\s+se\s+(\w+)\s+train/i, // Hindi
      /book\s+train\s+from\s+(\w+)\s+to\s+(\w+)/i
    ]
  },
  
  // Timetable
  {
    intent: INTENTS.TIMETABLE,
    patterns: [
      /timetable\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /time\s*table\s+(of\s+)?(train\s+)?/i,
      /schedule\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /route\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /stops\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /halts\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /when\s+does\s+(train\s+)?(\d{4,5}|\w+)\s+(arrive|depart|reach|leave)/i,
      /(\d{4,5}|\w+)\s+(train\s+)?schedule/i,
      /samay\s+sarini/i // Hindi for timetable
    ]
  },
  
  // Station info
  {
    intent: INTENTS.STATION_INFO,
    patterns: [
      /trains?\s+at\s+(\w+)\s+(station)?/i,
      /station\s+(board|info|information)\s+(\w+)/i,
      /arrivals?\s+at\s+(\w+)/i,
      /departures?\s+at\s+(\w+)/i,
      /(\w+)\s+station\s+(board|trains?|arrivals?|departures?)/i,
      /which\s+trains?\s+(stop|pass|halt)\s+at\s+(\w+)/i
    ]
  },
  
  // Delay analysis
  {
    intent: INTENTS.DELAY_ANALYSIS,
    patterns: [
      /delay\s+(analysis|report|history)\s+(of\s+)?(train\s+)?(\d{4,5}|\w+)/i,
      /(\d{4,5}|\w+)\s+(delay|punctuality)\s+(history|analysis|record)/i,
      /how\s+(often|much)\s+(does\s+)?(train\s+)?(\d{4,5}|\w+)\s+(get\s+)?(late|delayed)/i,
      /is\s+(train\s+)?(\d{4,5}|\w+)\s+(usually|generally)\s+(on\s+time|late|delayed)/i,
      /punctuality\s+(of\s+)?(train\s+)?/i,
      /(\d{4,5}|\w+)\s+kaise\s+(chalta|chalti)\s+hai/i // Hindi
    ]
  },
  
  // Delay prediction
  {
    intent: INTENTS.DELAY_PREDICTION,
    patterns: [
      /predict\s+delay\s+(for\s+)?(train\s+)?(\d{4,5})/i,
      /will\s+(train\s+)?(\d{4,5}|\w+)\s+be\s+(on\s+time|late|delayed)/i,
      /expected\s+delay\s+(for\s+)?(train\s+)?/i,
      /forecast\s+delay/i
    ]
  },
  
  // Delay reasons
  {
    intent: INTENTS.DELAY_REASONS,
    patterns: [
      /why\s+(are\s+)?trains?\s+(get\s+)?(late|delayed)/i,
      /delay\s+reasons?/i,
      /reasons?\s+(for\s+)?delays?/i,
      /common\s+delay\s+causes?/i,
      /train\s+late\s+kyun/i // Hindi
    ]
  },
  
  // PNR Status
  {
    intent: INTENTS.PNR_STATUS,
    patterns: [
      /pnr\s*(status\s*)?\s*(\d{10})/i,
      /check\s+pnr\s*(\d{10})/i,
      /(\d{10})\s+pnr/i,
      /booking\s+status\s*(\d{10})?/i,
      /ticket\s+status/i
    ]
  },
  
  // Greeting
  {
    intent: INTENTS.GREETING,
    patterns: [
      /^(hi|hello|hey|namaste|namaskar)$/i,
      /^good\s+(morning|afternoon|evening|night)$/i,
      /^(hi|hello)\s+trainbot$/i
    ]
  },
  
  // Help
  {
    intent: INTENTS.HELP,
    patterns: [
      /^help$/i,
      /what\s+can\s+you\s+do/i,
      /how\s+to\s+use/i,
      /features/i,
      /capabilities/i,
      /kya\s+kar\s+sakte\s+ho/i // Hindi
    ]
  }
];

/**
 * Parse user query to determine intent and extract entities
 */
export function parseIntent(query) {
  const normalizedQuery = query.trim().toLowerCase();
  
  // Try to match each intent pattern
  for (const { intent, patterns } of intentPatterns) {
    for (const pattern of patterns) {
      const match = query.match(pattern);
      if (match) {
        return {
          intent,
          entities: extractEntities(query, intent, match),
          confidence: 0.85,
          originalQuery: query
        };
      }
    }
  }
  
  // If no pattern matches, try entity-based detection
  const entities = extractAllEntities(query);
  
  // If we found a train number, assume train search
  if (entities.trainNumber) {
    return {
      intent: INTENTS.TRAIN_SEARCH,
      entities,
      confidence: 0.6,
      originalQuery: query
    };
  }
  
  // If we found station names, assume trains between
  if (entities.sourceStation && entities.destinationStation) {
    return {
      intent: INTENTS.TRAINS_BETWEEN,
      entities,
      confidence: 0.6,
      originalQuery: query
    };
  }
  
  return {
    intent: INTENTS.UNKNOWN,
    entities: {},
    confidence: 0,
    originalQuery: query
  };
}

/**
 * Extract entities based on intent
 */
function extractEntities(query, intent, match) {
  const entities = {};
  
  // Extract train number (4-5 digits)
  const trainNumberMatch = query.match(/\b(\d{4,5})\b/);
  if (trainNumberMatch) {
    entities.trainNumber = trainNumberMatch[1];
  }
  
  // Extract PNR (10 digits)
  const pnrMatch = query.match(/\b(\d{10})\b/);
  if (pnrMatch) {
    entities.pnrNumber = pnrMatch[1];
  }
  
  // Extract station names for route queries
  if (intent === INTENTS.TRAINS_BETWEEN) {
    const routeMatch = query.match(/from\s+(\w+)\s+to\s+(\w+)/i) ||
                       query.match(/between\s+(\w+)\s+and\s+(\w+)/i) ||
                       query.match(/(\w+)\s+to\s+(\w+)/i);
    if (routeMatch) {
      entities.sourceStation = routeMatch[1];
      entities.destinationStation = routeMatch[2];
    }
  }
  
  // Extract station for station info
  if (intent === INTENTS.STATION_INFO) {
    const stationMatch = query.match(/at\s+(\w+)/i) ||
                         query.match(/station\s+(\w+)/i) ||
                         query.match(/(\w+)\s+station/i);
    if (stationMatch) {
      entities.stationCode = stationMatch[1];
    }
  }
  
  // Extract train name
  const trainNameKeywords = ['rajdhani', 'shatabdi', 'duronto', 'vande bharat', 'express', 'mail', 'superfast', 'garib rath'];
  for (const keyword of trainNameKeywords) {
    if (query.toLowerCase().includes(keyword)) {
      const nameMatch = query.match(new RegExp(`(\\w+\\s+)?${keyword}(\\s+express)?`, 'i'));
      if (nameMatch) {
        entities.trainName = nameMatch[0].trim();
      }
      break;
    }
  }
  
  return entities;
}

/**
 * Extract all possible entities from query
 */
function extractAllEntities(query) {
  const entities = {};
  
  // Train number
  const trainMatch = query.match(/\b(\d{4,5})\b/);
  if (trainMatch) {
    entities.trainNumber = trainMatch[1];
  }
  
  // PNR
  const pnrMatch = query.match(/\b(\d{10})\b/);
  if (pnrMatch) {
    entities.pnrNumber = pnrMatch[1];
  }
  
  // Station codes (2-5 uppercase letters)
  const stationCodes = query.match(/\b([A-Z]{2,5})\b/g);
  if (stationCodes && stationCodes.length >= 2) {
    entities.sourceStation = stationCodes[0];
    entities.destinationStation = stationCodes[1];
  } else if (stationCodes && stationCodes.length === 1) {
    entities.stationCode = stationCodes[0];
  }
  
  // Common city names
  const cities = ['delhi', 'mumbai', 'kolkata', 'chennai', 'bangalore', 'hyderabad', 
                  'ahmedabad', 'pune', 'jaipur', 'lucknow', 'kanpur', 'patna', 
                  'bhopal', 'nagpur', 'varanasi', 'agra', 'howrah', 'secunderabad'];
  
  const foundCities = [];
  for (const city of cities) {
    if (query.toLowerCase().includes(city)) {
      foundCities.push(city);
    }
  }
  
  if (foundCities.length >= 2) {
    entities.sourceStation = foundCities[0];
    entities.destinationStation = foundCities[1];
  } else if (foundCities.length === 1) {
    entities.stationCode = foundCities[0];
  }
  
  return entities;
}

export default { parseIntent, INTENTS };

