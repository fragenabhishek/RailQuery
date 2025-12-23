import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Train, ArrowLeft, Clock, MapPin, Calendar, Utensils, Zap, Share2 } from 'lucide-react';
import { Disclaimer } from '@/components/Disclaimer';
import { LiveStatusLinks } from '@/components/LiveStatusLinks';
import { RouteVisualization } from '@/components/RouteVisualization';
import { FareEstimator } from '@/components/FareEstimator';
import { DelayAnalysis, MOCK_DELAY_DATA } from '@/components/DelayAnalysis';

// Train data (would normally come from API/database)
const TRAINS_DATA: Record<string, any> = {
  '12301': {
    number: '12301',
    name: 'Howrah Rajdhani Express',
    type: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'HWH', name: 'Howrah Junction' },
    departure: '16:55',
    arrival: '09:55',
    duration: '17:00',
    distance: 1447,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A'],
    avgSpeed: 85,
    pantryAvailable: true,
    zone: 'ER',
    route: [
      { code: 'NDLS', name: 'New Delhi', arrival: null, departure: '16:55', day: 1, distance: 0, halt: 0 },
      { code: 'CNB', name: 'Kanpur Central', arrival: '22:38', departure: '22:43', day: 1, distance: 440, halt: 5 },
      { code: 'ALD', name: 'Prayagraj Junction', arrival: '00:35', departure: '00:40', day: 2, distance: 634, halt: 5 },
      { code: 'MGS', name: 'Mughal Sarai', arrival: '02:55', departure: '03:00', day: 2, distance: 792, halt: 5 },
      { code: 'GAYA', name: 'Gaya Junction', arrival: '04:55', departure: '05:00', day: 2, distance: 997, halt: 5 },
      { code: 'DHN', name: 'Dhanbad Junction', arrival: '07:13', departure: '07:18', day: 2, distance: 1193, halt: 5 },
      { code: 'HWH', name: 'Howrah Junction', arrival: '09:55', departure: null, day: 2, distance: 1447, halt: 0 }
    ]
  },
  '12951': {
    number: '12951',
    name: 'Mumbai Rajdhani Express',
    type: 'Rajdhani',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BCT', name: 'Mumbai Central' },
    departure: '16:25',
    arrival: '08:35',
    duration: '16:10',
    distance: 1384,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['1A', '2A', '3A'],
    avgSpeed: 86,
    pantryAvailable: true,
    zone: 'WR',
    route: [
      { code: 'NDLS', name: 'New Delhi', arrival: null, departure: '16:25', day: 1, distance: 0, halt: 0 },
      { code: 'KOTA', name: 'Kota Junction', arrival: '22:03', departure: '22:08', day: 1, distance: 465, halt: 5 },
      { code: 'RTM', name: 'Ratlam Junction', arrival: '00:40', departure: '00:45', day: 2, distance: 722, halt: 5 },
      { code: 'BRC', name: 'Vadodara Junction', arrival: '03:25', departure: '03:35', day: 2, distance: 952, halt: 10 },
      { code: 'ST', name: 'Surat', arrival: '05:05', departure: '05:15', day: 2, distance: 1092, halt: 10 },
      { code: 'BCT', name: 'Mumbai Central', arrival: '08:35', departure: null, day: 2, distance: 1384, halt: 0 }
    ]
  },
  '22435': {
    number: '22435',
    name: 'Vande Bharat Express',
    type: 'Vande Bharat',
    source: { code: 'NDLS', name: 'New Delhi' },
    destination: { code: 'BSB', name: 'Varanasi Junction' },
    departure: '06:00',
    arrival: '14:00',
    duration: '08:00',
    distance: 759,
    runDays: [1, 2, 3, 4, 5, 6, 7],
    classes: ['EC', 'CC'],
    avgSpeed: 95,
    pantryAvailable: true,
    zone: 'NR',
    route: [
      { code: 'NDLS', name: 'New Delhi', arrival: null, departure: '06:00', day: 1, distance: 0, halt: 0 },
      { code: 'CNB', name: 'Kanpur Central', arrival: '09:10', departure: '09:12', day: 1, distance: 440, halt: 2 },
      { code: 'ALD', name: 'Prayagraj Junction', arrival: '10:50', departure: '10:55', day: 1, distance: 634, halt: 5 },
      { code: 'BSB', name: 'Varanasi Junction', arrival: '14:00', departure: null, day: 1, distance: 759, halt: 0 }
    ]
  },
};

const DAY_NAMES = ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

type Props = {
  params: { trainNumber: string }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const train = TRAINS_DATA[params.trainNumber];
  
  if (!train) {
    return { title: 'Train Not Found | RailQuery' };
  }

  const title = `${train.number} ${train.name} - Schedule, Route, Stops | RailQuery`;
  const description = `${train.name} (${train.number}) runs from ${train.source.name} to ${train.destination.name}. Duration: ${train.duration}. Classes: ${train.classes.join(', ')}. View complete schedule, route map, and fare estimates.`;

  return {
    title,
    description,
    keywords: [
      train.number,
      train.name,
      `${train.number} schedule`,
      `${train.number} route`,
      `${train.number} running status`,
      `${train.source.code} to ${train.destination.code}`,
      `${train.source.name} to ${train.destination.name} train`,
      train.type,
      'Indian Railways',
      'train schedule',
    ],
    openGraph: {
      title: `${train.number} ${train.name} | RailQuery`,
      description: `Track ${train.name} schedule, route, and stops. ${train.source.name} to ${train.destination.name}.`,
      url: `https://railquery.in/trains/${train.number}`,
      siteName: 'RailQuery',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${train.number} ${train.name}`,
      description: `${train.source.name} → ${train.destination.name} | ${train.duration}`,
    },
    alternates: {
      canonical: `https://railquery.in/trains/${train.number}`,
    },
  };
}

