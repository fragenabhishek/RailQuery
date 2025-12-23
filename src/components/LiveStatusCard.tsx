'use client';

import { LiveStatus } from '@/types/train';
import { 
  Train, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  ChevronRight,
  Navigation
} from 'lucide-react';

interface LiveStatusCardProps {
  status: LiveStatus;
}

export function LiveStatusCard({ status }: LiveStatusCardProps) {
  const getStatusColor = () => {
    switch (status.status) {
      case 'on-time':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      case 'early':
        return 'text-blue-400 bg-blue-500/20 border-blue-500/30';
      case 'delayed':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'cancelled':
        return 'text-red-500 bg-red-500/20 border-red-500/30';
      default:
        return 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30';
    }
  };

  const getStatusIcon = () => {
    switch (status.status) {
      case 'on-time':
      case 'early':
        return <CheckCircle className="w-4 h-4" />;
      case 'delayed':
      case 'cancelled':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const formatDelay = (delay: number) => {
    if (delay === 0) return 'On Time';
    if (delay < 0) return `${Math.abs(delay)} min early`;
    return `${delay} min late`;
  };

  return (
    <div className="glass rounded-xl overflow-hidden mt-2">
      {/* Header */}
      <div className="bg-gradient-to-r from-rail-blue to-indigo-900 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500/20 p-2 rounded-lg">
              <Train className="w-6 h-6 text-orange-400 train-running" />
            </div>
            <div>
              <h3 className="font-semibold text-white">{status.trainName}</h3>
              <p className="text-sm text-gray-300 font-mono">{status.trainNumber}</p>
            </div>
          </div>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${getStatusColor()}`}>
            {getStatusIcon()}
            <span className="text-sm font-medium capitalize">{status.status}</span>
          </div>
        </div>
      </div>

      {/* Current Position */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
          <Navigation className="w-4 h-4 text-orange-400" />
          <span>Current Position</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <p className="text-lg font-semibold text-white">{status.currentStation.name}</p>
            <p className="text-sm text-gray-400">{status.currentStation.code}</p>
          </div>
          <div className="text-right">
            <p className={`text-lg font-bold ${status.delay > 0 ? 'text-red-400' : status.delay < 0 ? 'text-blue-400' : 'text-green-400'}`}>
              {formatDelay(status.delay)}
            </p>
          </div>
        </div>
      </div>

      {/* Journey Progress */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center justify-between text-sm mb-3">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
            <span className="text-gray-400">Last: <span className="text-white">{status.lastStation.name}</span></span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-500" />
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-gray-400">Next: <span className="text-white">{status.nextStation.name}</span></span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="relative h-2 bg-white/10 rounded-full overflow-hidden">
          <div 
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-500 to-orange-500 rounded-full"
            style={{ width: '60%' }}
          />
          <div 
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-lg"
            style={{ left: 'calc(60% - 8px)' }}
          />
        </div>
      </div>

      {/* Expected Arrival */}
      <div className="p-4 bg-white/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <Clock className="w-4 h-4 text-gray-400" />
            <span className="text-gray-400">Expected at destination</span>
          </div>
          <div className="text-right">
            <p className="font-semibold text-white">{status.expectedArrival}</p>
            <p className="text-xs text-gray-500">Scheduled: {status.scheduledArrival}</p>
          </div>
        </div>
      </div>

      {/* Route Preview */}
      {status.route && status.route.length > 0 && (
        <div className="p-4 border-t border-white/5">
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-3">Route Overview</p>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {status.route.slice(0, 6).map((stop, index) => (
              <div 
                key={index} 
                className={`flex items-center gap-3 p-2 rounded-lg ${
                  stop.status === 'current' ? 'bg-orange-500/10 border border-orange-500/30' : 
                  stop.status === 'departed' ? 'opacity-60' : ''
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${
                  stop.status === 'departed' ? 'bg-green-500' :
                  stop.status === 'current' ? 'bg-orange-500 animate-pulse' :
                  'bg-gray-500'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm truncate ${stop.status === 'current' ? 'text-orange-400 font-medium' : 'text-gray-300'}`}>
                    {stop.station.name}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <p className="text-gray-400">{stop.scheduledArrival}</p>
                  {stop.delay > 0 && (
                    <p className="text-red-400">+{stop.delay}m</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Last Updated */}
      <div className="px-4 py-2 bg-black/20 text-center">
        <p className="text-xs text-gray-500">
          Last updated: {new Date(status.lastUpdated).toLocaleString('en-IN')}
        </p>
      </div>
    </div>
  );
}

