import { 
  Train, 
  Station, 
  LiveStatus, 
  PNRStatus, 
  TrainSchedule, 
  StationInfo,
  StationStop 
} from '@/types/train';

// Popular Indian Railway Stations
export const stations: Station[] = [
  { code: 'NDLS', name: 'New Delhi', state: 'Delhi' },
  { code: 'BCT', name: 'Mumbai Central', state: 'Maharashtra' },
  { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', state: 'Maharashtra' },
  { code: 'HWH', name: 'Howrah Junction', state: 'West Bengal' },
  { code: 'MAS', name: 'Chennai Central', state: 'Tamil Nadu' },
  { code: 'SBC', name: 'Bangalore City Junction', state: 'Karnataka' },
  { code: 'SC', name: 'Secunderabad Junction', state: 'Telangana' },
  { code: 'ADI', name: 'Ahmedabad Junction', state: 'Gujarat' },
  { code: 'JP', name: 'Jaipur Junction', state: 'Rajasthan' },
  { code: 'LKO', name: 'Lucknow Junction', state: 'Uttar Pradesh' },
  { code: 'PNBE', name: 'Patna Junction', state: 'Bihar' },
  { code: 'CNB', name: 'Kanpur Central', state: 'Uttar Pradesh' },
  { code: 'AGC', name: 'Agra Cantt', state: 'Uttar Pradesh' },
  { code: 'BPL', name: 'Bhopal Junction', state: 'Madhya Pradesh' },
  { code: 'NGP', name: 'Nagpur Junction', state: 'Maharashtra' },
  { code: 'PUNE', name: 'Pune Junction', state: 'Maharashtra' },
  { code: 'CDG', name: 'Chandigarh Junction', state: 'Chandigarh' },
  { code: 'GKP', name: 'Gorakhpur Junction', state: 'Uttar Pradesh' },
  { code: 'VSKP', name: 'Visakhapatnam Junction', state: 'Andhra Pradesh' },
  { code: 'TVC', name: 'Thiruvananthapuram Central', state: 'Kerala' },
];

// Popular Trains
export const trains: Train[] = [
  {
    trainNumber: '12301',
    trainName: 'Howrah Rajdhani Express',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'HWH', name: 'Howrah Junction' },
    departureTime: '16:55',
    arrivalTime: '09:55',
    duration: '17h 00m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 4500 },
      { code: '2A', name: 'Second AC', available: true, fare: 2700 },
      { code: '3A', name: 'Third AC', available: true, fare: 1900 },
    ]
  },
  {
    trainNumber: '12951',
    trainName: 'Mumbai Rajdhani Express',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BCT', name: 'Mumbai Central' },
    departureTime: '16:25',
    arrivalTime: '08:35',
    duration: '16h 10m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 4200 },
      { code: '2A', name: 'Second AC', available: true, fare: 2500 },
      { code: '3A', name: 'Third AC', available: true, fare: 1800 },
    ]
  },
  {
    trainNumber: '12002',
    trainName: 'Bhopal Shatabdi Express',
    trainType: 'Shatabdi',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BPL', name: 'Bhopal Junction' },
    departureTime: '06:15',
    arrivalTime: '14:00',
    duration: '7h 45m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    classes: [
      { code: 'CC', name: 'Chair Car', available: true, fare: 1200 },
      { code: 'EC', name: 'Executive Chair', available: true, fare: 2400 },
    ]
  },
  {
    trainNumber: '22436',
    trainName: 'Vande Bharat Express',
    trainType: 'Vande Bharat',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'VSKP', name: 'Varanasi' },
    departureTime: '06:00',
    arrivalTime: '14:00',
    duration: '8h 00m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: 'CC', name: 'Chair Car', available: true, fare: 1500 },
      { code: 'EC', name: 'Executive Chair', available: true, fare: 2800 },
    ]
  },
  {
    trainNumber: '12627',
    trainName: 'Karnataka Express',
    trainType: 'Superfast',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'SBC', name: 'Bangalore City Junction' },
    departureTime: '21:15',
    arrivalTime: '06:40',
    duration: '33h 25m',
    runningDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    classes: [
      { code: '1A', name: 'First AC', available: true, fare: 3800 },
      { code: '2A', name: 'Second AC', available: true, fare: 2200 },
      { code: '3A', name: 'Third AC', available: true, fare: 1500 },
      { code: 'SL', name: 'Sleeper', available: true, fare: 600 },
    ]
  },
];