// Generate static params for popular trains
export async function generateStaticParams() {
  return Object.keys(TRAINS_DATA).map(trainNumber => ({
    trainNumber,
  }));
}

export default function TrainDetailPage({ params }: Props) {
  const train = TRAINS_DATA[params.trainNumber];
  
  if (!train) {
    notFound();
  }

  const delayData = MOCK_DELAY_DATA[params.trainNumber];
  const isDaily = train.runDays.length === 7;

  // Schema.org structured data
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TrainTrip',
    trainNumber: train.number,
    trainName: train.name,
    departureStation: {
      '@type': 'TrainStation',
      name: train.source.name,
      stationCode: train.source.code,
    },
    arrivalStation: {
      '@type': 'TrainStation',
      name: train.destination.name,
      stationCode: train.destination.code,
    },
    departureTime: train.departure,
    arrivalTime: train.arrival,
    provider: {
      '@type': 'Organization',
      name: 'Indian Railways',
    },
  };

  return (
    <>
      {/* Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen animated-gradient">
        {/* Disclaimer Banner */}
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
          {/* Train Header */}
          <div className="glass rounded-2xl p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium
                    ${train.type === 'Rajdhani' ? 'bg-red-500/20 text-red-400' :
                      train.type === 'Vande Bharat' ? 'bg-orange-500/20 text-orange-400' :
                      train.type === 'Shatabdi' ? 'bg-blue-500/20 text-blue-400' :
                      'bg-gray-500/20 text-gray-400'}`}>
                    {train.type}
                  </span>
                  {train.pantryAvailable && (
                    <span className="flex items-center gap-1 text-sm text-gray-400">
                      <Utensils className="w-4 h-4" /> Pantry
                    </span>
                  )}
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {train.name}
                </h1>
                <p className="text-gray-400">Train No. {train.number} • {train.zone} Zone</p>
              </div>
              
              <div className="flex gap-2">
                <button className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg
                               text-gray-400 hover:bg-white/10 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* Journey summary */}
            <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-6 
                          p-4 bg-white/5 rounded-xl">
              <div className="text-center md:text-left">
                <div className="text-3xl font-bold text-green-400">{train.departure}</div>
                <div className="font-mono text-orange-400">{train.source.code}</div>
                <div className="text-sm text-gray-400">{train.source.name}</div>
              </div>
              
              <div className="flex-1 flex flex-col items-center">
                <div className="flex items-center gap-2 text-gray-400 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-semibold">{train.duration}</span>
                </div>
                <div className="w-full max-w-[200px] border-t-2 border-dashed border-gray-600 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                                bg-gray-900/80 px-3 py-1 rounded-full">
                    <Train className="w-5 h-5 text-orange-400" />
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-500 mt-2 text-sm">
                  <MapPin className="w-4 h-4" />
                  <span>{train.distance} km</span>
                  <span>•</span>
                  <Zap className="w-4 h-4" />
                  <span>{train.avgSpeed} km/h avg</span>
                </div>
              </div>
              
              <div className="text-center md:text-right">
                <div className="text-3xl font-bold text-red-400">{train.arrival}</div>
                <div className="font-mono text-orange-400">{train.destination.code}</div>
                <div className="text-sm text-gray-400">{train.destination.name}</div>
              </div>
            </div>

            {/* Running days & classes */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-400">
                  {isDaily ? 'Runs Daily' : `Runs on ${train.runDays.map((d: number) => DAY_NAMES[d]).join(', ')}`}
                </span>
              </div>
              <div className="flex gap-2">
                {train.classes.map((cls: string) => (
                  <span key={cls} className="px-3 py-1 bg-white/10 rounded-lg text-sm text-gray-300">
                    {cls}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Main content grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Left column - Route & Live Status */}
            <div className="md:col-span-2 space-y-6">
              <RouteVisualization
                trainNumber={train.number}
                trainName={train.name}
                route={train.route}
                variant="vertical"
              />
              
              <LiveStatusLinks trainNumber={train.number} variant="card" />
            </div>

            {/* Right column - Fare & Delay */}
            <div className="space-y-6">
              <FareEstimator
                distance={train.distance}
                trainType={train.type}
                availableClasses={train.classes}
              />
              
              {delayData && (
                <DelayAnalysis {...delayData} />
              )}
              
              <Disclaimer variant="card" />
            </div>
          </div>

          {/* SEO Content */}
          <section className="mt-12 glass-dark rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">
              About {train.number} {train.name}
            </h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-400">
              <p>
                The <strong>{train.name}</strong> (Train No. {train.number}) is a premium {train.type} train 
                operated by Indian Railways. It runs between <strong>{train.source.name}</strong> ({train.source.code}) 
                and <strong>{train.destination.name}</strong> ({train.destination.code}), covering a distance 
                of {train.distance} km in approximately {train.duration}.
              </p>
              <p>
                This train operates {isDaily ? 'daily' : `on ${train.runDays.map((d: number) => DAY_NAMES[d]).join(', ')}`} and 
                offers {train.classes.join(', ')} class accommodations. 
                {train.pantryAvailable && ' Pantry car facilities are available on this train.'}
              </p>
              <p>
                With an average speed of {train.avgSpeed} km/h, the {train.name} is one of the popular trains 
                on the {train.source.name} - {train.destination.name} route under the {train.zone} (
                {train.zone === 'ER' ? 'Eastern Railway' : 
                 train.zone === 'WR' ? 'Western Railway' : 
                 train.zone === 'NR' ? 'Northern Railway' : train.zone}) zone.
              </p>
            </div>
          </section>
        </main>

        {/* Footer */}
        <Disclaimer variant="footer" />
      </div>
    </>
  );
}
