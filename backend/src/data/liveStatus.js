/**
 * Simulated Live Status Data
 * This simulates real-time train positions and delays
 */

import { trains } from './trains.js';
import { stations } from './stations.js';

// Delay reasons for analysis
export const delayReasons = [
  { code: 'FOG', reason: 'Dense fog conditions', region: ['NR', 'NCR', 'NER'], season: 'winter', probability: 0.4 },
  { code: 'RAIN', reason: 'Heavy rainfall/waterlogging', region: ['CR', 'WR', 'SR', 'SWR'], season: 'monsoon', probability: 0.35 },
  { code: 'TECH', reason: 'Technical/loco failure', region: 'all', season: 'all', probability: 0.1 },
  { code: 'CAUTION', reason: 'Caution order (track maintenance)', region: 'all', season: 'all', probability: 0.15 },
  { code: 'SIGNAL', reason: 'Signal failure', region: 'all', season: 'all', probability: 0.08 },
  { code: 'CROWD', reason: 'Passenger crowd/extended halt', region: 'all', season: 'all', probability: 0.12 },
  { code: 'PWAY', reason: 'Permanent way work', region: 'all', season: 'all', probability: 0.1 },
  { code: 'PRIORITY', reason: 'Priority given to other train', region: 'all', season: 'all', probability: 0.2 },
  { code: 'OHE', reason: 'Overhead equipment fault', region: 'all', season: 'monsoon', probability: 0.05 },
  { code: 'ACCIDENT', reason: 'Accident/derailment elsewhere', region: 'all', season: 'all', probability: 0.02 },
];

// Historical delay patterns (for analysis)
export const historicalDelays = [
  { trainNumber: '12301', avgDelay: 15, maxDelay: 180, onTimePercent: 78 },
  { trainNumber: '12302', avgDelay: 22, maxDelay: 240, onTimePercent: 72 },
  { trainNumber: '12951', avgDelay: 8, maxDelay: 90, onTimePercent: 85 },
  { trainNumber: '12952', avgDelay: 10, maxDelay: 120, onTimePercent: 83 },
  { trainNumber: '12001', avgDelay: 5, maxDelay: 45, onTimePercent: 92 },
  { trainNumber: '12002', avgDelay: 7, maxDelay: 60, onTimePercent: 90 },
  { trainNumber: '12003', avgDelay: 4, maxDelay: 30, onTimePercent: 94 },
  { trainNumber: '22435', avgDelay: 3, maxDelay: 25, onTimePercent: 96 },
  { trainNumber: '22436', avgDelay: 4, maxDelay: 30, onTimePercent: 95 },
  { trainNumber: '12627', avgDelay: 45, maxDelay: 360, onTimePercent: 55 },
  { trainNumber: '12628', avgDelay: 50, maxDelay: 420, onTimePercent: 52 },
  { trainNumber: '12259', avgDelay: 35, maxDelay: 300, onTimePercent: 60 },
  { trainNumber: '12431', avgDelay: 55, maxDelay: 480, onTimePercent: 48 },
  { trainNumber: '12203', avgDelay: 25, maxDelay: 180, onTimePercent: 68 },
];

/**
 * Generate simulated live status for a train
 */
export function generateLiveStatus(trainNumber) {
  const train = trains.find(t => t.number === trainNumber);
  if (!train) return null;

  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();

  // Parse departure time
  const [depHour, depMin] = train.departure.split(':').map(Number);
  const [arrHour, arrMin] = train.arrival.split(':').map(Number);

  // Calculate journey progress (simplified)
  const totalDurationMins = parseDuration(train.duration);
  const timeSinceDeparture = calculateTimeSinceDeparture(depHour, depMin, currentHour, currentMinute);
  
  let journeyProgress = 0;
  if (timeSinceDeparture > 0 && timeSinceDeparture < totalDurationMins) {
    journeyProgress = (timeSinceDeparture / totalDurationMins) * 100;
  } else if (timeSinceDeparture >= totalDurationMins) {
    journeyProgress = 100; // Completed
  }

  // Generate random but realistic delay
  const historical = historicalDelays.find(h => h.trainNumber === trainNumber);
  const baseDelay = historical ? historical.avgDelay : 15;
  const randomFactor = Math.random();
  let currentDelay = 0;

  if (randomFactor > 0.7) {
    currentDelay = Math.floor(baseDelay + Math.random() * 30);
  } else if (randomFactor > 0.4) {
    currentDelay = Math.floor(baseDelay * Math.random());
  }

  // Determine current position
  const currentStationIndex = Math.min(
    Math.floor((journeyProgress / 100) * train.route.length),
    train.route.length - 1
  );
  const currentStation = train.route[currentStationIndex];
  const nextStation = train.route[Math.min(currentStationIndex + 1, train.route.length - 1)];
  const lastStation = train.route[Math.max(currentStationIndex - 1, 0)];

  // Determine delay reason
  let delayReason = null;
  if (currentDelay > 10) {
    const reasonIndex = Math.floor(Math.random() * delayReasons.length);
    delayReason = delayReasons[reasonIndex];
  }

  return {
    trainNumber,
    trainName: train.name,
    trainType: train.type,
    source: {
      code: train.source,
      name: stations.find(s => s.code === train.source)?.name || train.source
    },
    destination: {
      code: train.destination,
      name: stations.find(s => s.code === train.destination)?.name || train.destination
    },
    currentStation: {
      code: currentStation.code,
      name: stations.find(s => s.code === currentStation.code)?.name || currentStation.code,
      scheduledArrival: currentStation.arrival,
      scheduledDeparture: currentStation.departure,
      actualArrival: addMinutesToTime(currentStation.arrival, currentDelay),
      actualDeparture: addMinutesToTime(currentStation.departure, currentDelay),
      platform: Math.floor(Math.random() * 8) + 1
    },
    nextStation: {
      code: nextStation.code,
      name: stations.find(s => s.code === nextStation.code)?.name || nextStation.code,
      expectedArrival: addMinutesToTime(nextStation.arrival, currentDelay)
    },
    lastStation: {
      code: lastStation.code,
      name: stations.find(s => s.code === lastStation.code)?.name || lastStation.code,
      departedAt: addMinutesToTime(lastStation.departure, currentDelay)
    },
    delay: {
      minutes: currentDelay,
      reason: delayReason?.reason || null,
      code: delayReason?.code || null
    },
    status: getStatusText(currentDelay),
    journeyProgress: Math.round(journeyProgress),
    distanceCovered: Math.round((journeyProgress / 100) * train.distance),
    totalDistance: train.distance,
    avgSpeed: train.avgSpeed,
    lastUpdated: now.toISOString()
  };
}

