/**
 * Data Export Routes
 * Export train and station data in various formats
 */

import express from 'express';
import { trains } from '../data/trains.js';
import { stations } from '../data/stations.js';

const router = express.Router();

/**
 * GET /api/export/trains
 * Export all trains data
 * Query params: format (json|csv)
 */
router.get('/trains', (req, res) => {
  const { format = 'json' } = req.query;
  
  if (format === 'csv') {
    const headers = ['number', 'name', 'type', 'source', 'destination', 'departure', 'arrival', 'duration', 'distance', 'classes', 'runDays'];
    const rows = trains.map(t => [
      t.number,
      `"${t.name}"`,
      t.type,
      t.source,
      t.destination,
      t.departure,
      t.arrival,
      t.duration,
      t.distance,
      `"${t.classes.join(',')}"`,
      `"${t.runDays.join(',')}"`
    ].join(','));
    
    const csv = [headers.join(','), ...rows].join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=railquery-trains.csv');
    return res.send(csv);
  }
  
  // JSON format (default)
  res.json({
    success: true,
    exportedAt: new Date().toISOString(),
    source: 'RailQuery - https://railquery.in',
    disclaimer: 'Static reference data for educational purposes only.',
    count: trains.length,
    data: trains.map(t => ({
      number: t.number,
      name: t.name,
      type: t.type,
      source: t.source,
      destination: t.destination,
      departure: t.departure,
      arrival: t.arrival,
      duration: t.duration,
      distance: t.distance,
      classes: t.classes,
      runDays: t.runDays,
      zone: t.zone
    }))
  });
});

/**
 * GET /api/export/stations
 * Export all stations data
 * Query params: format (json|csv)
 */
router.get('/stations', (req, res) => {
  const { format = 'json' } = req.query;
  
  if (format === 'csv') {
    const headers = ['code', 'name', 'zone', 'state', 'division', 'platforms', 'type'];
    const rows = stations.map(s => [
      s.code,
      `"${s.name}"`,
      s.zone,
      `"${s.state}"`,
      `"${s.division}"`,
      s.platforms,
      s.type
    ].join(','));
    
    const csv = [headers.join(','), ...rows].join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=railquery-stations.csv');
    return res.send(csv);
  }
  
  // JSON format (default)
  res.json({
    success: true,
    exportedAt: new Date().toISOString(),
    source: 'RailQuery - https://railquery.in',
    disclaimer: 'Static reference data for educational purposes only.',
    count: stations.length,
    data: stations
  });
});

/**
 * GET /api/export/train/:trainNumber
 * Export specific train with full route
 * Query params: format (json|csv)
 */
router.get('/train/:trainNumber', (req, res) => {
  const { trainNumber } = req.params;
  const { format = 'json' } = req.query;
  
  const train = trains.find(t => t.number === trainNumber);
  
  if (!train) {
    return res.status(404).json({
      success: false,
      message: `Train ${trainNumber} not found`
    });
  }
  
  if (format === 'csv') {
    // Export route as CSV
    const headers = ['station_code', 'station_name', 'arrival', 'departure', 'day', 'distance_km', 'halt_minutes'];
    const rows = train.route.map(stop => [
      stop.code,
      `"${stop.name || stop.code}"`,
      stop.arrival || '-',
      stop.departure || '-',
      stop.day,
      stop.distance,
      stop.halt
    ].join(','));
    
    const csv = [
      `# Train: ${train.number} - ${train.name}`,
      `# Route: ${train.source} to ${train.destination}`,
      `# Distance: ${train.distance} km, Duration: ${train.duration}`,
      '',
      headers.join(','),
      ...rows
    ].join('\n');
    
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename=railquery-train-${trainNumber}.csv`);
    return res.send(csv);
  }
  
  // JSON format
  res.json({
    success: true,
    exportedAt: new Date().toISOString(),
    source: 'RailQuery - https://railquery.in',
    disclaimer: 'Static reference data for educational purposes only.',
    train
  });
});

/**
 * GET /api/export/summary
 * Get export summary and available endpoints
 */
router.get('/summary', (req, res) => {
  res.json({
    success: true,
    message: 'RailQuery Data Export API',
    availableExports: {
      trains: {
        endpoint: '/api/export/trains',
        formats: ['json', 'csv'],
        description: 'Export all trains with schedules',
        count: trains.length
      },
      stations: {
        endpoint: '/api/export/stations',
        formats: ['json', 'csv'],
        description: 'Export all railway stations',
        count: stations.length
      },
      singleTrain: {
        endpoint: '/api/export/train/:trainNumber',
        formats: ['json', 'csv'],
        description: 'Export specific train with full route'
      }
    },
    usage: {
      csv: 'Add ?format=csv to any endpoint',
      json: 'Default format (or ?format=json)'
    },
    disclaimer: 'All data is static reference data for educational purposes only. Not for commercial use.',
    source: 'https://railquery.in'
  });
});

export default router;

