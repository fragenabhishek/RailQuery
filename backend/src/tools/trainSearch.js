/**
 * Train Search Tool
 * Provides various train search capabilities
 */

import {
  trains,
  findTrainByNumber,
  findTrainsByName,
  findTrainsBetweenStations,
  getTrainsByType,
  getTrainsRunningOnDay
} from '../data/index.js';
import { findStation, stations } from '../data/index.js';

/**
 * Search trains with multiple criteria
 */
export function searchTrains(params) {
  const { source, destination, trainNumber, trainName, trainType, day } = params;
  
  let results = [...trains];

  // Filter by train number
  if (trainNumber) {
    const train = findTrainByNumber(trainNumber);
    if (train) {
      return formatTrainResults([train], 'TRAIN_NUMBER_SEARCH');
    }
    return {
      success: false,
      message: `कृपया ध्यान दें: Train number ${trainNumber} not found in our database.`,
      code: 'TRAIN_NOT_FOUND'
    };
  }

  // Filter by train name
  if (trainName) {
    results = findTrainsByName(trainName);
    if (results.length === 0) {
      return {
        success: false,
        message: `कृपया ध्यान दें: No trains found with name "${trainName}".`,
        code: 'NO_TRAINS_FOUND'
      };
    }
    return formatTrainResults(results, 'TRAIN_NAME_SEARCH');
  }

  // Filter by source and destination
  if (source && destination) {
    const srcStation = findStation(source);
    const destStation = findStation(destination);

    if (!srcStation) {
      return {
        success: false,
        message: `कृपया ध्यान दें: Source station "${source}" not found.`,
        code: 'STATION_NOT_FOUND',
        suggestion: getSuggestions(source)
      };
    }

    if (!destStation) {
      return {
        success: false,
        message: `कृपया ध्यान दें: Destination station "${destination}" not found.`,
        code: 'STATION_NOT_FOUND',
        suggestion: getSuggestions(destination)
      };
    }

    results = findTrainsBetweenStations(srcStation.code, destStation.code);
    
    if (results.length === 0) {
      return {
        success: false,
        message: `कोई सीधी ट्रेन नहीं: No direct trains found from ${srcStation.name} to ${destStation.name}.`,
        code: 'NO_DIRECT_TRAINS',
        suggestion: 'Please check for connecting trains or alternative routes.'
      };
    }

    return formatTrainResults(results, 'ROUTE_SEARCH', {
      from: srcStation,
      to: destStation
    });
  }

  // Filter by train type
  if (trainType) {
    results = getTrainsByType(trainType);
    if (results.length === 0) {
      return {
        success: false,
        message: `No ${trainType} trains found.`,
        code: 'NO_TRAINS_FOUND'
      };
    }
    return formatTrainResults(results, 'TYPE_SEARCH');
  }

  // Filter by running day
  if (day) {
    const dayNum = getDayNumber(day);
    if (dayNum) {
      results = getTrainsRunningOnDay(dayNum);
      return formatTrainResults(results, 'DAY_SEARCH', { day });
    }
  }

  // Return all trains if no filter
  return formatTrainResults(results.slice(0, 20), 'ALL_TRAINS');
}

/**
 * Format train results in railway counter style
 */
function formatTrainResults(trainList, searchType, metadata = {}) {
  const formattedTrains = trainList.map(train => ({
    trainNumber: train.number,
    trainName: train.name,
    type: train.type,
    source: {
      code: train.source,
      name: findStation(train.source)?.name || train.source
    },
    destination: {
      code: train.destination,
      name: findStation(train.destination)?.name || train.destination
    },
    departure: train.departure,
    arrival: train.arrival,
    duration: train.duration,
    distance: `${train.distance} km`,
    runningDays: formatRunningDays(train.runDays),
    classes: train.classes.join(', '),
    avgSpeed: `${train.avgSpeed} km/hr`,
    pantry: train.pantryAvailable ? 'Available' : 'Not Available',
    zone: train.zone
  }));

  return {
    success: true,
    searchType,
    totalFound: formattedTrains.length,
    message: generateCounterMessage(searchType, formattedTrains.length, metadata),
    trains: formattedTrains,
    metadata
  };
}

/**
 * Generate railway counter style message
 */
function generateCounterMessage(searchType, count, metadata) {
  const messages = {
    'TRAIN_NUMBER_SEARCH': `✅ ट्रेन मिली। Train found in our records.`,
    'TRAIN_NAME_SEARCH': `📋 ${count} train(s) found matching your search.`,
    'ROUTE_SEARCH': `🚂 ${count} direct train(s) available from ${metadata.from?.name} to ${metadata.to?.name}.`,
    'TYPE_SEARCH': `📊 ${count} train(s) of this category found.`,
    'DAY_SEARCH': `📅 ${count} train(s) running on ${metadata.day}.`,
    'ALL_TRAINS': `📋 Showing ${count} popular trains. Use filters for specific search.`
  };
  return messages[searchType] || `Found ${count} train(s).`;
}

/**
 * Get station suggestions for typos
 */
function getSuggestions(query) {
  const q = query.toLowerCase();
  const suggestions = stations
    .filter(s => 
      s.code.toLowerCase().includes(q.slice(0, 2)) ||
      s.name.toLowerCase().includes(q.slice(0, 3))
    )
    .slice(0, 5)
    .map(s => ({ code: s.code, name: s.name }));
  
  return suggestions.length > 0 ? suggestions : null;
}

/**
 * Format running days
 */
function formatRunningDays(days) {
  if (days.length === 7) return 'Daily';
  const dayNames = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(d => dayNames[d]).join(', ');
}

/**
 * Convert day name to number
 */
function getDayNumber(day) {
  const dayMap = {
    'monday': 1, 'mon': 1,
    'tuesday': 2, 'tue': 2,
    'wednesday': 3, 'wed': 3,
    'thursday': 4, 'thu': 4,
    'friday': 5, 'fri': 5,
    'saturday': 6, 'sat': 6,
    'sunday': 7, 'sun': 7
  };
  return dayMap[day.toLowerCase()] || null;
}

export default { searchTrains };

