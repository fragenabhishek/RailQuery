/**
 * Fare Estimation Routes
 * Calculate approximate train fares based on distance and class
 */

import express from 'express';
import { findTrainByNumber } from '../data/trains.js';
import { findStation } from '../data/stations.js';

const router = express.Router();

// Base fare per km for different classes (approximate 2024 rates)
const BASE_RATES = {
  '1A': 4.25,   // First AC
  '2A': 2.55,   // AC 2-Tier
  '3A': 1.85,   // AC 3-Tier
  'EC': 3.50,   // Executive Chair Car
  'CC': 2.00,   // AC Chair Car
  'SL': 0.60,   // Sleeper
  '2S': 0.35,   // Second Sitting
  'GN': 0.25,   // General
};

// Multipliers for train types
const TYPE_MULTIPLIERS = {
  'Rajdhani': 1.5,
  'Shatabdi': 1.4,
  'Vande Bharat': 1.6,
  'Duronto': 1.3,
  'Garib Rath': 0.9,
  'Superfast': 1.1,
  'Express': 1.0,
};

// Minimum fares
const MIN_FARES = {
  '1A': 1500,
  '2A': 800,
  '3A': 500,
  'EC': 700,
  'CC': 400,
  'SL': 150,
  '2S': 50,
  'GN': 30,
};

// Class labels
const CLASS_LABELS = {
  '1A': 'First AC',
  '2A': 'AC 2-Tier',
  '3A': 'AC 3-Tier',
  'EC': 'Executive Chair',
  'CC': 'AC Chair Car',
  'SL': 'Sleeper',
  '2S': 'Second Sitting',
  'GN': 'General',
};

/**
 * Calculate fare for a given distance, class, and train type
 */
function calculateFare(distance, trainClass, trainType = 'Express') {
  const baseRate = BASE_RATES[trainClass] || BASE_RATES['SL'];
  const multiplier = TYPE_MULTIPLIERS[trainType] || 1.0;
  const minFare = MIN_FARES[trainClass] || 100;
  
  const calculatedFare = Math.round(distance * baseRate * multiplier);
  return Math.max(calculatedFare, minFare);
}

/**
 * GET /api/fare/estimate
 * Estimate fare for a journey
 * Query params: distance, class, trainType (optional)
 */
router.get('/estimate', (req, res) => {
  const { distance, class: trainClass, trainType } = req.query;
  
  if (!distance) {
    return res.status(400).json({
      success: false,
      message: 'Distance parameter is required'
    });
  }
  
  const distanceNum = parseInt(distance, 10);
  if (isNaN(distanceNum) || distanceNum <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid distance value'
    });
  }
  
  // Calculate fares for all classes or specific class
  if (trainClass) {
    const fare = calculateFare(distanceNum, trainClass, trainType);
    return res.json({
      success: true,
      fare: {
        class: trainClass,
        label: CLASS_LABELS[trainClass] || trainClass,
        amount: fare,
        perKm: (fare / distanceNum).toFixed(2)
      },
      distance: distanceNum,
      trainType: trainType || 'Express',
      disclaimer: '⚠️ Estimated fare only. Actual prices may vary based on dynamic pricing, tatkal charges, and GST.'
    });
  }
  
  // Return all class fares
  const fares = Object.keys(BASE_RATES).map(cls => ({
    class: cls,
    label: CLASS_LABELS[cls],
    amount: calculateFare(distanceNum, cls, trainType),
    perKm: (calculateFare(distanceNum, cls, trainType) / distanceNum).toFixed(2)
  }));
  
  res.json({
    success: true,
    fares,
    distance: distanceNum,
    trainType: trainType || 'Express',
    disclaimer: '⚠️ Estimated fares only. Actual prices may vary based on dynamic pricing, tatkal charges, and GST.'
  });
});

/**
 * GET /api/fare/train/:trainNumber
 * Get fare estimates for a specific train
 */
router.get('/train/:trainNumber', (req, res) => {
  const { trainNumber } = req.params;
  const train = findTrainByNumber(trainNumber);
  
  if (!train) {
    return res.status(404).json({
      success: false,
      message: `Train ${trainNumber} not found`
    });
  }
  
  const fares = train.classes.map(cls => ({
    class: cls,
    label: CLASS_LABELS[cls] || cls,
    amount: calculateFare(train.distance, cls, train.type),
    perKm: (calculateFare(train.distance, cls, train.type) / train.distance).toFixed(2)
  }));
  
  res.json({
    success: true,
    train: {
      number: train.number,
      name: train.name,
      type: train.type,
      source: train.source,
      destination: train.destination,
      distance: train.distance
    },
    fares,
    disclaimer: '⚠️ Estimated fares only. Actual prices may vary. Book on IRCTC for exact fares.',
    bookingLink: 'https://www.irctc.co.in'
  });
});

/**
 * GET /api/fare/classes
 * Get list of all travel classes with descriptions
 */
router.get('/classes', (req, res) => {
  const classes = Object.keys(CLASS_LABELS).map(cls => ({
    code: cls,
    name: CLASS_LABELS[cls],
    baseRatePerKm: BASE_RATES[cls],
    minFare: MIN_FARES[cls],
    description: getClassDescription(cls)
  }));
  
  res.json({
    success: true,
    classes
  });
});

function getClassDescription(cls) {
  const descriptions = {
    '1A': 'First Class AC - Most premium class with private cabins (2 or 4 berths), bedding, and meals included in premium trains.',
    '2A': 'AC 2-Tier - Comfortable AC sleeper with side and main berths, curtains for privacy, bedding provided.',
    '3A': 'AC 3-Tier - Economical AC option with 3-tier berths, bedding provided, no curtains.',
    'EC': 'Executive Chair Car - Premium seating in Shatabdi/Vande Bharat with extra legroom, rotating seats, meals included.',
    'CC': 'AC Chair Car - Air-conditioned seating in day trains like Shatabdi, meals included.',
    'SL': 'Sleeper Class - Non-AC sleeper with 3-tier berths, economical overnight travel.',
    '2S': 'Second Sitting - Reserved seating for short-distance day travel.',
    'GN': 'General - Unreserved seating/standing, most economical option.'
  };
  return descriptions[cls] || 'Standard class';
}

export default router;

