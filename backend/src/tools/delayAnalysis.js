/**
 * Delay Analysis Tool
 * Provides historical delay patterns and predictions
 */

import { 
  findTrainByNumber, 
  findTrainsByName,
  generateLiveStatus, 
  getDelayAnalysis,
  historicalDelays,
  delayReasons 
} from '../data/index.js';
import { findStation } from '../data/index.js';

/**
 * Get live running status of a train
 */
export function getLiveStatus(trainIdentifier) {
  // Try to find by number first
  let trainNumber = trainIdentifier;
  
  if (isNaN(trainIdentifier)) {
    const trains = findTrainsByName(trainIdentifier);
    if (trains.length > 0) {
      trainNumber = trains[0].number;
    } else {
      return {
        success: false,
        message: `ट्रेन नहीं मिली: Train "${trainIdentifier}" not found.`,
        code: 'TRAIN_NOT_FOUND'
      };
    }
  }

  const status = generateLiveStatus(trainNumber);
  if (!status) {
    return {
      success: false,
      message: `ट्रेन नहीं मिली: Train ${trainNumber} not found.`,
      code: 'TRAIN_NOT_FOUND'
    };
  }

  return {
    success: true,
    message: formatLiveStatusMessage(status),
    status: {
      trainNumber: status.trainNumber,
      trainName: status.trainName,
      type: status.trainType,
      route: `${status.source.name} → ${status.destination.name}`,
      currentPosition: {
        station: status.currentStation.name,
        code: status.currentStation.code,
        platform: status.currentStation.platform
      },
      timing: {
        scheduledArrival: status.currentStation.scheduledArrival,
        expectedArrival: status.currentStation.actualArrival,
        scheduledDeparture: status.currentStation.scheduledDeparture,
        expectedDeparture: status.currentStation.actualDeparture
      },
      delay: {
        minutes: status.delay.minutes,
        status: status.status,
        reason: status.delay.reason
      },
      progress: {
        percentage: `${status.journeyProgress}%`,
        distanceCovered: `${status.distanceCovered} km`,
        totalDistance: `${status.totalDistance} km`
      },
      nextStation: {
        name: status.nextStation.name,
        expectedArrival: status.nextStation.expectedArrival
      },
      lastUpdated: status.lastUpdated
    }
  };
}

/**
 * Get delay analysis for a train
 */
export function analyzeDelay(trainIdentifier) {
  let trainNumber = trainIdentifier;
  
  if (isNaN(trainIdentifier)) {
    const trains = findTrainsByName(trainIdentifier);
    if (trains.length > 0) {
      trainNumber = trains[0].number;
    } else {
      return {
        success: false,
        message: `Train "${trainIdentifier}" not found.`,
        code: 'TRAIN_NOT_FOUND'
      };
    }
  }

  const analysis = getDelayAnalysis(trainNumber);
  if (!analysis) {
    return {
      success: false,
      message: `Delay analysis not available for train ${trainNumber}.`,
      code: 'ANALYSIS_NOT_AVAILABLE'
    };
  }

  return {
    success: true,
    message: formatDelayAnalysisMessage(analysis),
    analysis: {
      trainNumber: analysis.trainNumber,
      trainName: analysis.trainName,
      route: analysis.route,
      performance: {
        averageDelay: `${analysis.statistics.averageDelay} minutes`,
        maxDelay: `${analysis.statistics.maxRecordedDelay} minutes`,
        onTimeRate: `${analysis.statistics.onTimePercentage}%`,
        reliability: getReliabilityRating(analysis.statistics.onTimePercentage),
        runsAnalyzed: analysis.statistics.totalRunsAnalyzed
      },
      patterns: analysis.delayPatterns,
      hotspots: analysis.commonDelayPoints.map(p => ({
        station: p.station,
        code: p.code,
        issue: p.reason,
        avgExtraDelay: `${p.avgDelayAdded} min`
      })),
      tips: analysis.recommendations
    }
  };
}

/**
 * Get delay forecast/prediction
 */