// Mock Live Status Data
export function getMockLiveStatus(trainNumber: string): LiveStatus | null {
  const train = trains.find(t => t.trainNumber === trainNumber);
  if (!train) return null;

  const delays = [0, 5, 15, 30, -5, 45, 60, 0, 10, 20];
  const randomDelay = delays[Math.floor(Math.random() * delays.length)];
  
  const statuses: LiveStatus['status'][] = ['on-time', 'delayed', 'delayed', 'on-time', 'early'];
  const status = randomDelay > 0 ? 'delayed' : randomDelay < 0 ? 'early' : 'on-time';

  const route = generateMockRoute(train);
  const currentIndex = Math.floor(Math.random() * (route.length - 2)) + 1;

  return {
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    currentStation: route[currentIndex].station,
    lastStation: route[currentIndex - 1].station,
    nextStation: route[Math.min(currentIndex + 1, route.length - 1)].station,
    delay: randomDelay,
    status,
    lastUpdated: new Date().toISOString(),
    expectedArrival: addMinutesToTime(route[route.length - 1].scheduledArrival, randomDelay),
    scheduledArrival: route[route.length - 1].scheduledArrival,
    position: {
      lat: 28.6139 + (Math.random() - 0.5) * 5,
      lng: 77.2090 + (Math.random() - 0.5) * 5,
    },
    route: route.map((stop, index) => ({
      ...stop,
      status: index < currentIndex ? 'departed' : index === currentIndex ? 'current' : 'upcoming',
      delay: index <= currentIndex ? randomDelay : 0,
      actualArrival: index < currentIndex ? addMinutesToTime(stop.scheduledArrival, randomDelay) : undefined,
      actualDeparture: index < currentIndex ? addMinutesToTime(stop.scheduledDeparture, randomDelay) : undefined,
    })),
  };
}

function generateMockRoute(train: Train): StationStop[] {
  const intermediateStations = stations.slice(0, 8);
  const route: StationStop[] = [];
  
  route.push({
    station: train.source,
    scheduledArrival: '--',
    scheduledDeparture: train.departureTime,
    delay: 0,
    platform: Math.floor(Math.random() * 10) + 1,
    distance: 0,
    status: 'departed',
    dayNumber: 1,
  });

  // Add some intermediate stations
  const numStops = Math.floor(Math.random() * 4) + 3;
  for (let i = 0; i < numStops; i++) {
    const station = intermediateStations[i % intermediateStations.length];
    if (station.code !== train.source.code && station.code !== train.destination.code) {
      route.push({
        station,
        scheduledArrival: addMinutesToTime(train.departureTime, (i + 1) * 120),
        scheduledDeparture: addMinutesToTime(train.departureTime, (i + 1) * 120 + 5),
        delay: 0,
        platform: Math.floor(Math.random() * 8) + 1,
        distance: (i + 1) * 200,
        status: 'upcoming',
        dayNumber: 1,
      });
    }
  }

  route.push({
    station: train.destination,
    scheduledArrival: train.arrivalTime,
    scheduledDeparture: '--',
    delay: 0,
    platform: Math.floor(Math.random() * 12) + 1,
    distance: 1500,
    status: 'upcoming',
    dayNumber: 2,
  });

  return route;
}

