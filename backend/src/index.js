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
import { trainRoutes, stationRoutes, statusRoutes, chatRoutes } from './routes/index.js';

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
    version: '2.1.0',
    description: 'AI-Powered Indian Railway Enquiry System (Gemini)',
    website: 'https://railquery.in',
    disclaimer: '⚠️ Reference data for educational purposes. For live status, use NTES links below.',
    endpoints: {
      chat: {
        'POST /api/chat': 'AI-powered natural language query (Gemini)',
        'GET /api/chat/suggestions': 'Get query suggestions'
      },
      trains: {
        'GET /api/trains/search': 'Search trains (params: source, destination, trainNumber, trainName)',
        'GET /api/trains/:trainNumber': 'Get train details',
        'GET /api/trains/:trainNumber/timetable': 'Get train timetable'
      },
      stations: {
        'GET /api/stations/search?q=': 'Search stations',
        'GET /api/stations/:code': 'Get station details',
        'GET /api/stations/:code/trains': 'Get trains at station'
      },
      status: {
        'GET /api/status/live/:trainNumber': 'Get train info (redirects to NTES for live data)'
      }
    },
    examples: {
      chat: 'POST /api/chat with body { "message": "What is train 12581?" }',
      trainSearch: 'GET /api/trains/search?source=NDLS&destination=BCT'
    },
    officialLinks: {
      liveTrainStatus: 'https://enquiry.indianrail.gov.in/mntes/',
      booking: 'https://www.irctc.co.in',
      pnrStatus: 'https://www.irctc.co.in/online-charts/pnr-status',
      spotYourTrain: 'https://enquiry.indianrail.gov.in/ntes/'
    },
    note: 'For accurate live status, PNR, and fares - always use official IRCTC/NTES links above.'
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'RailQuery API',
    version: '2.1.0',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    nodeVersion: process.version,
    features: [
      'Gemini AI Chat',
      'Train Search (5,200+ trains)',
      'Station Search (8,900+ stations)',
      'Official NTES Links'
    ]
  });
});

// API Routes
app.use('/api/trains', trainRoutes);
app.use('/api/stations', stationRoutes);
app.use('/api/status', statusRoutes);
app.use('/api/chat', chatRoutes);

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
║   🚂 RAILQUERY API SERVER v2.1                                   ║
║   AI-Powered Indian Railway Enquiry (Gemini)                     ║
║                                                                  ║
║   https://railquery.in | https://railquery.ai                    ║
║                                                                  ║
╠══════════════════════════════════════════════════════════════════╣
║                                                                  ║
║   Server: http://localhost:${PORT}                                  ║
║   Environment: ${(process.env.NODE_ENV || 'development').padEnd(15)}                        ║
║                                                                  ║
║   Features:                                                      ║
║   ✅ Gemini AI Chat - Natural language queries                   ║
║   ✅ Train Search - 5,200+ trains                                 ║
║   ✅ Station Search - 8,900+ stations                             ║
║   ✅ NTES Links - Redirect to official live status               ║
║                                                                  ║
║   API Endpoints:                                                 ║
║   • POST /api/chat             - AI-powered chat                 ║
║   • GET  /api/trains/search    - Search trains                   ║
║   • GET  /api/stations/search  - Search stations                 ║
║   • GET  /live/:trainNumber    - Redirect to NTES                ║
║                                                                  ║
║   ⚠️  For live status, PNR, fares: Use official NTES/IRCTC       ║
║                                                                  ║
╚══════════════════════════════════════════════════════════════════╝
  `);
});

export default app;
