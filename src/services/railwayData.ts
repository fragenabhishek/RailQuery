/**
 * RailQuery - Railway Data Service
 * Loads and provides access to 5,200+ trains and 8,900+ stations
 * Data Source: DataMeet Indian Railways (Open Source)
 * https://github.com/datameet/railways
 */

import trainsData from '@/data/railway/trains.json';
import stationsData from '@/data/railway/stations.json';
import { Train, Station, TrainClass } from '@/types/train';

// Types for raw data from DataMeet
interface RawTrainFeature {
  type: string;
  geometry: {
    type: string;
    coordinates: number[][];
  };
  properties: {
    number: string;
    name: string;
    type: string;
    zone: string;
    from_station_code: string;
    from_station_name: string;
    to_station_code: string;
    to_station_name: string;
    departure: string;
    arrival: string;
    duration_h: number;
    duration_m: number;
    distance: number;
    first_ac: number;
    second_ac: number;
    third_ac: number;
    sleeper: number;
    chair_car: number;
    first_class: number;
    classes: string;
    return_train: string;
  };
}

interface RawStationFeature {
  type: string;
  geometry: {
    type: string;
    coordinates: number[];
  };
  properties: {
    code: string;
    name: string;
    state: string | null;
    zone: string | null;
    address: string | null;
  };
}

interface GeoJSON<T> {
  type: string;
  features: T[];
}

// Type assertions for imported data
const trains = (trainsData as GeoJSON<RawTrainFeature>).features;
const stations = (stationsData as GeoJSON<RawStationFeature>).features;

// Cache for quick lookup
const trainsByNumber = new Map<string, RawTrainFeature>();
const stationsByCode = new Map<string, RawStationFeature>();

// Initialize caches
trains.forEach(train => {
  trainsByNumber.set(train.properties.number, train);
});

stations.forEach(station => {
  if (station.properties.code && !station.properties.code.startsWith('XX-')) {
    stationsByCode.set(station.properties.code.toUpperCase(), station);
  }
});

/**
 * Convert raw train data to our Train type
 */
function mapToTrain(raw: RawTrainFeature): Train {
  const props = raw.properties;
  
  // Build classes array
  const classes: TrainClass[] = [];
  if (props.first_ac) classes.push({ code: '1A', name: 'First AC', available: true });
  if (props.second_ac) classes.push({ code: '2A', name: 'AC 2-Tier', available: true });
  if (props.third_ac) classes.push({ code: '3A', name: 'AC 3-Tier', available: true });
  if (props.sleeper) classes.push({ code: 'SL', name: 'Sleeper', available: true });
  if (props.chair_car) classes.push({ code: 'CC', name: 'AC Chair Car', available: true });
  if (props.first_class) classes.push({ code: 'FC', name: 'First Class', available: true });
  
  // If no classes specified, add general
  if (classes.length === 0) {
    classes.push({ code: 'GN', name: 'General', available: true });
  }

  // Map train type
  const trainTypeMap: Record<string, Train['trainType']> = {
    'RAJ': 'Rajdhani',
    'SHTB': 'Shatabdi',
    'DUR': 'Duronto',
    'SF': 'Superfast',
    'EXP': 'Express',
    'MAIL': 'Mail',
    'LOCAL': 'Local',
    'DEMU': 'Local',
    'MEMU': 'Local',
    'VB': 'Vande Bharat',
  };

  const trainType = trainTypeMap[props.type] || 'Express';

  // Format duration
  const duration = `${props.duration_h}h ${props.duration_m}m`;

  // Format time (remove seconds)
  const formatTime = (time: string) => time?.substring(0, 5) || '00:00';

  return {
    trainNumber: props.number,
    trainName: props.name,
    trainType,
    source: {
      code: props.from_station_code,
      name: props.from_station_name,
    },
    destination: {
      code: props.to_station_code,
      name: props.to_station_name,
    },
    departureTime: formatTime(props.departure),
    arrivalTime: formatTime(props.arrival),
    duration,
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], // Not in data, assume daily
    classes,
  };
}

/**
 * Get train by number
 */
export function getTrainByNumber(trainNumber: string): Train | null {
  const raw = trainsByNumber.get(trainNumber);
  if (!raw) return null;
  return mapToTrain(raw);
}

/**
 * Search trains by name (partial match)
 */
