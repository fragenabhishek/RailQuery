import { Metadata } from 'next';
import Link from 'next/link';
import { Train, ArrowLeft, Search } from 'lucide-react';
import { TrainCard } from '@/components/TrainCard';
import { Disclaimer } from '@/components/Disclaimer';

export const metadata: Metadata = {
  title: 'All Trains - Indian Railway Train List | RailQuery',
  description: 'Browse complete list of Indian Railway trains with schedules, routes, and timings. Find Rajdhani, Shatabdi, Vande Bharat, and other express trains.',
  keywords: [
    'Indian trains list',
    'Rajdhani trains',
    'Shatabdi trains',
    'Vande Bharat trains',
    'train schedule India',
    'Indian Railways timetable',
  ],
  openGraph: {
    title: 'All Trains | RailQuery',
    description: 'Browse complete list of Indian Railway trains with schedules and routes.',
    url: 'https://railquery.in/trains',
    siteName: 'RailQuery',
  },
  alternates: {
    canonical: 'https://railquery.in/trains',
  },
};

// Train data
const TRAINS = [
  {
    trainNumber: '12301',
    trainName: 'Howrah Rajdhani Express',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'HWH', name: 'Howrah Junction' },
    departure: '16:55',
    arrival: '09:55',
    duration: '17:00',
    distance: 1447,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A'],
    pantryAvailable: true,
  },
  {
    trainNumber: '12951',
    trainName: 'Mumbai Rajdhani Express',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BCT', name: 'Mumbai Central' },
    departure: '16:25',
    arrival: '08:35',
    duration: '16:10',
    distance: 1384,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A'],
    pantryAvailable: true,
  },
  {
    trainNumber: '22435',
    trainName: 'Vande Bharat Express',
    trainType: 'Vande Bharat',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BSB', name: 'Varanasi Junction' },
    departure: '06:00',
    arrival: '14:00',
    duration: '08:00',
    distance: 759,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['EC', 'CC'],
    pantryAvailable: true,
  },
  {
    trainNumber: '12001',
    trainName: 'Bhopal Shatabdi Express',
    trainType: 'Shatabdi',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BPL', name: 'Bhopal Junction' },
    departure: '06:00',
    arrival: '13:40',
    duration: '07:40',
    distance: 701,
    runDays: [1, 2, 3, 4, 5, 6],
    classes: ['EC', 'CC'],
    pantryAvailable: true,
  },
  {
    trainNumber: '12627',
    trainName: 'Karnataka Express',
    trainType: 'Superfast',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'SBC', name: 'KSR Bengaluru' },
    departure: '21:15',
    arrival: '06:40',
    duration: '33:25',
    distance: 2444,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A', 'SL'],
    pantryAvailable: true,
  },
  {
    trainNumber: '12259',
    trainName: 'Duronto Express',
    trainType: 'Duronto',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'SBC', name: 'KSR Bengaluru' },
    departure: '20:20',
    arrival: '05:30',
    duration: '33:10',
    distance: 2365,
    runDays: [2, 4, 6],
    classes: ['1A', '2A', '3A'],
    pantryAvailable: true,
  },
  {
    trainNumber: '12431',
    trainName: 'Trivandrum Rajdhani',
    trainType: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'TVC', name: 'Thiruvananthapuram' },
    departure: '10:55',
    arrival: '05:05',
    duration: '42:10',
    distance: 2919,
    runDays: [3, 5],
    classes: ['1A', '2A', '3A'],
    pantryAvailable: true,
  },
  {
    trainNumber: '12203',
    trainName: 'Mumbai Garib Rath',
    trainType: 'Garib Rath',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BCT', name: 'Mumbai Central' },
    departure: '16:05',
    arrival: '08:55',
    duration: '16:50',
    distance: 1384,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['3A'],
    pantryAvailable: true,
  },
];

const TRAIN_TYPES = ['All', 'Rajdhani', 'Shatabdi', 'Vande Bharat', 'Duronto', 'Superfast', 'Garib Rath'];

export default function TrainsListPage() {
  return (
    <div className="min-h-screen animated-gradient">
      <Disclaimer variant="banner" />

      {/* Header */}
      <header className="glass border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 rounded-lg hover:bg-white/10 transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </Link>
            <div className="flex items-center gap-2">
              <Train className="w-5 h-5 text-orange-400" />
              <span className="font-display font-bold text-white">
                Rail<span className="text-orange-400">Query</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">All Trains</h1>
          <p className="text-gray-400">
            Browse {TRAINS.length} popular Indian Railway trains with schedules and routes
          </p>
        </div>

        {/* Search and filters */}
        <div className="glass rounded-xl p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search by train number or name..."
                className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg
                         text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
              {TRAIN_TYPES.map(type => (
                <button
                  key={type}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors
                    ${type === 'All' 
                      ? 'bg-orange-500 text-white' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Train list */}
        <div className="grid md:grid-cols-2 gap-4">
          {TRAINS.map(train => (
            <TrainCard
              key={train.trainNumber}
              {...train}
              variant="search"
            />
          ))}
        </div>

        {/* SEO content */}
        <section className="mt-12 glass-dark rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">About Indian Railway Trains</h2>
          <div className="prose prose-invert prose-sm max-w-none text-gray-400">
            <p>
              Indian Railways operates various types of trains to cater to different passenger needs.
              <strong> Rajdhani Express</strong> trains are premium AC trains connecting major cities to New Delhi.
              <strong> Shatabdi Express</strong> trains are day-time superfast trains with chair car seating.
              <strong> Vande Bharat Express</strong> is India&apos;s indigenous semi-high-speed train with modern amenities.
            </p>
            <p>
              <strong>Duronto Express</strong> trains are non-stop trains between major cities.
              <strong> Superfast Express</strong> trains have average speeds above 55 km/h.
              <strong> Garib Rath</strong> trains offer economical AC travel for budget-conscious passengers.
            </p>
            <p>
              Use RailQuery to explore train schedules, routes, and fare estimates. 
              For live train status and bookings, please visit the official 
              <a href="https://www.irctc.co.in" target="_blank" rel="noopener noreferrer" className="text-orange-400"> IRCTC</a> website.
            </p>
          </div>
        </section>
      </main>

      <Disclaimer variant="footer" />
    </div>
  );
}
