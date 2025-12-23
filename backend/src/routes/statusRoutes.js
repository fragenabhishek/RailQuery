/**
 * Status & Delay Routes
 * API endpoints for live status and delay analysis
 */

import { Router } from 'express';
import { getLiveStatus, analyzeDelay, predictDelay, getDelayReasons } from '../tools/index.js';

const router = Router();

/**
 * GET /api/status/live/:trainNumber
 * Get live running status of a train
 */
router.get('/live/:trainNumber', (req, res) => {
  try {
    const { trainNumber } = req.params;
    const result = getLiveStatus(trainNumber);
    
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
 * GET /api/status/delay/:trainNumber
 * Get delay analysis for a train
 */
router.get('/delay/:trainNumber', (req, res) => {
  try {
    const { trainNumber } = req.params;
    const result = analyzeDelay(trainNumber);
    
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
 * GET /api/status/predict/:trainNumber
 * Get delay prediction for a train
 */
router.get('/predict/:trainNumber', (req, res) => {
  try {
    const { trainNumber } = req.params;
    const { date } = req.query;
    const result = predictDelay(trainNumber, date);
    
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
 * GET /api/status/delay-reasons
 * Get common delay reasons
 */
router.get('/delay-reasons', (req, res) => {
  try {
    const result = getDelayReasons();
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
});

export default router;

