/**
 * RailQuery API Server
 * Indian Railway Enquiry Backend with LLM-powered chat
 * 
 * https://railquery.in | https://railquery.ai
 * Node.js 18+ | Express
 */

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { trainRoutes, stationRoutes, statusRoutes, chatRoutes, delayRoutes, fareRoutes } from './routes/index.js';
import exportRoutes from './routes/exportRoutes.js';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// API Info endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'RailQuery API',
    version: '2.0.0',
    description: 'AI-Powered Indian Railway Enquiry System',
    website: 'https://railquery.in',
    documentation: 'https://railquery.ai/docs',
    disclaimer: '⚠️ Static reference data for educational purposes. For live status, visit NTES.',
    endpoints: {
      chat: {
        'POST /api/chat': 'Process a natural language query (LLM-powered)',
        'GET /api/chat/suggestions': 'Get query suggestions'
      },
      trains: {
        'GET /api/trains/search': 'Search trains (params: source, destination, trainNumber, trainName)',
        'GET /api/trains/:trainNumber': 'Get train details',
        'GET /api/trains/:trainNumber/timetable': 'Get train timetable',
        'GET /api/trains/between/:source/:destination': 'Get trains between stations'
      },
      stations: {
        'GET /api/stations/search?q=': 'Search stations',
        'GET /api/stations/:code': 'Get station details',
        'GET /api/stations/:code/trains': 'Get trains at station'
      },
      status: {
        'GET /api/status/live/:trainNumber': 'Get train status (simulated)',
        'GET /api/status/delay/:trainNumber': 'Get delay analysis'
      },
      delay: {
        'GET /api/delay/:trainNumber': 'Historical delay analysis',
        'GET /api/delay/:trainNumber/predict': 'Delay prediction',
        'GET /api/delay/info/reasons': 'Common delay reasons'
      },
      fare: {
        'GET /api/fare/estimate': 'Estimate fare (params: distance, class, trainType)',
        'GET /api/fare/train/:trainNumber': 'Get fares for specific train',
        'GET /api/fare/classes': 'List all travel classes'
      },
      export: {
        'GET /api/export/trains': 'Export all trains (JSON/CSV)',
        'GET /api/export/stations': 'Export all stations (JSON/CSV)',
        'GET /api/export/train/:trainNumber': 'Export train with route',
        'GET /api/export/summary': 'Export API summary'
      }
    },
    examples: {
      chat: 'POST /api/chat with body { "message": "Where is train 12301?" }',
      trainSearch: 'GET /api/trains/search?source=NDLS&destination=BCT',
      fareEstimate: 'GET /api/fare/estimate?distance=1000&class=3A&trainType=Rajdhani',
      delayAnalysis: 'GET /api/delay/12301',
      exportCSV: 'GET /api/export/trains?format=csv'
    },
    officialLinks: {
      liveStatus: 'https://enquiry.indianrail.gov.in/mntes/',
      booking: 'https://www.irctc.co.in',
      pnrStatus: 'https://www.irctc.co.in/online-charts/pnr-status'
    },
    openSource: 'https://github.com/railquery/railquery'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'RailQuery API',
    version: '2.0.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    nodeVersion: process.version,
    features: [
      'Natural Language Chat',
      'Train Search & Timetable',
      'Fare Estimation',
      'Delay Analysis',
      'Data Export (JSON/CSV)',
      'Official Links Redirect'
    ]
  });
});

// API Routes
app.use('/api/trains', trainRoutes);
app.use('/api/stations', stationRoutes);
app.use('/api/status', statusRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/delay', delayRoutes);
app.use('/api/fare', fareRoutes);
app.use('/api/export', exportRoutes);

// Official links redirects (SEO friendly)
app.get('/live/:trainNumber', (req, res) => {
  const { trainNumber } = req.params;
  res.redirect(`https://enquiry.indianrail.gov.in/mntes/q?opt=TrainRunning&trainNo=${trainNumber}`);
});

app.get('/book', (req, res) => {
  res.redirect('https://www.irctc.co.in');
});

app.get('/pnr/:pnrNumber', (req, res) => {
  const { pnrNumber } = req.params;
  res.redirect(`https://www.confirmtkt.com/pnr-status/${pnrNumber}`);
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Endpoint not found: ${req.method} ${req.path}`,
    suggestion: 'Visit / for available endpoints',
    docs: 'https://railquery.ai/docs'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════════╗
║                                                                  ║
║   🚂 RAILQUERY API SERVER v2.0                                   ║
║   AI-Powered Indian Railway Enquiry System                       ║
║                                                                  ║
║   https://railquery.in | https://railquery.ai                    ║
║                                                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║   Server running on: http://localhost:${PORT}                       ║
║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(15)}                        ║
║   Node.js: ${process.version.padEnd(19)}                        ║
║                                                                  ║
║   NEW in v2.0:                                                   ║
║   ✅ Fare Estimation API                                         ║
║   ✅ Delay Analysis & Predictions                                 ║
║   ✅ Data Export (JSON/CSV)                                       ║
║   ✅ Official Links Redirect                                      ║
║                                                                  ║
║   API Endpoints:                                                 ║
║   • POST /api/chat             - LLM-powered chat                ║
║   • GET  /api/trains/search    - Search trains                   ║
║   • GET  /api/fare/estimate    - Fare calculator                 ║
║   • GET  /api/delay/:id        - Delay analysis                  ║
║   • GET  /api/export/trains    - Export data                     ║
║                                                                  ║
║   ⚠️  Static data for demo. For live status: NTES                ║
║                                                                  ║
║   Open Source: github.com/railquery/railquery                    ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
  `);
});

export default app;
