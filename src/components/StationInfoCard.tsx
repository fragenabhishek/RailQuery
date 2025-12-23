'use client';

import { StationInfo } from '@/types/train';
import { Building2, ArrowDownToLine, ArrowUpFromLine, Clock, Train } from 'lucide-react';
import { useState } from 'react';

interface StationInfoCardProps {
  info: StationInfo;
}

export function StationInfoCard({ info }: StationInfoCardProps) {
  const [activeTab, setActiveTab] = useState<'arrivals' | 'departures'>('arrivals');

  if (!info) {
    return (
      <div className="glass rounded-xl overflow-hidden mt-2 p-4 text-center text-gray-400">
        <p>Station information not available</p>
      </div>
    );
  }

  const station = info.station || { name: 'Unknown Station', code: 'N/A' };
  const arrivals = info.arrivals || [];
  const departures = info.departures || [];

  const getDelayBadge = (delay: number | undefined) => {
    if (!delay || delay === 0) {
      return <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">On Time</span>;
    }
    return (
      <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/20 text-red-400">
        +{delay} min
      </span>
    );
  };

  return (
    <div className="glass rounded-xl overflow-hidden mt-2">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-900 to-cyan-900 p-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-lg">
            <Building2 className="w-6 h-6 text-teal-300" />
          </div>
          <div>
            <h3 className="font-semibold text-white">{station.name}</h3>
            <p className="text-sm text-gray-300 font-mono">{station.code}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        <button
          onClick={() => setActiveTab('arrivals')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
            activeTab === 'arrivals'
              ? 'text-green-400 border-b-2 border-green-400 bg-green-500/5'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          <ArrowDownToLine className="w-4 h-4" />
          Arrivals ({arrivals.length})
        </button>
        <button
          onClick={() => setActiveTab('departures')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${
            activeTab === 'departures'
              ? 'text-orange-400 border-b-2 border-orange-400 bg-orange-500/5'
              : 'text-gray-400 hover:text-gray-300'
          }`}
        >
          <ArrowUpFromLine className="w-4 h-4" />
          Departures ({departures.length})
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'arrivals' ? (
          <div className="space-y-3">
            {arrivals.length === 0 ? (
              <p className="text-gray-400 text-center py-4">No arrivals data available</p>
            ) : arrivals.map((arrival, index) => (
              <div
                key={index}
                className="glass-dark rounded-lg p-3 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Train className="w-4 h-4 text-green-400" />
                    <span className="font-medium text-white">{arrival?.trainName || 'Unknown'}</span>
                    <span className="text-xs text-gray-500 font-mono">{arrival?.trainNumber || 'N/A'}</span>
                  </div>
                  {getDelayBadge(arrival?.delay)}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-400">
                    From: <span className="text-gray-300">{arrival?.from?.name || 'Unknown'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-gray-500" />
                    <span className="font-mono text-green-400">{arrival?.expectedArrival || 'N/A'}</span>
                    {arrival?.platform && (
                      <span className="text-xs text-gray-500">PF {arrival.platform}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {departures.length === 0 ? (
              <p className="text-gray-400 text-center py-4">No departures data available</p>
            ) : departures.map((departure, index) => (
              <div
                key={index}
                className="glass-dark rounded-lg p-3 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Train className="w-4 h-4 text-orange-400" />
                    <span className="font-medium text-white">{departure?.trainName || 'Unknown'}</span>
                    <span className="text-xs text-gray-500 font-mono">{departure?.trainNumber || 'N/A'}</span>
                  </div>
                  {getDelayBadge(departure?.delay)}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-400">
                    To: <span className="text-gray-300">{departure?.to?.name || 'Unknown'}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3 h-3 text-gray-500" />
                    <span className="font-mono text-orange-400">{departure?.expectedDeparture || 'N/A'}</span>
                    {departure?.platform && (
                      <span className="text-xs text-gray-500">PF {departure.platform}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

