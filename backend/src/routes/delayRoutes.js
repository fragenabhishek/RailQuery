/**
 * Delay Analysis Routes
 * Historical delay patterns and predictions
 */

import express from 'express';
import { analyzeDelay, predictDelay, getDelayReasons } from '../tools/delayAnalysis.js';

const router = express.Router();

/**
 * GET /api/delay/:trainNumber
 * Get delay analysis for a train
 */
router.get('/:trainNumber', (req, res) => {
  const { trainNumber } = req.params;
  const result = analyzeDelay(trainNumber);
  
  if (!result.success) {
    return res.status(404).json(result);
  }
  
  res.json(result);
});

/**
 * GET /api/delay/:trainNumber/predict
 * Get delay prediction for a train
 */
router.get('/:trainNumber/predict', (req, res) => {
  const { trainNumber } = req.params;
  const result = predictDelay(trainNumber);
  
  if (!result.success) {
    return res.status(404).json(result);
  }
  
  res.json(result);
});

/**
 * GET /api/delay/reasons
 * Get common delay reasons
 */
router.get('/info/reasons', (req, res) => {
  const result = getDelayReasons();
  res.json(result);
});

export default router;

