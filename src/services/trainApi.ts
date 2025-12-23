/**
 * RailQuery Train API Service
 * Now powered by 5,200+ real trains and 8,900+ stations!
 * Data Source: DataMeet Indian Railways (Open Source)
 */

import { ParsedQuery, LiveStatus, TrainSchedule, PNRStatus, StationInfo, SearchResult, Train, Station, StationStop } from '@/types/train';
import * as railwayData from './railwayData';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Session management for chat context
let sessionId: string | null = null;

function getSessionId(): string {
  if (typeof window === 'undefined') return 'server-session';
  
  if (!sessionId) {
    sessionId = localStorage.getItem('railquery_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('railquery_session_id', sessionId);
    }
  }
  return sessionId;
}

// Recent searches management
const MAX_RECENT_SEARCHES = 10;

export function getRecentSearches(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const searches = localStorage.getItem('railquery_recent_searches');
    return searches ? JSON.parse(searches) : [];
  } catch {
    return [];
  }
}

export function addRecentSearch(query: string): void {
  if (typeof window === 'undefined') return;
  try {
    const searches = getRecentSearches();
    // Remove if already exists (to move to top)
    const filtered = searches.filter(s => s.toLowerCase() !== query.toLowerCase());
    // Add to beginning
    filtered.unshift(query);
    // Keep only last N
    const trimmed = filtered.slice(0, MAX_RECENT_SEARCHES);
    localStorage.setItem('railquery_recent_searches', JSON.stringify(trimmed));
  } catch {
    // Ignore localStorage errors
  }
}

export function clearRecentSearches(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('railquery_recent_searches');
}

// Popular trains (most searched in India)
export function getPopularTrains(): { number: string; name: string }[] {
  return [
    { number: '12301', name: 'Howrah Rajdhani' },
    { number: '12302', name: 'New Delhi Rajdhani' },
    { number: '12951', name: 'Mumbai Rajdhani' },
    { number: '12952', name: 'Delhi Rajdhani' },
    { number: '12259', name: 'Sealdah Duronto' },
    { number: '12001', name: 'Bhopal Shatabdi' },
    { number: '12002', name: 'New Delhi Shatabdi' },
    { number: '22691', name: 'Rajdhani Express' },
    { number: '12309', name: 'Rajdhani Express' },
    { number: '12381', name: 'Poorva Express' },
  ];
}

export function getSuggestedQueries(): string[] {
  return [
    "Where is train 12301?",
    "Trains from Delhi to Mumbai",
    "Schedule of Rajdhani Express",
    "Search train 12581",
    "Arrivals at New Delhi",
  ];
}

export async function processQuery(parsedQuery: ParsedQuery): Promise<{
  success: boolean;
  message?: string;
  data?: LiveStatus | TrainSchedule | PNRStatus | StationInfo | SearchResult;
  isTextResponse?: boolean;
}> {
  // Save to recent searches
  if (parsedQuery.originalQuery && parsedQuery.originalQuery.length > 3) {
    addRecentSearch(parsedQuery.originalQuery);
  }

  try {
    // First, try to call the backend API with session ID for context
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        message: parsedQuery.originalQuery,
        sessionId: getSessionId()  // Send session ID for chat context
      }),
    });

    if (response.ok) {
      const data = await response.json();
      
      // If response is from Gemini AI, return the text message directly
      if (data.source === 'gemini' || data.response?.source === 'gemini-ai') {
        const geminiMessage = data.response?.message || data.message || 'No response from AI';
        return {
          success: true,
          message: geminiMessage,
          isTextResponse: true,
        };
      }
      
      // Otherwise try to transform structured response
      return {
        success: true,
        data: transformBackendResponse(data, parsedQuery.intent),
      };
    }
  } catch (error) {
    console.log('Backend not available, using local railway data (5,200+ trains)');
  }

  // Fallback to local railway data
  return processQueryLocal(parsedQuery);
}

function transformBackendResponse(data: any, intent: string): any {
  return data.data || data;
}

