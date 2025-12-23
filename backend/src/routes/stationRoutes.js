/**
 * Station Routes
 * API endpoints for station-related operations
 */

import { Router } from 'express';
import { searchStations, findStation, getStationsByZone, getStationsByState } from '../data/index.js';
import { getStationTrains } from '../tools/index.js';

const router = Router();

/**
 * GET /api/stations/search
 * Search for stations
 * Query params: q (search query)
 */
router.get('/search', (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({
        success: false,
        message: 'Search query is required'
      });
    }
    
    const stations = searchStations(q, 20);
    
    res.json({
      success: true,
      query: q,
      totalFound: stations.length,
      stations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

/**
 * GET /api/stations/:code
 * Get station details by code
 */
router.get('/:code', (req, res) => {
  try {
    const { code } = req.params;
    const station = findStation(code);
    
    if (!station) {
      return res.status(404).json({
        success: false,
        message: `Station "${code}" not found`
      });
    }
    
    res.json({
      success: true,
      station
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

/**
 * GET /api/stations/:code/trains
 * Get trains at a station
 */
router.get('/:code/trains', (req, res) => {
  try {
    const { code } = req.params;
    const { type } = req.query; // 'arrival', 'departure', or 'all'
    
    const result = getStationTrains(code, type || 'all');
    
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
 * GET /api/stations/zone/:zone
 * Get stations by railway zone
 */
router.get('/zone/:zone', (req, res) => {
  try {
    const { zone } = req.params;
    const stations = getStationsByZone(zone.toUpperCase());
    
    res.json({
      success: true,
      zone: zone.toUpperCase(),
      totalFound: stations.length,
      stations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

/**
 * GET /api/stations/state/:state
 * Get stations by state
 */
router.get('/state/:state', (req, res) => {
  try {
    const { state } = req.params;
    const stations = getStationsByState(state);
    
    res.json({
      success: true,
      state,
      totalFound: stations.length,
      stations
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

export default router;