export function searchTrainsByName(query: string, limit = 20): Train[] {
  const normalizedQuery = query.toLowerCase();
  const results: Train[] = [];
  
  for (const train of trains) {
    if (train.properties.name.toLowerCase().includes(normalizedQuery)) {
      results.push(mapToTrain(train));
      if (results.length >= limit) break;
    }
  }
  
  return results;
}

/**
 * Get trains between two stations
 */
export function getTrainsBetweenStations(
  sourceCode: string,
  destCode: string,
  limit = 50
): Train[] {
  const source = sourceCode.toUpperCase();
  const dest = destCode.toUpperCase();
  const results: Train[] = [];
  
  for (const train of trains) {
    const props = train.properties;
    if (
      props.from_station_code.toUpperCase() === source &&
      props.to_station_code.toUpperCase() === dest
    ) {
      results.push(mapToTrain(train));
      if (results.length >= limit) break;
    }
  }
  
  // Also search by station name if code search returns empty
  if (results.length === 0) {
    const sourceNorm = sourceCode.toLowerCase();
    const destNorm = destCode.toLowerCase();
    
    for (const train of trains) {
      const props = train.properties;
      if (
        props.from_station_name.toLowerCase().includes(sourceNorm) &&
        props.to_station_name.toLowerCase().includes(destNorm)
      ) {
        results.push(mapToTrain(train));
        if (results.length >= limit) break;
      }
    }
  }
  
  return results;
}

/**
 * Get station by code
 */
export function getStationByCode(code: string): Station | null {
  const raw = stationsByCode.get(code.toUpperCase());
  if (!raw) return null;
  
  return {
    code: raw.properties.code,
    name: raw.properties.name,
    state: raw.properties.state || undefined,
  };
}

/**
 * Search stations by name or code
 */
export function searchStations(query: string, limit = 20): Station[] {
  const normalizedQuery = query.toLowerCase();
  const results: Station[] = [];
  
  for (const station of stations) {
    const props = station.properties;
    if (props.code.startsWith('XX-')) continue; // Skip invalid entries
    
    if (
      props.code.toLowerCase().includes(normalizedQuery) ||
      props.name.toLowerCase().includes(normalizedQuery)
    ) {
      results.push({
        code: props.code,
        name: props.name,
        state: props.state || undefined,
      });
      if (results.length >= limit) break;
    }
  }
  
  return results;
}

/**
 * Get route coordinates for a train (for map visualization)
 */
export function getTrainRouteCoordinates(trainNumber: string): number[][] | null {
  const raw = trainsByNumber.get(trainNumber);
  if (!raw || !raw.geometry?.coordinates) return null;
  return raw.geometry.coordinates;
}

/**
 * Get all trains at a station
 */
export function getTrainsAtStation(stationCode: string, limit = 50): { departures: Train[]; arrivals: Train[] } {
  const code = stationCode.toUpperCase();
  const departures: Train[] = [];
  const arrivals: Train[] = [];
  
  for (const train of trains) {
    const props = train.properties;
    
    if (props.from_station_code.toUpperCase() === code && departures.length < limit) {
      departures.push(mapToTrain(train));
    }
    
    if (props.to_station_code.toUpperCase() === code && arrivals.length < limit) {
      arrivals.push(mapToTrain(train));
    }
    
    if (departures.length >= limit && arrivals.length >= limit) break;
  }
  
  return { departures, arrivals };
}

/**
 * Get total counts
 */
export function getDataStats() {
  return {
    totalTrains: trains.length,
    totalStations: stationsByCode.size,
    dataSource: 'DataMeet Indian Railways (Open Source)',
    lastUpdated: '2023', // Approximate
  };
}

/**
 * Get popular trains (Rajdhani, Shatabdi, Duronto, Vande Bharat)
 */
export function getPopularTrains(limit = 20): Train[] {
  const popularTypes = ['RAJ', 'SHTB', 'DUR', 'VB', 'SF'];
  const results: Train[] = [];
  
  for (const train of trains) {
    if (popularTypes.includes(train.properties.type)) {
      results.push(mapToTrain(train));
      if (results.length >= limit) break;
    }
  }
  
  return results;
}

// Export stats for debugging
console.log(`[RailQuery] Loaded ${trains.length} trains and ${stationsByCode.size} stations`);