/**
 * Process query using local railway database (5,200+ trains)
 */
async function processQueryLocal(parsedQuery: ParsedQuery): Promise<{
  success: boolean;
  message?: string;
  data?: LiveStatus | TrainSchedule | PNRStatus | StationInfo | SearchResult;
}> {
  const { intent, entities } = parsedQuery;

  switch (intent) {
    case 'live-status':
      return getLocalLiveStatus(entities.trainNumber || entities.trainName);
    case 'schedule':
      return getLocalSchedule(entities.trainNumber || entities.trainName);
    case 'pnr-status':
      return getMockPNRStatus(entities.pnrNumber);
    case 'trains-between':
      return getLocalTrainsBetween(entities.sourceStation, entities.destinationStation);
    case 'station-info':
      return getLocalStationInfo(entities.stationCode || entities.sourceStation);
    default:
      return { success: false, message: 'I couldn\'t understand your query. Please try again.' };
  }
}

/**
 * Get train info using real data from DataMeet database
 * Shows only verified schedule data - no fake live status
 */
function getLocalLiveStatus(trainIdentifier?: string): { success: boolean; data?: LiveStatus; message?: string } {
  if (!trainIdentifier) {
    return { success: false, message: 'Please provide a train number or name.' };
  }

  // First try by train number
  let train = railwayData.getTrainByNumber(trainIdentifier);
  
  // If not found, search by name
  if (!train) {
    const results = railwayData.searchTrainsByName(trainIdentifier, 1);
    train = results[0] || null;
  }

  if (!train) {
    return { 
      success: false, 
      message: `Train "${trainIdentifier}" not found in our database of 5,200+ trains. Please check the train number and try again.`
    };
  }

  // Return ONLY verified data - no fake delays or positions
  const trainInfo: LiveStatus = {
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    // Source and destination from real data
    lastStation: train.source,
    nextStation: train.destination,
    // Schedule times from real data
    scheduledArrival: train.arrivalTime,
    expectedArrival: train.arrivalTime,
    // No fake status - user should check NTES for live status
    status: 'unknown',
    delay: 0,
    lastUpdated: new Date().toISOString(),
    route: [
      {
        station: train.source,
        scheduledArrival: '--',
        scheduledDeparture: train.departureTime,
        status: 'upcoming',
        dayNumber: 1,
      },
      {
        station: train.destination,
        scheduledArrival: train.arrivalTime,
        scheduledDeparture: '--',
        status: 'upcoming',
        dayNumber: train.duration.includes('h') ? (parseInt(train.duration) > 24 ? 2 : 1) : 1,
      },
    ],
  };

  return { success: true, data: trainInfo };
}

/**
 * Get schedule using real train data
 */
function getLocalSchedule(trainIdentifier?: string): { success: boolean; data?: TrainSchedule; message?: string } {
  if (!trainIdentifier) {
    return { success: false, message: 'Please provide a train number or name.' };
  }

  let train = railwayData.getTrainByNumber(trainIdentifier);
  
  if (!train) {
    const results = railwayData.searchTrainsByName(trainIdentifier, 1);
    train = results[0] || null;
  }

  if (!train) {
    return { 
      success: false, 
      message: `Train "${trainIdentifier}" not found. We have 5,200+ trains in our database. Please verify the train number.`
    };
  }

  const schedule: TrainSchedule = {
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    totalDistance: 0, // Not available in basic data
    runningDays: train.runningDays,
    stations: [
      {
        station: train.source,
        scheduledArrival: '--',
        scheduledDeparture: train.departureTime,
        delay: 0,
        platform: 1,
        distance: 0,
        status: 'upcoming',
        dayNumber: 1,
      },
      {
        station: train.destination,
        scheduledArrival: train.arrivalTime,
        scheduledDeparture: '--',
        delay: 0,
        distance: 0,
        status: 'upcoming',
        dayNumber: train.duration.includes('h') ? (parseInt(train.duration) > 24 ? 2 : 1) : 1,
      },
    ],
  };

  return { success: true, data: schedule };
}