function addMinutesToTime(time: string, minutes: number): string {
  if (time === '--') return '--';
  const [hours, mins] = time.split(':').map(Number);
  const totalMins = hours * 60 + mins + minutes;
  const newHours = Math.floor((totalMins % 1440) / 60);
  const newMins = totalMins % 60;
  return `${newHours.toString().padStart(2, '0')}:${newMins.toString().padStart(2, '0')}`;
}

// Mock PNR Status
export function getMockPNRStatus(pnrNumber: string): PNRStatus {
  const train = trains[Math.floor(Math.random() * trains.length)];
  const statuses = ['CNF', 'RAC', 'WL'];
  const berths = ['LB', 'MB', 'UB', 'SL', 'SU'] as const;
  
  return {
    pnrNumber,
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    boardingStation: train.source,
    destinationStation: train.destination,
    journeyDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    bookingClass: '3A',
    chartStatus: Math.random() > 0.5 ? 'prepared' : 'not-prepared',
    passengers: [
      {
        number: 1,
        bookingStatus: 'CNF/B1/23/LB',
        currentStatus: 'CNF/B1/23/LB',
        coach: 'B1',
        berth: 23,
        berthType: 'LB',
      },
      {
        number: 2,
        bookingStatus: 'CNF/B1/24/MB',
        currentStatus: 'CNF/B1/24/MB',
        coach: 'B1',
        berth: 24,
        berthType: 'MB',
      },
    ],
  };
}

// Mock Train Schedule
export function getMockSchedule(trainNumber: string): TrainSchedule | null {
  const train = trains.find(t => t.trainNumber === trainNumber);
  if (!train) return null;

  return {
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    stations: generateMockRoute(train),
    totalDistance: 1500,
    runningDays: train.runningDays,
  };
}

// Mock Station Info
export function getMockStationInfo(stationCode: string): StationInfo | null {
  const station = stations.find(s => s.code.toLowerCase() === stationCode.toLowerCase());
  if (!station) return null;

  return {
    station,
    arrivals: trains.slice(0, 5).map(train => ({
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      from: train.source,
      scheduledArrival: addMinutesToTime('08:00', Math.floor(Math.random() * 600)),
      expectedArrival: addMinutesToTime('08:00', Math.floor(Math.random() * 600) + Math.floor(Math.random() * 30)),
      delay: Math.floor(Math.random() * 30),
      platform: Math.floor(Math.random() * 10) + 1,
      status: Math.random() > 0.3 ? 'on-time' : 'delayed',
    })),
    departures: trains.slice(0, 5).map(train => ({
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      to: train.destination,
      scheduledDeparture: addMinutesToTime('09:00', Math.floor(Math.random() * 600)),
      expectedDeparture: addMinutesToTime('09:00', Math.floor(Math.random() * 600) + Math.floor(Math.random() * 30)),
      delay: Math.floor(Math.random() * 30),
      platform: Math.floor(Math.random() * 10) + 1,
      status: Math.random() > 0.3 ? 'on-time' : 'delayed',
    })),
  };
}

// Mock Search Results
export function getMockSearchResults(from: string, to: string): Train[] {
  return trains.filter(train => {
    const matchesFrom = train.source.code.toLowerCase().includes(from.toLowerCase()) ||
                        train.source.name.toLowerCase().includes(from.toLowerCase());
    const matchesTo = train.destination.code.toLowerCase().includes(to.toLowerCase()) ||
                      train.destination.name.toLowerCase().includes(to.toLowerCase());
    return matchesFrom || matchesTo;
  }).slice(0, 10);
}

export function findStationByName(query: string): Station | undefined {
  const q = query.toLowerCase();
  return stations.find(s => 
    s.code.toLowerCase() === q || 
    s.name.toLowerCase().includes(q)
  );
}

export function findTrainByNumber(trainNumber: string): Train | undefined {
  return trains.find(t => t.trainNumber === trainNumber);
}

export function findTrainByName(name: string): Train | undefined {
  const q = name.toLowerCase();
  return trains.find(t => t.trainName.toLowerCase().includes(q));
}

