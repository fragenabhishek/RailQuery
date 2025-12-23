# 🚂 RailQuery - AI-Powered Indian Railway Enquiry

[![Website](https://img.shields.io/badge/Website-railquery.in-orange)](https://railquery.in)
[![API](https://img.shields.io/badge/API-railquery.ai-blue)](https://railquery.ai)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![Node.js](https://img.shields.io/badge/Node.js-18+-brightgreen)](https://nodejs.org)

**RailQuery** is an open-source, AI-powered Indian Railway enquiry system. Ask questions naturally and get instant information about train status, schedules, PNR status, and more.

🌐 **Website:** [railquery.in](https://railquery.in)  
🤖 **API:** [railquery.ai](https://railquery.ai)

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🗣️ **Natural Language Queries** | Ask questions like "Where is Rajdhani Express?" |
| 🚂 **Live Train Tracking** | Real-time train location with delay information |
| 📋 **Train Schedules** | Complete route with arrival/departure times |
| 🎫 **PNR Status** | Check your booking status instantly |
| 🔍 **Train Search** | Find trains between any two stations |
| 🏛️ **Station Info** | Arrivals and departures at any station |
| 📊 **Delay Analysis** | Historical delay patterns and predictions |

---

## 🎯 Example Queries

```
"Where is train 12301?"
"Track Rajdhani Express"
"Show schedule of Shatabdi"
"Trains from Delhi to Mumbai"
"Check PNR 1234567890"
"Arrivals at NDLS"
"Is train 12951 usually on time?"
"Delay analysis of 12301"
```

---

## 🏗️ Project Structure

```
railquery/
├── 📱 Frontend (Next.js 14 + React + TypeScript)
│   ├── src/
│   │   ├── app/           # Pages & layouts with SEO
│   │   ├── components/    # UI components
│   │   ├── services/      # Query parser & API
│   │   └── types/         # TypeScript interfaces
│   └── package.json
│
└── 🖥️ Backend (Node.js 18 + Express)
    └── src/
        ├── data/          # Static railway datasets
        ├── tools/         # Business logic layer
        ├── llm/           # Natural language processing
        ├── routes/        # Express API routes
        └── index.js       # Server entry point
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/railquery/railquery.git
cd railquery

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

### Running the Application

**Terminal 1 - Backend API (Port 3001):**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend (Port 3000):**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔌 API Reference

### Base URL
```
https://api.railquery.ai  (Production)
http://localhost:3001     (Development)
```

### Chat API (Natural Language)

```bash
POST /api/chat
Content-Type: application/json

{
  "message": "Where is train 12301?"
}
```

### REST APIs

| Endpoint | Description |
|----------|-------------|
| `GET /api/trains/search` | Search trains |
| `GET /api/trains/:number/timetable` | Get train schedule |
| `GET /api/status/live/:number` | Live train status |
| `GET /api/status/delay/:number` | Delay analysis |
| `GET /api/stations/:code/trains` | Station arrivals/departures |

### Example Response

```json
{
  "success": true,
  "message": "⚡ 12301 Howrah Rajdhani Express is running with 8 min delay",
  "status": {
    "trainNumber": "12301",
    "trainName": "Howrah Rajdhani Express",
    "currentPosition": {
      "station": "Kanpur Central",
      "platform": 3
    },
    "delay": {
      "minutes": 8,
      "status": "SLIGHT DELAY"
    }
  }
}
```

---

## 📊 Data Sources

RailQuery uses **static datasets** for demonstration:

- **60+ major stations** across India
- **15+ popular trains** (Rajdhani, Shatabdi, Vande Bharat, etc.)
- **Simulated live status** with realistic delays
- **Historical delay patterns** for analysis

**No scraping or unauthorized API calls** - fully compliant with Indian Railways policies.

---

## 🎨 Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14, React 18, TypeScript, Tailwind CSS |
| **Backend** | Node.js 18, Express.js |
| **NLP** | Custom intent parser with pattern matching |
| **Styling** | Tailwind CSS, Lucide Icons, Framer Motion |

---

## 🌍 SEO Optimized

RailQuery is built with SEO best practices:

- ✅ Server-side rendering (Next.js)
- ✅ Semantic HTML structure
- ✅ Open Graph & Twitter cards
- ✅ Structured data ready
- ✅ Mobile-first responsive design
- ✅ Fast Core Web Vitals

**Target Keywords:** train running status, live train status, PNR status, train enquiry, Indian Railways, NTES

---

## 🔮 Roadmap

- [ ] Real NTES API integration
- [ ] Voice input support
- [ ] Multi-language (Hindi, Tamil, etc.)
- [ ] Push notifications for delays
- [ ] PWA with offline support
- [ ] Train fare calculator
- [ ] Seat availability
- [ ] Map-based tracking

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

```bash
# Fork the repository
# Create your feature branch
git checkout -b feature/amazing-feature

# Commit your changes
git commit -m 'Add amazing feature'

# Push to the branch
git push origin feature/amazing-feature

# Open a Pull Request
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- Indian Railways for inspiring this project
- NTES for the data format reference
- Next.js team for the amazing framework
- Lucide for beautiful icons

---

<div align="center">

**Made with ❤️ for Indian Railway travelers**

[Website](https://railquery.in) • [API Docs](https://railquery.ai) • [GitHub](https://github.com/railquery/railquery)

</div>