export function predictDelay(trainNumber, date = null) {
  const train = findTrainByNumber(trainNumber);
  if (!train) {
    return {
      success: false,
      message: `Train ${trainNumber} not found.`,
      code: 'TRAIN_NOT_FOUND'
    };
  }

  const historical = historicalDelays.find(h => h.trainNumber === trainNumber);
  const baseDelay = historical?.avgDelay || 20;
  
  // Simple prediction based on historical data and conditions
  const now = new Date();
  const month = now.getMonth();
  const hour = parseInt(train.departure.split(':')[0]);

  let predictedDelay = baseDelay;
  let factors = [];

  // Winter factor (Dec-Feb)
  if (month >= 11 || month <= 1) {
    predictedDelay += 15;
    factors.push('Winter season - fog likely in North India');
  }

  // Monsoon factor (Jun-Sep)
  if (month >= 5 && month <= 8) {
    predictedDelay += 10;
    factors.push('Monsoon season - rain delays possible');
  }

  // Night departure factor
  if (hour >= 20 || hour <= 5) {
    predictedDelay -= 5;
    factors.push('Night departure - less congestion');
  }

  // Peak hours
  if (hour >= 6 && hour <= 10) {
    predictedDelay += 5;
    factors.push('Morning rush - higher platform congestion');
  }

  // Long distance factor
  if (train.distance > 1500) {
    predictedDelay += 10;
    factors.push('Long distance journey - cumulative delays');
  }

  const confidence = historical ? 75 : 50;

  return {
    success: true,
    message: `📊 DELAY PREDICTION: ${train.number} - ${train.name}`,
    prediction: {
      trainNumber: train.number,
      trainName: train.name,
      route: `${findStation(train.source)?.name} → ${findStation(train.destination)?.name}`,
      expectedDelay: {
        minimum: Math.max(0, predictedDelay - 10),
        likely: predictedDelay,
        maximum: predictedDelay + 30
      },
      confidence: `${confidence}%`,
      factors,
      historicalOnTime: historical ? `${historical.onTimePercent}%` : 'No historical data',
      recommendation: predictedDelay > 30 
        ? 'Allow buffer time for connections' 
        : 'Train has good punctuality record'
    }
  };
}

/**
 * Get common delay reasons
 */
export function getDelayReasons() {
  return {
    success: true,
    message: '📋 COMMON DELAY REASONS IN INDIAN RAILWAYS',
    reasons: delayReasons.map(r => ({
      code: r.code,
      reason: r.reason,
      affectedRegions: Array.isArray(r.region) ? r.region.join(', ') : r.region,
      season: r.season,
      frequency: `${Math.round(r.probability * 100)}%`
    }))
  };
}

/**
 * Format live status message
 */
function formatLiveStatusMessage(status) {
  const delay = status.delay.minutes;
  if (delay === 0) {
    return `✅ ${status.trainNumber} ${status.trainName} is RUNNING ON TIME at ${status.currentStation.name}`;
  } else if (delay <= 15) {
    return `⚡ ${status.trainNumber} ${status.trainName} is running with ${delay} min delay at ${status.currentStation.name}`;
  } else if (delay <= 60) {
    return `⚠️ ${status.trainNumber} ${status.trainName} is DELAYED by ${delay} min at ${status.currentStation.name}`;
  } else {
    return `🚨 ${status.trainNumber} ${status.trainName} is RUNNING LATE by ${delay} min at ${status.currentStation.name}`;
  }
}

/**
 * Format delay analysis message
 */
function formatDelayAnalysisMessage(analysis) {
  const onTime = analysis.statistics.onTimePercentage;
  if (onTime >= 90) {
    return `✅ ${analysis.trainNumber} has EXCELLENT punctuality (${onTime}% on-time)`;
  } else if (onTime >= 75) {
    return `👍 ${analysis.trainNumber} has GOOD punctuality (${onTime}% on-time)`;
  } else if (onTime >= 60) {
    return `⚠️ ${analysis.trainNumber} has MODERATE punctuality (${onTime}% on-time)`;
  } else {
    return `❌ ${analysis.trainNumber} has POOR punctuality (${onTime}% on-time) - plan buffer time`;
  }
}

/**
 * Get reliability rating
 */
function getReliabilityRating(onTimePercent) {
  if (onTimePercent >= 90) return '⭐⭐⭐⭐⭐ Excellent';
  if (onTimePercent >= 80) return '⭐⭐⭐⭐ Good';
  if (onTimePercent >= 70) return '⭐⭐⭐ Average';
  if (onTimePercent >= 60) return '⭐⭐ Below Average';
  return '⭐ Poor';
}

export default { getLiveStatus, analyzeDelay, predictDelay, getDelayReasons };