/**
 * Get delay analysis for a train
 */
export function getDelayAnalysis(trainNumber) {
  const historical = historicalDelays.find(h => h.trainNumber === trainNumber);
  const train = trains.find(t => t.number === trainNumber);
  
  if (!train) return null;

  const analysis = {
    trainNumber,
    trainName: train.name,
    route: `${train.source} → ${train.destination}`,
    statistics: {
      averageDelay: historical?.avgDelay || 20,
      maxRecordedDelay: historical?.maxDelay || 180,
      onTimePercentage: historical?.onTimePercent || 70,
      totalRunsAnalyzed: Math.floor(Math.random() * 200) + 100
    },
    delayPatterns: {
      morningDepartures: train.departure < '12:00' ? 'Lower delays (avg 10 mins)' : 'N/A',
      eveningDepartures: train.departure >= '12:00' ? 'Higher delays (avg 25 mins)' : 'N/A',
      winterSeason: 'Fog-related delays common (30+ mins)',
      monsoonSeason: 'Water-logging delays in certain sections',
      peakSeason: 'Festival rush causes extended halts'
    },
    commonDelayPoints: generateDelayPoints(train),
    recommendations: generateRecommendations(train, historical)
  };

  return analysis;
}

function generateDelayPoints(train) {
  const points = [];
  train.route.forEach((stop, index) => {
    if (index > 0 && index < train.route.length - 1) {
      const station = stations.find(s => s.code === stop.code);
      if (station && station.type === 'junction') {
        points.push({
          station: station.name,
          code: station.code,
          reason: 'Junction congestion',
          avgDelayAdded: Math.floor(Math.random() * 15) + 5
        });
      }
    }
  });
  return points.slice(0, 3);
}

function generateRecommendations(train, historical) {
  const recommendations = [];
  
  if (historical?.onTimePercent < 60) {
    recommendations.push('Consider booking connecting trains with 2+ hour buffer');
    recommendations.push('Track live status before departure');
  }
  
  if (train.type === 'Rajdhani' || train.type === 'Shatabdi') {
    recommendations.push('Premium trains have priority, delays usually recovered');
  }
  
  if (train.duration && parseDuration(train.duration) > 1200) {
    recommendations.push('Long-distance train - expect some delay accumulation');
  }

  recommendations.push('Check NTES/RailRadar for real-time updates');
  
  return recommendations;
}

function parseDuration(duration) {
  const [hours, mins] = duration.split(':').map(Number);
  return hours * 60 + mins;
}

function calculateTimeSinceDeparture(depHour, depMin, currentHour, currentMin) {
  const depMins = depHour * 60 + depMin;
  const currentMins = currentHour * 60 + currentMin;
  let diff = currentMins - depMins;
  if (diff < 0) diff += 1440; // Add 24 hours if crossed midnight
  return diff;
}

function addMinutesToTime(time, minutes) {
  if (!time || time === 'null') return '--';
  const [h, m] = time.split(':').map(Number);
  const totalMins = h * 60 + m + minutes;
  const newH = Math.floor((totalMins % 1440) / 60);
  const newM = totalMins % 60;
  return `${newH.toString().padStart(2, '0')}:${newM.toString().padStart(2, '0')}`;
}

function getStatusText(delay) {
  if (delay === 0) return 'ON TIME';
  if (delay <= 5) return 'RIGHT TIME';
  if (delay <= 15) return 'SLIGHT DELAY';
  if (delay <= 30) return 'DELAYED';
  if (delay <= 60) return 'LATE';
  return 'RUNNING VERY LATE';
}

export default { generateLiveStatus, getDelayAnalysis };

