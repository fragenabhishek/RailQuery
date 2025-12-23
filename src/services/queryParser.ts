import { ParsedQuery, QueryIntent } from '@/types/train';

// Patterns for extracting information from natural language queries
const patterns = {
  trainNumber: /\b(\d{4,5})\b/,
  pnrNumber: /\b(\d{10})\b/,
  stationCode: /\b([A-Z]{2,5})\b/i,
  date: /\b(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})\b/,
  tomorrow: /\btomorrow\b/i,
  today: /\btoday\b/i,
};

// Intent patterns
const intentPatterns: { pattern: RegExp; intent: QueryIntent }[] = [
  // Live status queries
  { pattern: /where\s+is|running\s+status|live\s+status|current\s+(location|status)|train\s+status|track/i, intent: 'live-status' },
  { pattern: /is\s+.*\s+(on\s+time|late|delay)/i, intent: 'live-status' },
  
  // Schedule queries
  { pattern: /schedule|time\s*table|route|stops|halts/i, intent: 'schedule' },
  { pattern: /when\s+does\s+.*\s+(arrive|reach|depart|leave)/i, intent: 'schedule' },
  { pattern: /what\s+time/i, intent: 'schedule' },
  
  // PNR queries
  { pattern: /pnr|booking\s+status|ticket\s+status|reservation/i, intent: 'pnr-status' },
  
  // Trains between stations
  { pattern: /trains?\s+(from|between)|from\s+.*\s+to|find\s+train|search\s+train|book/i, intent: 'trains-between' },
  { pattern: /how\s+to\s+(go|reach|travel)/i, intent: 'trains-between' },
  
  // Station info
  { pattern: /arrivals?\s+at|departures?\s+at|station\s+(info|board)|at\s+.*\s+station/i, intent: 'station-info' },
  { pattern: /trains?\s+at\s+/i, intent: 'station-info' },
  
  // Greeting
  { pattern: /^(hi|hello|hey|namaste|good\s+(morning|afternoon|evening))/i, intent: 'greeting' },
  
  // Help
  { pattern: /help|what\s+can\s+you\s+do|how\s+to\s+use|features/i, intent: 'help' },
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
  
  // If train number is present and no specific intent, assume live status
  if (intent === 'unknown' && patterns.trainNumber.test(query)) {
    intent = 'live-status';
  }
  
  // If PNR number is present, override to PNR status
  if (patterns.pnrNumber.test(query)) {
    intent = 'pnr-status';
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
        return "I couldn't find the live status for that train. Please check the train number and try again.";
      case 'schedule':
        return "I couldn't find the schedule for that train. Please verify the train number or name.";
      case 'pnr-status':
        return "I couldn't fetch the PNR status. Please ensure you've entered a valid 10-digit PNR number.";
      case 'trains-between':
        return "I couldn't find trains between those stations. Please check the station names and try again.";
      case 'station-info':
        return "I couldn't find information for that station. Please check the station name or code.";
      default:
        return "I'm sorry, I couldn't understand your request. Could you please rephrase it?";
    }
  }
  
  switch (intent) {
    case 'greeting':
      return "नमस्ते! 🙏 Welcome to **RailQuery** - Your AI-powered Indian Railway assistant.\n\nI can help you with:\n\n• **Live train status** - \"Where is train 12301?\"\n• **Train schedules** - \"Show schedule of Rajdhani Express\"\n• **PNR status** - \"Check PNR 1234567890\"\n• **Find trains** - \"Trains from Delhi to Mumbai\"\n• **Station info** - \"Arrivals at New Delhi\"\n• **Delay analysis** - \"Is Rajdhani usually on time?\"\n\nHow can I help you today?";
    
    case 'help':
      return "Here's what **RailQuery** can do for you:\n\n🚂 **Track Live Trains**\n\"Where is 12301?\" or \"Track Rajdhani Express\"\n\n📋 **Train Schedules**\n\"Schedule of train 12951\" or \"Shatabdi timetable\"\n\n🎫 **PNR Status**\n\"Check PNR 1234567890\"\n\n🔍 **Find Trains**\n\"Trains from Mumbai to Delhi tomorrow\"\n\n🏛️ **Station Info**\n\"Arrivals at NDLS\" or \"Trains at New Delhi\"\n\n📊 **Delay Analysis**\n\"Delay analysis of 12301\" or \"Is train 12951 usually on time?\"\n\nJust type your question naturally!";
    
    case 'live-status':
      return "Here's the live status:";
    
    case 'schedule':
      return "Here's the train schedule:";
    
    case 'pnr-status':
      return "Here's your PNR status:";
    
    case 'trains-between':
      return "I found these trains:";
    
    case 'station-info':
      return "Here's the station information:";
    
    default:
      return "I'm not sure what you're looking for. You can ask me about:\n• Live train status\n• Train schedules\n• PNR status\n• Trains between stations\n• Station arrivals/departures\n• Delay analysis";
  }
}

export function getFollowUpSuggestions(intent: QueryIntent): string[] {
  switch (intent) {
    case 'live-status':
      return [
        "Show full route",
        "Schedule of this train",
        "Delay analysis"
      ];
    case 'schedule':
      return [
        "Track this train live",
        "Find similar trains",
        "Delay analysis"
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
