import { ParsedQuery, QueryIntent } from '@/types/train';

// Patterns for extracting information from natural language queries
const patterns = {
  trainNumber: /\b(\d{4,6})\b/,  // Indian train numbers can be 4-6 digits
  pnrNumber: /\b(\d{10})\b/,
  stationCode: /\b([A-Z]{2,5})\b/i,
  date: /\b(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})\b/,
  tomorrow: /\btomorrow\b/i,
  today: /\btoday\b/i,
};

// Intent patterns
const intentPatterns: { pattern: RegExp; intent: QueryIntent }[] = [
  // Help - check early since "help" is common
  { pattern: /^help$/i, intent: 'help' },
  { pattern: /\bhelp\b|what\s+can\s+you\s+do|how\s+to\s+use|features/i, intent: 'help' },
  
  // Greeting
  { pattern: /^(hi|hello|hey|namaste|good\s+(morning|afternoon|evening))$/i, intent: 'greeting' },
  { pattern: /^(hi|hello|hey|namaste)\b/i, intent: 'greeting' },
  
  // Live status queries
  { pattern: /where\s+is|running\s+status|live\s+status|current\s+(location|status)|train\s+status|track/i, intent: 'live-status' },
  { pattern: /is\s+.*\s+(on\s+time|late|delay)/i, intent: 'live-status' },
  { pattern: /what\s+is\s+train/i, intent: 'live-status' },
  { pattern: /^train\s+\d+/i, intent: 'live-status' },
  
  // Schedule queries
  { pattern: /schedule|time\s*table|route|stops|halts/i, intent: 'schedule' },
  { pattern: /when\s+does\s+.*\s+(arrive|reach|depart|leave)/i, intent: 'schedule' },
  { pattern: /what\s+time/i, intent: 'schedule' },
  
  // PNR queries
  { pattern: /pnr|booking\s+status|ticket\s+status|reservation/i, intent: 'pnr-status' },
  { pattern: /check\s+pnr/i, intent: 'pnr-status' },
  
  // Trains between stations
  { pattern: /trains?\s+(from|between)|from\s+.*\s+to|find\s+train|search\s+train|book/i, intent: 'trains-between' },
  { pattern: /how\s+to\s+(go|reach|travel)/i, intent: 'trains-between' },
  
  // Station info
  { pattern: /arrivals?\s+at|departures?\s+at|station\s+(info|board)|at\s+.*\s+station/i, intent: 'station-info' },
  { pattern: /trains?\s+at\s+/i, intent: 'station-info' },
];

// Common train name keywords
const trainNameKeywords = [
  'rajdhani', 'shatabdi', 'duronto', 'vande bharat', 'express', 
  'superfast', 'mail', 'local', 'garib rath', 'sampark kranti',
  'jan shatabdi', 'tejas', 'gatimaan', 'humsafar'
];

// Station name patterns
const stationNamePatterns = [
  'new delhi', 'delhi', 'mumbai', 'chennai', 'kolkata', 'bangalore', 
  'bengaluru', 'hyderabad', 'ahmedabad', 'pune', 'jaipur', 'lucknow',
  'kanpur', 'nagpur', 'bhopal', 'patna', 'chandigarh', 'howrah',
  'agra', 'varanasi', 'goa', 'kochi', 'thiruvananthapuram', 'coimbatore',
  'secunderabad', 'visakhapatnam', 'gorakhpur', 'guwahati', 'jammu'
];

export function parseQuery(query: string): ParsedQuery {
  const normalizedQuery = query.toLowerCase().trim();
  
  // Detect intent
  let intent: QueryIntent = 'unknown';
  for (const { pattern, intent: matchIntent } of intentPatterns) {
    if (pattern.test(normalizedQuery)) {
      intent = matchIntent;
      break;
    }
  }
  
  // If PNR number is present (10 digits), override to PNR status
  if (patterns.pnrNumber.test(query)) {
    intent = 'pnr-status';
  }
  // If train number is present (4-6 digits) and no specific intent, assume live status
  else if (intent === 'unknown' && patterns.trainNumber.test(query)) {
    intent = 'live-status';
  }
  // If query is ONLY a number (4-6 digits), treat as train number lookup
  else if (intent === 'unknown' && /^\d{4,6}$/.test(query.trim())) {
    intent = 'live-status';
  }
  
  // Extract entities
  const entities: ParsedQuery['entities'] = {};
  
  // Extract train number
  const trainNumberMatch = query.match(patterns.trainNumber);
  if (trainNumberMatch) {
    entities.trainNumber = trainNumberMatch[1];
  }
  
  // Extract PNR number
  const pnrMatch = query.match(patterns.pnrNumber);
  if (pnrMatch) {
    entities.pnrNumber = pnrMatch[1];
  }
  
  // Extract train name
  for (const keyword of trainNameKeywords) {
    if (normalizedQuery.includes(keyword)) {
      // Try to extract the full train name (e.g., "Mumbai Rajdhani")
      const trainNameRegex = new RegExp(`(\\w+\\s+)?${keyword}(\\s+express)?`, 'i');
      const match = normalizedQuery.match(trainNameRegex);
      if (match) {
        entities.trainName = match[0].trim();
      }
      break;
    }
  }
  
  // Extract station names for "from X to Y" queries
  const fromToMatch = normalizedQuery.match(/from\s+(\w+(?:\s+\w+)?)\s+to\s+(\w+(?:\s+\w+)?)/i);
  if (fromToMatch) {
    entities.sourceStation = fromToMatch[1];
    entities.destinationStation = fromToMatch[2];
    if (intent === 'unknown') {
      intent = 'trains-between';
    }
  }
  
  // Extract station code (uppercase 2-5 letter codes)
  const stationCodeMatch = query.match(/\b([A-Z]{2,5})\b/);
  if (stationCodeMatch && !entities.trainNumber) {
    entities.stationCode = stationCodeMatch[1];
  }
  
  // Extract date
  if (patterns.tomorrow.test(query)) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    entities.date = tomorrow.toISOString().split('T')[0];
  } else if (patterns.today.test(query)) {
    entities.date = new Date().toISOString().split('T')[0];
  } else {
    const dateMatch = query.match(patterns.date);
    if (dateMatch) {
      entities.date = dateMatch[1];
    }
  }
  
  // Check for station names in query
  for (const stationName of stationNamePatterns) {
    if (normalizedQuery.includes(stationName)) {
      if (!entities.sourceStation) {
        entities.sourceStation = stationName;
      } else if (!entities.destinationStation && stationName !== entities.sourceStation) {
        entities.destinationStation = stationName;
      }
    }
  }
  
  // If station info intent and we have a station name but no code
  if (intent === 'station-info' && entities.sourceStation && !entities.stationCode) {
    // The station name will be resolved in the API layer
  }
  
  return {
    intent,
    entities,
    originalQuery: query,
  };
}

