'use client';

import { Train, Clock, MapPin, Calendar, ChevronRight, Utensils } from 'lucide-react';
import Link from 'next/link';

interface TrainCardProps {
  trainNumber: string;
  trainName: string;
  trainType: string;
  source: { code: string; name: string };
  destination: { code: string; name: string };
  departure: string;
  arrival: string;
  duration: string;
  distance: number;
  classes: string[];
  runDays: number[];
  pantryAvailable?: boolean;
  variant?: 'full' | 'compact' | 'search';
  estimatedFare?: number;
}

const DAY_NAMES = ['', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const TYPE_COLORS: Record<string, string> = {
  'Rajdhani': 'from-red-500 to-red-700',
  'Shatabdi': 'from-blue-500 to-blue-700',
  'Vande Bharat': 'from-orange-500 to-orange-700',
  'Duronto': 'from-purple-500 to-purple-700',
  'Superfast': 'from-green-500 to-green-700',
  'Garib Rath': 'from-yellow-500 to-yellow-700',
  'Express': 'from-gray-500 to-gray-700',
};

const TYPE_BADGES: Record<string, string> = {
  'Rajdhani': 'bg-red-500/20 text-red-400',
  'Shatabdi': 'bg-blue-500/20 text-blue-400',
  'Vande Bharat': 'bg-orange-500/20 text-orange-400',
  'Duronto': 'bg-purple-500/20 text-purple-400',
  'Superfast': 'bg-green-500/20 text-green-400',
  'Garib Rath': 'bg-yellow-500/20 text-yellow-400',
  'Express': 'bg-gray-500/20 text-gray-400',
};

export function TrainCard({
  trainNumber,
  trainName,
  trainType,
  source,
  destination,
  departure,
  arrival,
  duration,
  distance,
  classes,
  runDays,
  pantryAvailable,
  variant = 'full',
  estimatedFare,
}: TrainCardProps) {
  const badgeColor = TYPE_BADGES[trainType] || TYPE_BADGES['Express'];
  const gradientColor = TYPE_COLORS[trainType] || TYPE_COLORS['Express'];
  const isDaily = runDays.length === 7;

  if (variant === 'compact') {
    return (
      <Link href={`/trains/${trainNumber}`}>
        <div className="glass-dark rounded-lg p-3 hover:bg-white/10 transition-colors cursor-pointer group">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-mono text-orange-400">{trainNumber}</span>
              <span className="text-white text-sm">{trainName}</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-orange-400" />
          </div>
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
            <span>{source.code} → {destination.code}</span>
            <span>{duration}</span>
            <span className={badgeColor + ' px-1.5 py-0.5 rounded text-[10px]'}>{trainType}</span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'search') {
    return (
      <Link href={`/trains/${trainNumber}`}>
        <div className="glass-dark rounded-xl p-4 hover:bg-white/10 transition-all cursor-pointer group
                      border border-transparent hover:border-orange-500/30">
          {/* Header with badge */}
          <div className="flex items-start justify-between mb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${badgeColor}`}>
                  {trainType}
                </span>
                {pantryAvailable && (
                  <span className="flex items-center gap-1 text-xs text-gray-500">
                    <Utensils className="w-3 h-3" /> Pantry
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-white mt-1">{trainName}</h3>
              <p className="text-sm text-gray-500">{trainNumber}</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-white">{duration}</div>
              <div className="text-xs text-gray-500">Duration</div>
            </div>
          </div>

          {/* Journey line */}
          <div className="flex items-center gap-3 py-3">
            <div className="text-center">
              <div className="text-xl font-bold text-green-400">{departure}</div>
              <div className="font-mono text-sm text-orange-400">{source.code}</div>
              <div className="text-xs text-gray-500 truncate max-w-[80px]">{source.name}</div>
            </div>
            
            <div className="flex-1 relative">
              <div className="border-t-2 border-dashed border-gray-600" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                            bg-gray-900 px-2">
                <Train className="w-5 h-5 text-orange-400" />
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-xl font-bold text-red-400">{arrival}</div>
              <div className="font-mono text-sm text-orange-400">{destination.code}</div>
              <div className="text-xs text-gray-500 truncate max-w-[80px]">{destination.name}</div>
            </div>
          </div>

          {/* Footer info */}
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <div className="flex items-center gap-3">
              {/* Classes */}
              <div className="flex gap-1">
                {classes.slice(0, 4).map(cls => (
                  <span key={cls} className="px-1.5 py-0.5 text-xs bg-white/10 rounded text-gray-300">
                    {cls}
                  </span>
                ))}
                {classes.length > 4 && (
                  <span className="px-1.5 py-0.5 text-xs bg-white/10 rounded text-gray-500">
                    +{classes.length - 4}
                  </span>
                )}
              </div>
              
              {/* Running days */}
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Calendar className="w-3 h-3" />
                {isDaily ? 'Daily' : runDays.map(d => DAY_NAMES[d]).join(', ')}
              </div>
            </div>
            
            {estimatedFare && (
              <div className="text-right">
                <div className="text-sm text-gray-500">from</div>
                <div className="font-bold text-green-400">₹{estimatedFare.toLocaleString()}</div>
              </div>
            )}
          </div>
        </div>
      </Link>
    );
  }

  // Full variant
  return (
    <Link href={`/trains/${trainNumber}`}>
      <div className="glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer group">
        {/* Colored header */}
        <div className={`bg-gradient-to-r ${gradientColor} px-5 py-3`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Train className="w-6 h-6 text-white" />
              <div>
                <div className="font-bold text-white">{trainNumber}</div>
                <div className="text-sm text-white/80">{trainName}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-white/80">{trainType}</div>
              <div className="text-xs text-white/60">{distance} km</div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          {/* Journey details */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-2xl font-bold text-white">{departure}</div>
              <div className="font-mono text-orange-400">{source.code}</div>
              <div className="text-sm text-gray-400">{source.name}</div>
            </div>
            
            <div className="flex-1 mx-4 text-center">
              <div className="text-sm text-gray-500">{duration}</div>
              <div className="border-t border-dashed border-gray-600 my-2 relative">
                <MapPin className="w-4 h-4 text-orange-400 absolute top-1/2 left-1/2 
                                 -translate-x-1/2 -translate-y-1/2 bg-gray-900" />
              </div>
              <div className="text-xs text-gray-500">{distance} km</div>
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-white">{arrival}</div>
              <div className="font-mono text-orange-400">{destination.code}</div>
              <div className="text-sm text-gray-400">{destination.name}</div>
            </div>
          </div>

          {/* Meta info */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex gap-2">
              {classes.map(cls => (
                <span key={cls} className="px-2 py-1 bg-white/5 rounded text-gray-300 text-xs">
                  {cls}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <Calendar className="w-4 h-4" />
              {isDaily ? 'Daily' : `${runDays.length} days/week`}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default TrainCard;

