# 🚂 RailQuery - Complete Technical Documentation

## From Basic to Interview Level

---

## 📋 Table of Contents
1. [Tech Stack Overview](#tech-stack)
2. [High-Level Design (HLD)](#hld)
3. [Low-Level Design (LLD)](#lld)
4. [Data Flow & Architecture](#data-flow)
5. [API Design](#api-design)
6. [Database Schema](#database)
7. [Code Implementation](#implementation)
8. [Interview Q&A](#interview)

---

## 1. 🛠️ Tech Stack Overview

### Frontend
| Technology | Purpose | Version |
|------------|---------|---------|
| **Next.js 14** | React framework with App Router | 14.x |
| **React 18** | UI component library | 18.x |
| **TypeScript** | Type-safe JavaScript | 5.x |
| **Tailwind CSS** | Utility-first CSS | 3.x |
| **Lucide React** | Icon library | Latest |

### Backend
| Technology | Purpose | Version |
|------------|---------|---------|
| **Node.js** | JavaScript runtime | 18.x |
| **Express.js** | Web framework | 4.x |
| **Google Gemini AI** | LLM for NLP | 2.0 Flash |

### Data Storage
| Type | Technology | Purpose |
|------|------------|---------|
| **Static Data** | JSON files | Train/Station data (5,200+ trains) |
| **Session Storage** | In-memory Map | Chat history |
| **Client Storage** | localStorage | Recent searches, session ID |

---

## 2. 🏗️ High-Level Design (HLD)

### System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              INTERNET                                    │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                                     │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    Next.js Frontend                              │   │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐   │   │
│  │  │   Chat   │ │  Train   │ │ Schedule │ │    Search        │   │   │
│  │  │    UI    │ │  Cards   │ │  Views   │ │    Results       │   │   │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────────────┘   │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────────┐  │   │
│  │  │              State Management (React Hooks)               │  │   │
│  │  │  • useState (messages, loading, suggestions)              │  │   │
│  │  │  • useEffect (auto-scroll, data fetching)                 │  │   │
│  │  │  • useRef (DOM references)                                │  │   │
│  │  └──────────────────────────────────────────────────────────┘  │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────────┐  │   │
│  │  │              Services Layer                               │  │   │
│  │  │  • queryParser.ts  → Intent detection                     │  │   │
│  │  │  • trainApi.ts     → API calls + fallback                │  │   │
│  │  │  • railwayData.ts  → Static data access                  │  │   │
│  │  └──────────────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    │ HTTP/REST API
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         API LAYER (Backend)                              │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    Express.js Server                             │   │
│  │  ┌──────────────────────────────────────────────────────────┐  │   │
│  │  │                     Routes                                │  │   │
│  │  │  POST /api/chat      → Chat endpoint                     │  │   │
│  │  │  GET  /api/trains    → Train search                      │  │   │
│  │  │  GET  /api/stations  → Station info                      │  │   │
│  │  │  GET  /api/status    → Health check                      │  │   │
│  │  └──────────────────────────────────────────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         BUSINESS LOGIC LAYER                             │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                      LLM Module                                  │   │
│  │  ┌────────────────┐ ┌────────────────┐ ┌────────────────────┐  │   │
│  │  │ intentParser   │ │  chatEngine    │ │  geminiService     │  │   │
│  │  │ • Parse query  │ │ • Route intent │ │ • Call Gemini API  │  │   │
│  │  │ • Extract      │ │ • Build prompt │ │ • Handle response  │  │   │
│  │  │   entities     │ │ • Format reply │ │ • Manage context   │  │   │
│  │  └────────────────┘ └────────────────┘ └────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                      Tools Module                                │   │
│  │  ┌────────────────┐ ┌────────────────┐ ┌────────────────────┐  │   │
│  │  │ trainSearch    │ │   timetable    │ │   delayAnalysis    │  │   │
│  │  │ • By number    │ │ • Get schedule │ │ • Historical data  │  │   │
│  │  │ • By route     │ │ • Route stops  │ │ • Pattern analysis │  │   │
│  │  │ • By name      │ │ • Timings      │ │ • Predictions      │  │   │
│  │  └────────────────┘ └────────────────┘ └────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                       │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    Static Data (JSON)                            │   │
│  │  ┌────────────────┐ ┌────────────────┐ ┌────────────────────┐  │   │
│  │  │  trains.json   │ │ stations.json  │ │   liveStatus.js    │  │   │
│  │  │  5,208 trains  │ │ 8,975 stations │ │  Simulated data    │  │   │
│  │  └────────────────┘ └────────────────┘ └────────────────────┘  │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    In-Memory Storage                             │   │
│  │  ┌────────────────────────────────────────────────────────────┐ │   │
│  │  │  conversations = new Map<sessionId, Message[]>()           │ │   │
│  │  │  • Stores chat history per session                         │ │   │
│  │  │  • Max 50 messages per session                             │ │   │
│  │  │  • Cleared on server restart                               │ │   │
│  │  └────────────────────────────────────────────────────────────┘ │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         EXTERNAL SERVICES                                │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │                    Google Gemini API                             │   │
│  │  • Model: gemini-2.0-flash                                      │   │
│  │  • Purpose: Natural language understanding                      │   │
│  │  • Context: Last 10 messages for conversation history          │   │
│  └─────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────┘
```

### Component Interaction Flow

```
User Input → QueryParser → Intent Detection → API Call → Gemini/Static Data → Response → UI Update
```

---

## 3. 📐 Low-Level Design (LLD)

### 3.1 Frontend Components

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main chat interface
│   ├── globals.css         # Global styles
│   └── trains/
│       ├── page.tsx        # Train listing page
│       └── [trainNumber]/
│           └── page.tsx    # Individual train page
│
├── components/
│   ├── ChatMessage.tsx     # Message display component
│   ├── ChatInput.tsx       # Input with suggestions
│   ├── LiveStatusCard.tsx  # Train info card
│   ├── ScheduleCard.tsx    # Schedule display
│   ├── TrainSearchCard.tsx # Search results
│   ├── StationInfoCard.tsx # Station details
│   ├── PNRCard.tsx         # PNR status
│   ├── TrainCard.tsx       # Individual train card
│   ├── Disclaimer.tsx      # Data disclaimer
│   └── LoadingIndicator.tsx
│
├── services/
│   ├── queryParser.ts      # NLP intent detection
│   ├── trainApi.ts         # API calls + session management
│   └── railwayData.ts      # Static data access
│
├── types/
│   └── train.ts            # TypeScript interfaces
│
└── data/
    └── railway/
        ├── trains.json     # 5,208 trains
        └── stations.json   # 8,975 stations
```

### 3.2 Backend Structure

```
backend/
├── src/
│   ├── index.js            # Express server entry
│   │
│   ├── routes/
│   │   ├── chatRoutes.js   # POST /api/chat
│   │   ├── trainRoutes.js  # GET /api/trains
│   │   ├── stationRoutes.js
│   │   ├── statusRoutes.js
│   │   └── index.js        # Route aggregator
│   │
│   ├── llm/
│   │   ├── intentParser.js # Intent detection
│   │   ├── chatEngine.js   # Main chat logic
│   │   ├── geminiService.js # Gemini API wrapper
│   │   └── index.js
│   │
│   ├── tools/
│   │   ├── trainSearch.js  # Search logic
│   │   ├── timetable.js    # Schedule retrieval
│   │   ├── delayAnalysis.js
│   │   └── index.js
│   │
│   └── data/
│       ├── trains.js       # Static train data
│       ├── stations.js     # Static station data
│       ├── liveStatus.js   # Simulated status
│       └── index.js
│
├── package.json
└── .env                    # GEMINI_API_KEY
```

### 3.3 Class/Module Diagrams

#### Frontend Service Classes

```typescript
// queryParser.ts - Intent Detection Module
┌─────────────────────────────────────────────────────────────┐
│                     QueryParser                              │
├─────────────────────────────────────────────────────────────┤
│ Patterns:                                                    │
│   trainNumber: /\b(\d{4,6})\b/                              │
│   pnrNumber: /\b(\d{10})\b/                                 │
│   stationCode: /\b([A-Z]{2,5})\b/i                         │
├─────────────────────────────────────────────────────────────┤
│ Methods:                                                     │
│   + parseQuery(query: string): ParsedQuery                  │
│   + generateResponse(intent, success): string               │
│   + getFollowUpSuggestions(intent): string[]               │
└─────────────────────────────────────────────────────────────┘

// trainApi.ts - API Service Module
┌─────────────────────────────────────────────────────────────┐
│                      TrainAPI                                │
├─────────────────────────────────────────────────────────────┤
│ State:                                                       │
│   - sessionId: string | null                                │
│   - API_BASE_URL: string                                    │
├─────────────────────────────────────────────────────────────┤
│ Methods:                                                     │
│   + getSessionId(): string                                  │
│   + getRecentSearches(): string[]                           │
│   + addRecentSearch(query: string): void                    │
│   + clearRecentSearches(): void                             │
│   + getPopularTrains(): {number, name}[]                    │
│   + getSuggestedQueries(): string[]                         │
│   + processQuery(parsedQuery): Promise<Result>              │
│   - processQueryLocal(parsedQuery): Promise<Result>         │
│   - getLocalLiveStatus(trainId): Result                     │
│   - getLocalSchedule(trainId): Result                       │
└─────────────────────────────────────────────────────────────┘
```

#### Backend Service Classes

```javascript
// chatEngine.js - Main Chat Processing
┌─────────────────────────────────────────────────────────────┐
│                     ChatEngine                               │
├─────────────────────────────────────────────────────────────┤
│ Storage:                                                     │
│   - conversationHistory: Map<sessionId, Message[]>          │
├─────────────────────────────────────────────────────────────┤
│ Methods:                                                     │
│   + processChat(message, sessionId): Promise<Response>      │
│   - handleWithStaticData(parsed): Response                  │
│   - handleLiveStatus(parsed): Response                      │
│   - handleTrainSearch(parsed): Response                     │
│   - handleTrainsBetween(parsed): Response                   │
│   - handleTimetable(parsed): Response                       │
│   - handleStationInfo(parsed): Response                     │
│   - handlePNRStatus(parsed): Response                       │
│   - handleGreeting(): Response                              │
│   - handleHelp(): Response                                  │
│   - handleUnknown(parsed): Response                         │
└─────────────────────────────────────────────────────────────┘

// geminiService.js - Gemini AI Integration
┌─────────────────────────────────────────────────────────────┐
│                   GeminiService                              │
├─────────────────────────────────────────────────────────────┤
│ Config:                                                      │
│   - model: "gemini-2.0-flash"                               │
│   - apiKey: process.env.GEMINI_API_KEY                      │
├─────────────────────────────────────────────────────────────┤
│ Methods:                                                     │
│   + queryGemini(message, history): Promise<GeminiResponse>  │
│   + queryGeminiWithSearch(message): Promise<GeminiResponse> │
│   - buildPrompt(message, history): string                   │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. 🔄 Data Flow & Architecture

### Request Flow Sequence Diagram

```
┌──────┐    ┌──────────┐    ┌─────────┐    ┌───────────┐    ┌────────┐
│ User │    │ Frontend │    │ Backend │    │  Gemini   │    │  Data  │
└──┬───┘    └────┬─────┘    └────┬────┘    └─────┬─────┘    └───┬────┘
   │             │               │               │              │
   │ Type query  │               │               │              │
   │────────────>│               │               │              │
   │             │               │               │              │
   │             │ parseQuery()  │               │              │
   │             │──────────────>│               │              │
   │             │               │               │              │
   │             │ POST /api/chat│               │              │
   │             │──────────────>│               │              │
   │             │               │               │              │
   │             │               │ queryGemini() │              │
   │             │               │──────────────>│              │
   │             │               │               │              │
   │             │               │   AI Response │              │
   │             │               │<──────────────│              │
   │             │               │               │              │
   │             │    OR (fallback)              │              │
   │             │               │ getTrainData()│              │
   │             │               │──────────────────────────────>│
   │             │               │               │   Train Data │
   │             │               │<──────────────────────────────│
   │             │               │               │              │
   │             │  JSON Response│               │              │
   │             │<──────────────│               │              │
   │             │               │               │              │
   │             │ Update State  │               │              │
   │             │──────────────>│               │              │
   │             │               │               │              │
   │ Show Result │               │               │              │
   │<────────────│               │               │              │
```

### State Management Flow

```typescript
// Frontend State Flow
┌─────────────────────────────────────────────────────────────┐
│                    React Component State                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐     ┌──────────────┐     ┌─────────────┐  │
│  │  messages   │────>│   isLoading  │────>│ suggestions │  │
│  │  Message[]  │     │   boolean    │     │  string[]   │  │
│  └─────────────┘     └──────────────┘     └─────────────┘  │
│         │                   │                    │          │
│         ▼                   ▼                    ▼          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                    UI Render                         │   │
│  │  • ChatMessage components                           │   │
│  │  • LoadingIndicator                                 │   │
│  │  • Suggestion buttons                               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘

// localStorage State
┌─────────────────────────────────────────────────────────────┐
│                    Persistent Storage                        │
├─────────────────────────────────────────────────────────────┤
│  railquery_session_id: "session_1703356789_abc123"         │
│  railquery_recent_searches: ["train 12301", "Delhi Mumbai"] │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. 🔌 API Design

### REST API Endpoints

```yaml
# Chat Endpoint (Main)
POST /api/chat
  Request:
    {
      "message": "Where is train 12301?",
      "sessionId": "session_xxx_xxx"
    }
  Response:
    {
      "success": true,
      "sessionId": "session_xxx_xxx",
      "query": "Where is train 12301?",
      "intent": "live_status",
      "confidence": 0.95,
      "response": {
        "success": true,
        "message": "Train 12301 is Howrah Rajdhani Express...",
        "source": "gemini-ai"
      },
      "processingTime": "1234ms"
    }

# Train Search
GET /api/trains/search?q=rajdhani
  Response:
    {
      "success": true,
      "count": 15,
      "trains": [...]
    }

# Train Details
GET /api/trains/:trainNumber
  Response:
    {
      "success": true,
      "train": {
        "trainNumber": "12301",
        "trainName": "Howrah Rajdhani Express",
        "source": {...},
        "destination": {...}
      }
    }

# Station Info
GET /api/stations/:stationCode
  Response:
    {
      "success": true,
      "station": {...},
      "arrivals": [...],
      "departures": [...]
    }

# Health Check
GET /api/status
  Response:
    {
      "status": "healthy",
      "service": "RailQuery API",
      "version": "1.0.0",
      "geminiEnabled": true
    }
```

---

## 6. 💾 Data Schema

### TypeScript Interfaces (Frontend)

```typescript
// src/types/train.ts

interface Train {
  trainNumber: string;
  trainName: string;
  trainType: 'Rajdhani' | 'Shatabdi' | 'Express' | 'Superfast';
  source: Station;
  destination: Station;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  distance?: number;
  classes: string[];
  runningDays: string[];
  zone: string;
}

interface Station {
  code: string;
  name: string;
  city?: string;
  state?: string;
  zone?: string;
  platforms?: number;
  coordinates?: { lat: number; lng: number };
}

interface LiveStatus {
  trainNumber: string;
  trainName: string;
  currentStation?: Station;
  lastStation?: Station;
  nextStation?: Station;
  delay?: number;
  status: 'on-time' | 'delayed' | 'early' | 'cancelled' | 'unknown';
  lastUpdated?: string;
  expectedArrival?: string;
  scheduledArrival?: string;
  route?: StationStop[];
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  data?: {
    type: 'live-status' | 'schedule' | 'pnr' | 'search' | 'station-info';
    payload: LiveStatus | TrainSchedule | PNRStatus | StationInfo | SearchResult;
  };
}

interface ParsedQuery {
  originalQuery: string;
  intent: QueryIntent;
  entities: {
    trainNumber?: string;
    trainName?: string;
    sourceStation?: string;
    destinationStation?: string;
    stationCode?: string;
    pnrNumber?: string;
    date?: string;
  };
  confidence: number;
}

type QueryIntent = 
  | 'live-status' 
  | 'schedule' 
  | 'pnr-status' 
  | 'trains-between' 
  | 'station-info' 
  | 'greeting' 
  | 'help' 
  | 'unknown';
```

---

## 7. 💻 Code Implementation

### 7.1 Intent Detection (NLP)

```typescript
// src/services/queryParser.ts

const intentPatterns: { pattern: RegExp; intent: QueryIntent }[] = [
  // Help - check early
  { pattern: /^help$/i, intent: 'help' },
  { pattern: /\bhelp\b|what\s+can\s+you\s+do/i, intent: 'help' },
  
  // Greeting
  { pattern: /^(hi|hello|hey|namaste)\b/i, intent: 'greeting' },
  
  // Live status
  { pattern: /where\s+is|running\s+status|live\s+status|track/i, intent: 'live-status' },
  { pattern: /^train\s+\d+/i, intent: 'live-status' },
  
  // Schedule
  { pattern: /schedule|time\s*table|route|stops/i, intent: 'schedule' },
  
  // PNR
  { pattern: /pnr|booking\s+status|ticket\s+status/i, intent: 'pnr-status' },
  
  // Trains between
  { pattern: /trains?\s+(from|between)|from\s+.*\s+to/i, intent: 'trains-between' },
  
  // Station info
  { pattern: /arrivals?\s+at|departures?\s+at|trains?\s+at/i, intent: 'station-info' },
];

export function parseQuery(query: string): ParsedQuery {
  const normalizedQuery = query.toLowerCase().trim();
  
  // 1. Detect intent
  let intent: QueryIntent = 'unknown';
  for (const { pattern, intent: matchIntent } of intentPatterns) {
    if (pattern.test(normalizedQuery)) {
      intent = matchIntent;
      break;
    }
  }
  
  // 2. Extract entities
  const trainNumber = query.match(/\b(\d{4,6})\b/)?.[1];
  const pnrNumber = query.match(/\b(\d{10})\b/)?.[1];
  
  // 3. If just a number, assume train lookup
  if (intent === 'unknown' && trainNumber) {
    intent = 'live-status';
  }
  
  return {
    originalQuery: query,
    intent,
    entities: { trainNumber, pnrNumber },
    confidence: intent !== 'unknown' ? 0.9 : 0.3
  };
}
```

### 7.2 Gemini AI Integration

```javascript
// backend/src/llm/geminiService.js

import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

export async function queryGemini(message, conversationHistory = []) {
  try {
    // Build context from history
    const historyContext = conversationHistory
      .slice(-10)  // Last 10 messages
      .map(msg => `${msg.role}: ${msg.content}`)
      .join('\n');
    
    // Build prompt
    const prompt = `You are RailQuery, an Indian Railway information assistant.

CONTEXT:
${historyContext}

USER QUERY: ${message}

INSTRUCTIONS:
1. Provide accurate Indian Railway information
2. Include train numbers, timings, and routes when relevant
3. For live status, direct users to NTES (enquiry.indianrail.gov.in)
4. For booking, direct users to IRCTC (irctc.co.in)

RESPONSE:`;

    const result = await model.generateContent(prompt);
    return {
      success: true,
      message: result.response.text()
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
```

### 7.3 Session Management

```typescript
// src/services/trainApi.ts

let sessionId: string | null = null;

function getSessionId(): string {
  if (typeof window === 'undefined') return 'server-session';
  
  if (!sessionId) {
    sessionId = localStorage.getItem('railquery_session_id');
    if (!sessionId) {
      sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('railquery_session_id', sessionId);
    }
  }
  return sessionId;
}

export async function processQuery(parsedQuery: ParsedQuery) {
  addRecentSearch(parsedQuery.originalQuery);
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message: parsedQuery.originalQuery,
        sessionId: getSessionId()
      }),
    });
    
    if (response.ok) {
      return transformResponse(await response.json());
    }
  } catch (error) {
    // Fallback to local data
  }
  return processQueryLocal(parsedQuery);
}
```

---

## 8. 🎯 Interview Q&A

### Basic Level

**Q1: What is the tech stack used?**
```
Frontend: Next.js 14 + React 18 + TypeScript + Tailwind CSS
Backend: Node.js 18 + Express.js
AI: Google Gemini 2.0 Flash
Data: Static JSON files (5,200+ trains)
```

**Q2: Why Next.js instead of plain React?**
```
1. Server-Side Rendering (SSR) for SEO
2. App Router for file-based routing
3. Built-in optimization
4. Easy deployment
```

**Q3: How does intent detection work?**
```
Pattern matching with regex → Extract entities → Assign confidence → Return ParsedQuery
```

### Intermediate Level

**Q4: Explain the chat context management**
```javascript
// Backend stores history per session
const conversationHistory = new Map<sessionId, Message[]>();

// Pass last 10 messages to Gemini as context
// Gemini considers previous conversation
```

**Q5: How do you handle API failures?**
```typescript
try {
  // Primary: Call Gemini API
  const response = await fetch(...);
} catch (error) {
  // Fallback: Use local static data
  return processQueryLocal(parsedQuery);
}
```

### Advanced Level

**Q6: How would you scale to production?**
```
1. Database: Redis for sessions
2. Caching: Redis cache for responses
3. Rate Limiting: Per-IP limits
4. Load Balancing: nginx
5. Monitoring: Prometheus + Grafana
```

**Q7: How does Gemini context window work?**
```javascript
// Only send last 10 messages (not entire history)
const historyContext = conversationHistory
  .slice(-10)
  .map(msg => `${msg.role}: ${msg.content}`)
  .join('\n');
```

---

## 📊 Summary

| Aspect | Implementation |
|--------|----------------|
| **Frontend** | Next.js 14 + React + TypeScript |
| **Backend** | Node.js + Express |
| **AI/NLP** | Google Gemini 2.0 Flash |
| **State** | React Hooks + localStorage |
| **Styling** | Tailwind CSS |
| **Data** | Static JSON (5,200+ trains) |
| **Session** | In-memory Map + localStorage |

---

## 🔗 Links

- **NTES (Live Status)**: https://enquiry.indianrail.gov.in
- **IRCTC (Booking)**: https://www.irctc.co.in
- **Data Source**: DataMeet Indian Railways (Open Source)

---

*Documentation created for RailQuery - AI-Powered Indian Railway Enquiry System*