export function generateResponse(intent: QueryIntent, success: boolean, data?: unknown): string {
  if (!success) {
    switch (intent) {
      case 'live-status':
        return "Train not found. Please check the train number and try again. Our database has 5,200+ trains.";
      case 'schedule':
        return "Could not find this train's schedule. Please verify the train number or name.";
      case 'pnr-status':
        return "⚠️ PNR status requires live IRCTC data.\n\n👉 Check your PNR at **irctc.co.in** or use the official IRCTC app.";
      case 'trains-between':
        return "No trains found between those stations. Try using station codes (e.g., NDLS for New Delhi, BCT for Mumbai Central).";
      case 'station-info':
        return "Station not found. Please check the station name or use the station code (e.g., NDLS, HWH, BCT).";
      default:
        return "I couldn't understand your request. Try asking about train numbers, schedules, or routes.";
    }
  }
  
  switch (intent) {
    case 'greeting':
      return "🚂 **Welcome to RailQuery!**\n\nI provide **reference train information** from Indian Railways.\n\n**What I can help with:**\n• Train details - \"What is train 12301?\"\n• Train schedules - \"Schedule of Rajdhani\"\n• Find trains - \"Trains from Delhi to Mumbai\"\n• Station info - \"Trains at New Delhi\"\n\n**For LIVE status & bookings:**\n• 🔴 **NTES** - enquiry.indianrail.gov.in\n• 🎫 **IRCTC** - irctc.co.in\n\nHow can I help you?";
    
    case 'help':
      return "**RailQuery - Train Information Guide**\n\n🚂 **Search Trains**\n\"What is train 12301?\" or \"Search Rajdhani\"\n\n📋 **Schedules**\n\"Schedule of 12951\" or \"Shatabdi route\"\n\n🔍 **Find Trains**\n\"Trains from Mumbai to Delhi\"\n\n🏛️ **Station Info**\n\"Trains at NDLS\"\n\n⚠️ **Note:** We show reference schedules only.\nFor **live running status**, please visit **NTES** (link provided in results).";
    
    case 'live-status':
      return "📋 **Train Information** (Reference Schedule)";
    
    case 'schedule':
      return "📋 **Train Schedule** (Reference Data)";
    
    case 'pnr-status':
      return "⚠️ PNR status requires real-time IRCTC access:";
    
    case 'trains-between':
      return "🔍 **Found these trains:**";
    
    case 'station-info':
      return "🏛️ **Station Information:**";
    
    default:
      return "🤔 I didn't quite understand that.\n\n**Try these examples:**\n• **Train info:** \"12301\" or \"What is train 12301\"\n• **Schedules:** \"Schedule of Rajdhani\"\n• **Find trains:** \"Delhi to Mumbai trains\"\n• **Help:** Type \"Help\" to see all options";
  }
}

export function getFollowUpSuggestions(intent: QueryIntent): string[] {
  switch (intent) {
    case 'live-status':
      return [
        "Show full route",
        "Schedule of this train",
        "Trains from Delhi to Mumbai"
      ];
    case 'schedule':
      return [
        "Track this train live",
        "Find similar trains",
        "Check another train"
      ];
    case 'trains-between':
      return [
        "Track first train",
        "Show tomorrow's trains",
        "Filter by class"
      ];
    case 'greeting':
    case 'help':
      return [
        "Where is 12301?",
        "Trains from Delhi to Mumbai",
        "Check PNR status"
      ];
    default:
      return [
        "Track a train",
        "Find trains",
        "Help"
      ];
  }
}
