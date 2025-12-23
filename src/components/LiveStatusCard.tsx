'use client';

import { LiveStatus } from '@/types/train';
import { 
  Train, 
  MapPin, 
  Clock, 
  Calendar,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

interface LiveStatusCardProps {
  status: LiveStatus;
}

/**
 * Train Info Card - Shows verified train information
 * Does NOT show fake "live" data - directs users to NTES for real-time status
 */
export function LiveStatusCard({ status }: LiveStatusCardProps) {
  if (!status) {
    return (
      <div className="glass rounded-xl overflow-hidden mt-2 p-4 text-center text-gray-400">
        <p>Train information not available</p>
      </div>
    );
  }

  const sourceStation = status.lastStation || status.route?.[0]?.station || { name: 'Origin', code: '' };
  const destStation = status.nextStation || status.route?.[status.route?.length - 1]?.station || { name: 'Destination', code: '' };

  return (
    <div className="glass rounded-xl overflow-hidden mt-2">
      {/* Header - Train Name */}
      <div className="bg-gradient-to-r from-rail-blue to-indigo-900 p-4">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500/20 p-2.5 rounded-lg">
            <Train className="w-6 h-6 text-orange-400" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-lg text-white">{status.trainName || 'Unknown Train'}</h3>
            <p className="text-sm text-orange-300 font-mono">Train No. {status.trainNumber || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Route Info - REAL DATA */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          {/* Source */}
          <div className="text-center">
            <div className="w-3 h-3 rounded-full bg-green-500 mx-auto mb-2" />
            <p className="font-semibold text-white">{sourceStation.name}</p>
            <p className="text-xs text-orange-400 font-mono">{sourceStation.code}</p>
            <p className="text-sm text-gray-400 mt-1">
              {status.route?.[0]?.scheduledDeparture || status.scheduledArrival || '--:--'}
            </p>
          </div>

          {/* Arrow */}
          <div className="flex-1 flex items-center justify-center px-4">
            <div className="flex items-center gap-2 text-gray-500">
              <div className="h-px flex-1 bg-gradient-to-r from-green-500/50 to-red-500/50" />
              <ArrowRight className="w-5 h-5 text-orange-400" />
              <div className="h-px flex-1 bg-gradient-to-r from-green-500/50 to-red-500/50" />
            </div>
          </div>

          {/* Destination */}
          <div className="text-center">
            <div className="w-3 h-3 rounded-full bg-red-500 mx-auto mb-2" />
            <p className="font-semibold text-white">{destStation.name}</p>
            <p className="text-xs text-orange-400 font-mono">{destStation.code}</p>
            <p className="text-sm text-gray-400 mt-1">
              {status.scheduledArrival || status.expectedArrival || '--:--'}
            </p>
          </div>
        </div>
      </div>

      {/* Schedule Info */}
      {status.route && status.route.length > 0 && (
        <div className="p-4 border-b border-white/10 bg-white/5">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
            <MapPin className="w-4 h-4 text-orange-400" />
            <span>Stops on this route</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {status.route.map((stop, index) => (
              <span 
                key={index}
                className={`px-2 py-1 text-xs rounded-md font-mono ${
                  index === 0 ? 'bg-green-500/20 text-green-400' :
                  index === status.route!.length - 1 ? 'bg-red-500/20 text-red-400' :
                  'bg-white/10 text-gray-400'
                }`}
              >
                {stop.station?.code || stop.station?.name || `Stop ${index + 1}`}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* PROMINENT NTES LINK - Main Action */}
      <div className="p-4 bg-gradient-to-r from-orange-600 to-red-600">
        <a 
          href={`https://enquiry.indianrail.gov.in/mntes/q?opt=TrainRunning&trainNo=${status.trainNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 text-white font-semibold py-2 hover:opacity-90 transition-opacity"
        >
          <span className="text-lg">🔴</span>
          <span>Check LIVE Running Status on NTES</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Additional Links */}
      <div className="p-3 bg-black/30 flex items-center justify-center gap-4 text-xs">
        <a 
          href={`https://enquiry.indianrail.gov.in/mntes/q?opt=TdTrn&trainNo=${status.trainNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:underline flex items-center gap-1"
        >
          📋 Full Timetable
        </a>
        <span className="text-gray-600">|</span>
        <a 
          href="https://www.irctc.co.in"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-400 hover:underline flex items-center gap-1"
        >
          🎫 Book Tickets
        </a>
      </div>

      {/* Disclaimer */}
      <div className="px-4 py-2 bg-amber-500/10 text-center border-t border-amber-500/20">
        <p className="text-xs text-amber-400">
          ⚠️ Above shows reference schedule only. For real-time status, click the NTES link above.
        </p>
      </div>
    </div>
  );
}
