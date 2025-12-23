/**
 * RailQuery Train API Service
 * Handles API calls to the backend
 */

import { ParsedQuery, LiveStatus, TrainSchedule, PNRStatus, StationInfo, SearchResult, Train, Station, TrainClass, StationStop } from '@/types/train';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Mock data for when backend is not available
// NOTE: This is DEMO data only. For real data, integrate with paid APIs or official sources.
const mockTrains: Train[] = [
  {
    trainNumber: '12301',
    trainName: 'Howrah Rajdhani Express',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'HWH', name: 'Howrah Junction' },
    departureTime: '16:55',
    arrivalTime: '09:55',
    duration: '17:00',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 4500 },
      { code: '2A', name: 'AC 2-Tier', available: true, fare: 2700 },
      { code: '3A', name: 'AC 3-Tier', available: true, fare: 1900 },
    ],
  },
  {
    trainNumber: '12951',
    trainName: 'Mumbai Rajdhani Express',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BCT', name: 'Mumbai Central' },
    departureTime: '16:25',
    arrivalTime: '08:35',
    duration: '16:10',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 4200 },
      { code: '2A', name: 'AC 2-Tier', available: true, fare: 2500 },
      { code: '3A', name: 'AC 3-Tier', available: true, fare: 1800 },
    ],
  },
  {
    trainNumber: '22435',
    trainName: 'Vande Bharat Express',
    trainType: 'Vande Bharat',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BSB', name: 'Varanasi Junction' },
    departureTime: '06:00',
    arrivalTime: '14:00',
    duration: '08:00',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: 'EC', name: 'Executive Chair', available: true, fare: 2500 },
      { code: 'CC', name: 'AC Chair Car', available: true, fare: 1500 },
    ],
  },
  {
    trainNumber: '12581',
    trainName: 'Shri Ganganagar - Jammu Tawi Express',
    trainType: 'Superfast',
    source: { code: 'SGNR', name: 'Shri Ganganagar' },
    destination: { code: 'JAT', name: 'Jammu Tawi' },
    departureTime: '16:30',
    arrivalTime: '06:45',
    duration: '14:15',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '2A', name: 'AC 2-Tier', available: true, fare: 1800 },
      { code: '3A', name: 'AC 3-Tier', available: true, fare: 1200 },
      { code: 'SL', name: 'Sleeper', available: true, fare: 450 },
    ],
  },
  {
    trainNumber: '12002',
    trainName: 'Bhopal Shatabdi Express',
    trainType: 'Shatabdi',
    source: { code: 'BPL', name: 'Bhopal Junction' },
    destination: { code: 'NDLS', name: 'New Delhi' },
    departureTime: '14:30',
    arrivalTime: '22:25',
    duration: '07:55',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    classes: [
      { code: 'EC', name: 'Executive Chair', available: true, fare: 2100 },
      { code: 'CC', name: 'AC Chair Car', available: true, fare: 1100 },
    ],
  },
  {
    trainNumber: '12627',
    trainName: 'Karnataka Express',
    trainType: 'Superfast',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'SBC', name: 'KSR Bengaluru' },
    departureTime: '21:15',
    arrivalTime: '06:40',
    duration: '33:25',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 5800 },
      { code: '2A', name: 'AC 2-Tier', available: true, fare: 3400 },
      { code: '3A', name: 'AC 3-Tier', available: true, fare: 2400 },
      { code: 'SL', name: 'Sleeper', available: true, fare: 900 },
    ],
  },
  {
    trainNumber: '12259',
    trainName: 'Sealdah Duronto Express',
    trainType: 'Duronto',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'SDAH', name: 'Sealdah' },
    departureTime: '20:30',
    arrivalTime: '11:55',
    duration: '15:25',
    runningDays: ['Mon', 'Wed', 'Fri'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 4100 },
      { code: '2A', name: 'AC 2-Tier', available: true, fare: 2400 },
      { code: '3A', name: 'AC 3-Tier', available: true, fare: 1700 },
    ],
  },
  {
    trainNumber: '12309',
    trainName: 'Rajendra Nagar Rajdhani',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'RJPB', name: 'Rajendra Nagar Terminal' },
    departureTime: '17:15',
    arrivalTime: '07:30',
    duration: '14:15',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 3800 },
      { code: '2A', name: 'AC 2-Tier', available: true, fare: 2300 },
      { code: '3A', name: 'AC 3-Tier', available: true, fare: 1600 },
    ],
  },
];

export function getSuggestedQueries(): string[] {
  return [
    "Where is train 12301?",
    "Trains from Delhi to Mumbai",
    "Schedule of Rajdhani Express",
    "Check PNR 1234567890",
    "Arrivals at New Delhi",
  ];
}