/**
 * Search trains between stations using real data
 */
function getLocalTrainsBetween(source?: string, destination?: string): { success: boolean; data?: SearchResult; message?: string } {
  if (!source || !destination) {
    return { 
      success: false, 
      message: 'Please provide both source and destination stations.' 
    };
  }

  // Try to find trains between stations
  let trains = railwayData.getTrainsBetweenStations(source, destination, 20);

  // If no direct trains found, show helpful message
  if (trains.length === 0) {
    // Try searching by partial names
    const sourceStations = railwayData.searchStations(source, 5);
    const destStations = railwayData.searchStations(destination, 5);

    if (sourceStations.length > 0 && destStations.length > 0) {
      // Try with station codes
      trains = railwayData.getTrainsBetweenStations(
        sourceStations[0].code,
        destStations[0].code,
        20
      );
    }
  }

  if (trains.length === 0) {
    return {
      success: true,
      data: {
        trains: [],
        date: new Date().toISOString().split('T')[0],
        source,
        destination,
      },
      message: `No direct trains found from ${source} to ${destination}. Try searching with station codes (e.g., NDLS for New Delhi, BCT for Mumbai Central).`
    };
  }

  return {
    success: true,
    data: {
      trains,
      date: new Date().toISOString().split('T')[0],
      source,
      destination,
    }
  };
}

/**
 * Get station info using real data
 */
function getLocalStationInfo(stationIdentifier?: string): { success: boolean; data?: StationInfo; message?: string } {
  if (!stationIdentifier) {
    return { success: false, message: 'Please provide a station code or name.' };
  }

  // Try to find station by code first
  let station = railwayData.getStationByCode(stationIdentifier);
  
  // If not found, search by name
  if (!station) {
    const results = railwayData.searchStations(stationIdentifier, 1);
    station = results[0] || null;
  }

  if (!station) {
    return { 
      success: false, 
      message: `Station "${stationIdentifier}" not found. We have 8,900+ stations. Try using station codes like NDLS, BCT, HWH.`
    };
  }

  // Get trains at this station
  const { departures, arrivals } = railwayData.getTrainsAtStation(station.code, 10);

  const stationInfo: StationInfo = {
    station,
    arrivals: arrivals.map(train => ({
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      from: train.source,
      scheduledArrival: train.arrivalTime,
      expectedArrival: train.arrivalTime,
      delay: 0,
      status: 'on-time' as const,
    })),
    departures: departures.map(train => ({
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      to: train.destination,
      scheduledDeparture: train.departureTime,
      expectedDeparture: train.departureTime,
      delay: 0,
      status: 'on-time' as const,
    })),
  };

  return { success: true, data: stationInfo };
}

/**
 * Mock PNR status (PNR data requires paid API)
 */
function getMockPNRStatus(pnrNumber?: string): { success: boolean; data?: PNRStatus; message?: string } {
  return {
    success: false,
    message: `PNR status requires real-time IRCTC data which is not freely available. Please check your PNR at: irctc.co.in or use the official IRCTC app.`
  };
}

// Direct API functions
export async function fetchLiveStatus(trainNumber: string): Promise<LiveStatus | null> {
  const result = getLocalLiveStatus(trainNumber);
  return result.data || null;
}

export async function fetchTrainSchedule(trainNumber: string): Promise<TrainSchedule | null> {
  const result = getLocalSchedule(trainNumber);
  return result.data || null;
}

export async function searchTrains(source: string, destination: string): Promise<Train[]> {
  const result = getLocalTrainsBetween(source, destination);
  return result.data?.trains || [];
}

export async function searchTrainsByName(query: string): Promise<Train[]> {
  return railwayData.searchTrainsByName(query, 20);
}

export async function searchStations(query: string): Promise<Station[]> {
  return railwayData.searchStations(query, 20);
}

export function getDataStats() {
  return railwayData.getDataStats();
}
