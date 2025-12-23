/**
 * Timetable Enquiry Tool
 * Provides train schedule and route information
 */

import { findTrainByNumber, findTrainsByName, findStation, stations } from '../data/index.js';

/**
 * Get complete timetable for a train
 */
export function getTrainTimetable(trainIdentifier) {
  // Try to find by number first
  let train = findTrainByNumber(trainIdentifier);
  
  // If not found, try by name
  if (!train) {
    const trainsByName = findTrainsByName(trainIdentifier);
    if (trainsByName.length > 0) {
      train = trainsByName[0];
    }
  }

  if (!train) {
    return {
      success: false,
      message: `कृपया ध्यान दें: Train "${trainIdentifier}" not found in timetable.`,
      code: 'TRAIN_NOT_FOUND'
    };
  }

  const timetable = formatTimetable(train);
  return {
    success: true,
    message: `📋 TIMETABLE: ${train.number} - ${train.name}`,
    timetable
  };
}

/**
 * Get station-specific schedule for a train
 */
export function getStationSchedule(trainNumber, stationCode) {
  const train = findTrainByNumber(trainNumber);
  if (!train) {
    return {
      success: false,
      message: `Train ${trainNumber} not found.`,
      code: 'TRAIN_NOT_FOUND'
    };
  }

  const stationStop = train.route.find(r => r.code.toUpperCase() === stationCode.toUpperCase());
  if (!stationStop) {
    return {
      success: false,
      message: `Train ${trainNumber} does not stop at ${stationCode}.`,
      code: 'STATION_NOT_ON_ROUTE'
    };
  }

  const station = findStation(stationCode);
  const stopIndex = train.route.findIndex(r => r.code.toUpperCase() === stationCode.toUpperCase());
  const isSource = stopIndex === 0;
  const isDestination = stopIndex === train.route.length - 1;

  return {
    success: true,
    message: `🚉 SCHEDULE AT ${station?.name || stationCode}`,
    schedule: {
      trainNumber: train.number,
      trainName: train.name,
      station: {
        code: stationCode.toUpperCase(),
        name: station?.name || stationCode,
        type: isSource ? 'SOURCE' : isDestination ? 'DESTINATION' : 'INTERMEDIATE'
      },
      arrival: isSource ? 'STARTS HERE' : stationStop.arrival,
      departure: isDestination ? 'TERMINATES' : stationStop.departure,
      halt: stationStop.halt > 0 ? `${stationStop.halt} min` : 'Technical halt',
      day: stationStop.day,
      distance: `${stationStop.distance} km from source`,
      platform: 'To be announced',
      runningDays: formatRunningDays(train.runDays)
    }
  };
}

/**
 * Get trains at a specific station
 */
export function getStationTrains(stationCode, type = 'all') {
  const station = findStation(stationCode);
  if (!station) {
    return {
      success: false,
      message: `Station "${stationCode}" not found.`,
      code: 'STATION_NOT_FOUND'
    };
  }

  const { findTrainsBetweenStations, trains } = require('../data/index.js');
  
  // Find all trains passing through this station
  const passingTrains = trains.filter(train => 
    train.route.some(stop => stop.code === station.code)
  );

  const arrivals = [];
  const departures = [];

  passingTrains.forEach(train => {
    const stopIndex = train.route.findIndex(s => s.code === station.code);
    const stop = train.route[stopIndex];
    
    if (stopIndex > 0) {
      arrivals.push({
        trainNumber: train.number,
        trainName: train.name,
        from: train.route[0].code,
        arrival: stop.arrival,
        platform: '--',
        days: formatRunningDays(train.runDays)
      });
    }
    
    if (stopIndex < train.route.length - 1) {
      departures.push({
        trainNumber: train.number,
        trainName: train.name,
        to: train.route[train.route.length - 1].code,
        departure: stop.departure,
        platform: '--',
        days: formatRunningDays(train.runDays)
      });
    }
  });

  // Sort by time
  arrivals.sort((a, b) => a.arrival?.localeCompare(b.arrival));
  departures.sort((a, b) => a.departure?.localeCompare(b.departure));

  return {
    success: true,
    message: `🏛️ STATION BOARD: ${station.name} (${station.code})`,
    station: {
      code: station.code,
      name: station.name,
      zone: station.zone,
      state: station.state,
      platforms: station.platforms,
      type: station.type
    },
    arrivals: type === 'departure' ? [] : arrivals.slice(0, 10),
    departures: type === 'arrival' ? [] : departures.slice(0, 10),
    totalArrivals: arrivals.length,
    totalDepartures: departures.length
  };
}

/**
 * Format complete timetable
 */
function formatTimetable(train) {
  return {
    trainNumber: train.number,
    trainName: train.name,
    type: train.type,
    zone: train.zone,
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
    totalDistance: `${train.distance} km`,
    avgSpeed: `${train.avgSpeed} km/hr`,
    runningDays: formatRunningDays(train.runDays),
    classes: train.classes,
    pantry: train.pantryAvailable ? 'Pantry Car Available' : 'No Pantry Car',
    route: train.route.map((stop, index) => {
      const station = findStation(stop.code);
      const isSource = index === 0;
      const isDestination = index === train.route.length - 1;
      
      return {
        sno: index + 1,
        stationCode: stop.code,
        stationName: station?.name || stop.code,
        arrival: isSource ? '--' : stop.arrival,
        departure: isDestination ? '--' : stop.departure,
        halt: stop.halt > 0 ? `${stop.halt} min` : '--',
        day: stop.day,
        distance: `${stop.distance} km`,
        state: station?.state || '--'
      };
    }),
    totalStops: train.route.length
  };
}

/**
 * Format running days
 */
function formatRunningDays(days) {
  if (days.length === 7) return 'Daily (All days)';
  const dayNames = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return days.map(d => dayNames[d]).join(', ');
}

export default { getTrainTimetable, getStationSchedule, getStationTrains };

