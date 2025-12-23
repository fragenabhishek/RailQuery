/**
 * Train Routes
 * API endpoints for train-related operations
 */

import { Router } from 'express';
import { searchTrains, getTrainTimetable, getStationTrains } from '../tools/index.js';

const router = Router();

/**
 * GET /api/trains/search
 * Search for trains
 * Query params: source, destination, trainNumber, trainName, trainType, day
 */
router.get('/search', (req, res) => {
  try {
    const { source, destination, trainNumber, trainName, trainType, day } = req.query;
    
    const result = searchTrains({
      source,
      destination,
      trainNumber,
      trainName,
      trainType,
      day
    });
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(404).json(result);
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

/**
 * GET /api/trains/:trainNumber
 * Get details of a specific train
 */
router.get('/:trainNumber', (req, res) => {
  try {
    const { trainNumber } = req.params;
    const result = searchTrains({ trainNumber });
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(404).json(result);
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

/**
 * GET /api/trains/:trainNumber/timetable
 * Get timetable for a specific train
 */
router.get('/:trainNumber/timetable', (req, res) => {
  try {
    const { trainNumber } = req.params;
    const result = getTrainTimetable(trainNumber);
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(404).json(result);
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

/**
 * GET /api/trains/between/:source/:destination
 * Get trains between two stations
 */
router.get('/between/:source/:destination', (req, res) => {
  try {
    const { source, destination } = req.params;
    const result = searchTrains({ source, destination });
    
    if (result.success) {
      res.json(result);
    } else {
      res.status(404).json(result);
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

export default router;