export async function processQuery(parsedQuery: ParsedQuery): Promise<{
  success: boolean;
  message?: string;
  data?: LiveStatus | TrainSchedule | PNRStatus | StationInfo | SearchResult;
}> {
  try {
    // First, try to call the backend API
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ message: parsedQuery.originalQuery }),
    });

    if (response.ok) {
      const data = await response.json();
      return {
        success: true,
        data: transformBackendResponse(data, parsedQuery.intent),
      };
    }
  } catch (error) {
    console.log('Backend not available, using mock data');
  }

  // Fallback to mock data
  return processQueryMock(parsedQuery);
}

function transformBackendResponse(data: any, intent: string): any {
  // Transform backend response based on intent
  return data.data || data;
}

async function processQueryMock(parsedQuery: ParsedQuery): Promise<{
  success: boolean;
  message?: string;
  data?: LiveStatus | TrainSchedule | PNRStatus | StationInfo | SearchResult;
}> {
  const { intent, entities } = parsedQuery;

  switch (intent) {
    case 'live-status':
      return getMockLiveStatus(entities.trainNumber || entities.trainName);
    case 'schedule':
      return getMockSchedule(entities.trainNumber || entities.trainName);
    case 'pnr-status':
      return getMockPNRStatus(entities.pnrNumber);
    case 'trains-between':
      return getMockTrainsBetween(entities.sourceStation, entities.destinationStation);
    case 'station-info':
      return getMockStationInfo(entities.stationCode);
    default:
      return { success: false, message: 'I couldn\'t understand your query. Please try again.' };
  }
}

function getMockLiveStatus(trainIdentifier?: string): { success: boolean; data?: LiveStatus; message?: string } {
  const train = mockTrains.find(
    t => t.trainNumber === trainIdentifier || 
    t.trainName.toLowerCase().includes((trainIdentifier || '').toLowerCase())
  );
  
  // If train not found, return error instead of default data
  if (!train) {
    return { 
      success: false, 
      message: `Train ${trainIdentifier} not found in our database. This is a demo with limited train data. For real-time status, please check NTES (enquiry.indianrail.gov.in).`
    };
  }

  const mockStatus: LiveStatus = {
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    currentStation: { code: 'CNB', name: 'Kanpur Central' },
    lastStation: { code: 'AGC', name: 'Agra Cantt' },
    nextStation: { code: 'ALD', name: 'Prayagraj' },
    delay: 15,
    status: 'delayed',
    lastUpdated: new Date().toISOString(),
    expectedArrival: '23:10',
    scheduledArrival: '22:55',
    position: { lat: 26.4499, lng: 80.3319 },
    route: [
      {
        station: { code: 'NDLS', name: 'New Delhi' },
        scheduledArrival: '',
        scheduledDeparture: '16:55',
        actualDeparture: '16:55',
        delay: 0,
        platform: 1,
        distance: 0,
        status: 'departed',
        dayNumber: 1,
      },
      {
        station: { code: 'CNB', name: 'Kanpur Central' },
        scheduledArrival: '22:38',
        scheduledDeparture: '22:43',
        delay: 15,
        platform: 3,
        distance: 440,
        status: 'current',
        dayNumber: 1,
      },
      {
        station: { code: 'HWH', name: 'Howrah Junction' },
        scheduledArrival: '09:55',
        scheduledDeparture: '',
        delay: 0,
        distance: 1447,
        status: 'upcoming',
        dayNumber: 2,
      },
    ],
  };

  return { success: true, data: mockStatus };
}

function getMockSchedule(trainIdentifier?: string): { success: boolean; data?: TrainSchedule; message?: string } {
  const train = mockTrains.find(
    t => t.trainNumber === trainIdentifier || 
    t.trainName.toLowerCase().includes((trainIdentifier || '').toLowerCase())
  );
  
  // If train not found, return error
  if (!train) {
    return { 
      success: false, 
      message: `Train ${trainIdentifier} not found. This demo has limited data. Check NTES for complete info.`
    };
  }

  const mockSchedule: TrainSchedule = {
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    totalDistance: 1447,
    runningDays: train.runningDays,
    stations: [
      {
        station: { code: 'NDLS', name: 'New Delhi' },
        scheduledArrival: '--',
        scheduledDeparture: '16:55',
        delay: 0,
        platform: 1,
        distance: 0,
        status: 'upcoming',
        dayNumber: 1,
      },
      {
        station: { code: 'CNB', name: 'Kanpur Central' },
        scheduledArrival: '22:38',
        scheduledDeparture: '22:43',
        delay: 0,
        platform: 3,
        distance: 440,
        status: 'upcoming',
        dayNumber: 1,
      },
      {
        station: { code: 'ALD', name: 'Prayagraj Junction' },
        scheduledArrival: '00:35',
        scheduledDeparture: '00:40',
        delay: 0,
        platform: 5,
        distance: 634,
        status: 'upcoming',
        dayNumber: 2,
      },
      {
        station: { code: 'HWH', name: 'Howrah Junction' },
        scheduledArrival: '09:55',
        scheduledDeparture: '--',
        delay: 0,
        platform: 9,
        distance: 1447,
        status: 'upcoming',
        dayNumber: 2,
      },
    ],
  };

  return { success: true, data: mockSchedule };
}

