# 🚂 RailQuery API

Backend API for RailQuery - AI-Powered Indian Railway Enquiry System.

🌐 **API:** [railquery.ai](https://railquery.ai)

---

## Features

- **Natural Language Chat** - LLM-powered query processing
- **Train Search** - Find trains by number, name, or route
- **Timetable Enquiry** - Complete train schedules
- **Delay Analysis** - Historical patterns and predictions
- **Station Information** - Arrivals, departures, platform info

---

## Tech Stack

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Data**: Static railway datasets (no external API dependency)

---

## Project Structure

```
backend/
├── src/
│   ├── data/          # Static railway datasets
│   │   ├── stations.js    (60+ stations)
│   │   ├── trains.js      (15+ trains)
│   │   └── liveStatus.js  (delay simulation)
│   ├── tools/         # Business logic layer
│   │   ├── trainSearch.js
│   │   ├── timetable.js
│   │   └── delayAnalysis.js
│   ├── llm/           # NLP & chat processing
│   │   ├── intentParser.js
│   │   └── chatEngine.js
│   ├── routes/        # Express routes
│   └── index.js       # Server entry
└── package.json
```

---

## Quick Start

```bash
# Install dependencies
npm install

# Development mode (auto-reload)
npm run dev

# Production mode
npm start
```

Server starts at `http://localhost:3001`

---

## API Endpoints

### Chat (Natural Language)

```bash
POST /api/chat
{
  "message": "Where is train 12301?"
}
```

### Trains

```bash
GET /api/trains/search?source=NDLS&destination=BCT
GET /api/trains/12301
GET /api/trains/12301/timetable
```

### Status

```bash
GET /api/status/live/12301
GET /api/status/delay/12301
GET /api/status/predict/12301
```

### Stations

```bash
GET /api/stations/search?q=delhi
GET /api/stations/NDLS
GET /api/stations/NDLS/trains
```

---

## Example Queries

```bash
# Chat API
curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Trains from Delhi to Mumbai"}'

# Live Status
curl http://localhost:3001/api/status/live/12301

# Timetable
curl http://localhost:3001/api/trains/12301/timetable
```

---

## Response Format

All responses include bilingual (Hindi + English) railway-counter-style messages:

```json
{
  "success": true,
  "message": "✅ ट्रेन मिली। Train found in our records.",
  "data": { ... }
}
```

---

## License

MIT - Open Source

---

<div align="center">

**RailQuery API** - [railquery.ai](https://railquery.ai)

</div>
