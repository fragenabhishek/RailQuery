'use client';

import { ExternalLink, MapPin, Shield, Users, Clock } from 'lucide-react';

interface LiveStatusLinksProps {
  trainNumber?: string;
  pnrNumber?: string;
  stationCode?: string;
  variant?: 'card' | 'inline' | 'buttons';
}

const OFFICIAL_SOURCES = {
  trainStatus: [
    {
      id: 'ntes',
      name: 'NTES (Official)',
      icon: Shield,
      description: 'Indian Railways Official',
      color: 'from-green-500 to-emerald-600',
      getUrl: (trainNo: string) => 
        `https://enquiry.indianrail.gov.in/mntes/q?opt=TrainRunning&trainNo=${trainNo}`,
    },
    {
      id: 'railyatri',
      name: 'RailYatri',
      icon: MapPin,
      description: 'GPS-based live tracking',
      color: 'from-blue-500 to-cyan-600',
      getUrl: (trainNo: string) => 
        `https://www.railyatri.in/live-train-status/${trainNo}`,
    },
    {
      id: 'confirmtkt',
      name: 'ConfirmTkt',
      icon: Users,
      description: 'Crowd-sourced updates',
      color: 'from-purple-500 to-pink-600',
      getUrl: (trainNo: string) => 
        `https://www.confirmtkt.com/train-running-status/${trainNo}`,
    },
    {
      id: 'trainman',
      name: 'Trainman',
      icon: Clock,
      description: 'Detailed tracking',
      color: 'from-orange-500 to-red-600',
      getUrl: (trainNo: string) => 
        `https://www.trainman.in/running-status/${trainNo}`,
    },
  ],
  pnrStatus: [
    {
      id: 'irctc',
      name: 'IRCTC (Official)',
      icon: Shield,
      description: 'Official PNR Status',
      color: 'from-green-500 to-emerald-600',
      getUrl: (pnr: string) => 
        `https://www.irctc.co.in/online-charts/pnr-status/${pnr}`,
    },
    {
      id: 'confirmtkt-pnr',
      name: 'ConfirmTkt',
      icon: Users,
      description: 'PNR with predictions',
      color: 'from-purple-500 to-pink-600',
      getUrl: (pnr: string) => 
        `https://www.confirmtkt.com/pnr-status/${pnr}`,
    },
  ],
  stationInfo: [
    {
      id: 'ntes-station',
      name: 'NTES Station',
      icon: Shield,
      description: 'Official arrivals/departures',
      color: 'from-green-500 to-emerald-600',
      getUrl: (code: string) => 
        `https://enquiry.indianrail.gov.in/mntes/q?opt=StationBoardEnquiry&subOpt=ArrDep&stnCode=${code}`,
    },
  ],
};

export function LiveStatusLinks({ 
  trainNumber, 
  pnrNumber, 
  stationCode,
  variant = 'card' 
}: LiveStatusLinksProps) {
  
  const sources = trainNumber 
    ? OFFICIAL_SOURCES.trainStatus 
    : pnrNumber 
      ? OFFICIAL_SOURCES.pnrStatus 
      : OFFICIAL_SOURCES.stationInfo;
  
  const identifier = trainNumber || pnrNumber || stationCode || '';

  if (variant === 'buttons') {
    return (
      <div className="flex flex-wrap gap-2">
        {sources.slice(0, 2).map(source => (
          <a
            key={source.id}
            href={source.getUrl(identifier)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium
                     bg-gradient-to-r text-white rounded-lg hover:opacity-90 transition-opacity"
            style={{
              backgroundImage: `linear-gradient(to right, var(--tw-gradient-stops))`,
            }}
          >
            <source.icon className="w-4 h-4" />
            Check on {source.name}
            <ExternalLink className="w-3 h-3" />
          </a>
        ))}
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-3 text-sm">
        <span className="text-gray-400">Check live:</span>
        {sources.slice(0, 3).map((source, i) => (
          <span key={source.id}>
            <a
              href={source.getUrl(identifier)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-400 hover:underline"
            >
              {source.name}
            </a>
            {i < 2 && <span className="text-gray-600 ml-3">•</span>}
          </span>
        ))}
      </div>
    );
  }

  // Card variant (default)
  return (
    <div className="glass-dark rounded-xl p-5 border border-white/10">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        <h3 className="font-semibold text-white">Check Live Status</h3>
      </div>
      
      <p className="text-sm text-gray-400 mb-4">
        RailQuery shows scheduled times. For real-time tracking, use these official sources:
      </p>

      <div className="grid gap-3">
        {sources.map(source => {
          const Icon = source.icon;
          return (
            <a
              key={source.id}
              href={source.getUrl(identifier)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 
                       hover:bg-white/10 transition-colors group"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${source.color} 
                            flex items-center justify-center flex-shrink-0`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-white group-hover:text-orange-400 transition-colors">
                  {source.name}
                </div>
                <div className="text-xs text-gray-500">{source.description}</div>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-orange-400 transition-colors" />
            </a>
          );
        })}
      </div>

      {trainNumber && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-xs text-gray-500">
            🔍 Searching for: <span className="text-orange-400 font-mono">{trainNumber}</span>
          </p>
        </div>
      )}
    </div>
  );
}

export default LiveStatusLinks;

