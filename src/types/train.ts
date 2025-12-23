export interface Train {
  trainNumber: string;
  trainName: string;
  trainType: 'Rajdhani' | 'Shatabdi' | 'Duronto' | 'Express' | 'Superfast' | 'Mail' | 'Local' | 'Vande Bharat';
  source: Station;
  destination: Station;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  runningDays: string[];
  classes: TrainClass[];
}

export interface Station {
  code: string;
  name: string;
  state?: string;
}

export interface TrainClass {
  code: string;
  name: string;
  available: boolean;
  fare?: number;
}

export interface LiveStatus {
  trainNumber: string;
  trainName: string;
  currentStation: Station;
  lastStation: Station;
  nextStation: Station;
  delay: number; // in minutes, negative means early
  status: 'on-time' | 'delayed' | 'early' | 'cancelled' | 'diverted';
  lastUpdated: string;
  expectedArrival: string;
  scheduledArrival: string;
  position: {
    lat: number;
    lng: number;
  };
  route: StationStop[];
}

export interface StationStop {
  station: Station;
  scheduledArrival: string;
  scheduledDeparture: string;
  actualArrival?: string;
  actualDeparture?: string;
  delay: number;
  platform?: number;
  distance: number; // km from source
  status: 'departed' | 'arrived' | 'upcoming' | 'current';
  dayNumber: number;
}

export interface PNRStatus {
  pnrNumber: string;
  trainNumber: string;
  trainName: string;
  boardingStation: Station;
  destinationStation: Station;
  journeyDate: string;
  bookingClass: string;
  chartStatus: 'prepared' | 'not-prepared';
  passengers: PassengerStatus[];
}

export interface PassengerStatus {
  number: number;
  bookingStatus: string;
  currentStatus: string;
  coach?: string;
  berth?: number;
  berthType?: 'LB' | 'MB' | 'UB' | 'SL' | 'SU' | 'Window' | 'Aisle';
}

export interface TrainSchedule {
  trainNumber: string;
  trainName: string;
  stations: StationStop[];
  totalDistance: number;
  runningDays: string[];
}

export interface SearchResult {
  trains: Train[];
  date?: string;
  source: Station | string;
  destination: Station | string;
}

export interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  data?: {
    type: 'live-status' | 'schedule' | 'pnr' | 'search' | 'station-info';
    payload: LiveStatus | TrainSchedule | PNRStatus | SearchResult | StationInfo;
  };
}

export interface StationInfo {
  station: Station;
  arrivals: TrainArrival[];
  departures: TrainDeparture[];
}

export interface TrainArrival {
  trainNumber: string;
  trainName: string;
  from: Station;
  scheduledArrival: string;
  expectedArrival: string;
  delay: number;
  platform?: number;
  status: 'on-time' | 'delayed' | 'arrived';
}

export interface TrainDeparture {
  trainNumber: string;
  trainName: string;
  to: Station;
  scheduledDeparture: string;
  expectedDeparture: string;
  delay: number;
  platform?: number;
  status: 'on-time' | 'delayed' | 'departed';
}

export type QueryIntent = 
  | 'live-status'
  | 'schedule'
  | 'pnr-status'
  | 'trains-between'
  | 'station-info'
  | 'greeting'
  | 'help'
  | 'unknown';

export interface ParsedQuery {
  intent: QueryIntent;
  entities: {
    trainNumber?: string;
    trainName?: string;
    pnrNumber?: string;
    sourceStation?: string;
    destinationStation?: string;
    date?: string;
    stationCode?: string;
  };
  originalQuery: string;
}