function getMockPNRStatus(pnrNumber?: string): { success: boolean; data?: PNRStatus } {
  const mockPNR: PNRStatus = {
    pnrNumber: pnrNumber || '1234567890',
    trainNumber: '12301',
    trainName: 'Howrah Rajdhani Express',
    boardingStation: { code: 'NDLS', name: 'New Delhi' },
    destinationStation: { code: 'HWH', name: 'Howrah Junction' },
    journeyDate: '2025-01-15',
    bookingClass: '3A',
    chartStatus: 'not-prepared',
    passengers: [
      {
        number: 1,
        bookingStatus: 'CNF/B1/23',
        currentStatus: 'CNF/B1/23',
        coach: 'B1',
        berth: 23,
        berthType: 'LB',
      },
      {
        number: 2,
        bookingStatus: 'CNF/B1/24',
        currentStatus: 'CNF/B1/24',
        coach: 'B1',
        berth: 24,
        berthType: 'MB',
      },
    ],
  };

  return { success: true, data: mockPNR };
}

function getMockTrainsBetween(source?: string, destination?: string): { success: boolean; data?: SearchResult } {
  const sourceStation = source?.toLowerCase() || 'delhi';
  const destStation = destination?.toLowerCase() || 'mumbai';

  // Filter trains that match the route (simplified)
  const matchingTrains = mockTrains.filter(train => {
    const sourceName = train.source.name.toLowerCase();
    const destName = train.destination.name.toLowerCase();
    return (
      (sourceName.includes(sourceStation) || sourceStation.includes(sourceName.split(' ')[0])) &&
      (destName.includes(destStation) || destStation.includes(destName.split(' ')[0]))
    );
  });

  // If no matches, return all mock trains
  const trains = matchingTrains.length > 0 ? matchingTrains : mockTrains;

  const result: SearchResult = {
    trains,
    date: new Date().toISOString().split('T')[0],
    source: source || 'Delhi',
    destination: destination || 'Mumbai',
  };

  return { success: true, data: result };
}

function getMockStationInfo(stationCode?: string): { success: boolean; data?: StationInfo } {
  const mockStationInfo: StationInfo = {
    station: {
      code: stationCode || 'NDLS',
      name: stationCode === 'BCT' ? 'Mumbai Central' : 'New Delhi',
      state: stationCode === 'BCT' ? 'Maharashtra' : 'Delhi',
    },
    arrivals: [
      {
        trainNumber: '12302',
        trainName: 'Howrah Rajdhani Express',
        from: { code: 'HWH', name: 'Howrah Junction' },
        scheduledArrival: '10:00',
        expectedArrival: '10:15',
        delay: 15,
        platform: 5,
        status: 'delayed',
      },
      {
        trainNumber: '12952',
        trainName: 'Mumbai Rajdhani Express',
        from: { code: 'BCT', name: 'Mumbai Central' },
        scheduledArrival: '08:35',
        expectedArrival: '08:35',
        delay: 0,
        platform: 3,
        status: 'on-time',
      },
    ],
    departures: [
      {
        trainNumber: '12301',
        trainName: 'Howrah Rajdhani Express',
        to: { code: 'HWH', name: 'Howrah Junction' },
        scheduledDeparture: '16:55',
        expectedDeparture: '16:55',
        delay: 0,
        platform: 1,
        status: 'on-time',
      },
      {
        trainNumber: '12951',
        trainName: 'Mumbai Rajdhani Express',
        to: { code: 'BCT', name: 'Mumbai Central' },
        scheduledDeparture: '16:25',
        expectedDeparture: '16:25',
        delay: 0,
        platform: 2,
        status: 'on-time',
      },
    ],
  };

  return { success: true, data: mockStationInfo };
}

// Direct API functions for specific features
export async function fetchLiveStatus(trainNumber: string): Promise<LiveStatus | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/status/live/${trainNumber}`);
    if (response.ok) {
      const data = await response.json();
      return data.data;
    }
  } catch (error) {
    console.log('Using mock live status');
  }
  const result = getMockLiveStatus(trainNumber);
  return result.data || null;
}

export async function fetchTrainSchedule(trainNumber: string): Promise<TrainSchedule | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/trains/${trainNumber}/timetable`);
    if (response.ok) {
      const data = await response.json();
      return data.data;
    }
  } catch (error) {
    console.log('Using mock schedule');
  }
  const result = getMockSchedule(trainNumber);
  return result.data || null;
}

export async function searchTrains(source: string, destination: string): Promise<Train[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/trains/between/${source}/${destination}`);
    if (response.ok) {
      const data = await response.json();
      return data.trains || [];
    }
  } catch (error) {
    console.log('Using mock train search');
  }
  const result = getMockTrainsBetween(source, destination);
  return result.data?.trains || [];
}
