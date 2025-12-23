'use client';

import { Train } from '@/types/train';
import { 
  Train as TrainIcon, 
  Clock, 
  ArrowRight, 
  Calendar,
  Armchair
} from 'lucide-react';

interface TrainSearchCardProps {
  trains: Train[];
  source: string;
  destination: string;
}

export function TrainSearchCard({ trains, source, destination }: TrainSearchCardProps) {
  const getTrainTypeColor = (type: Train['trainType']) => {
    switch (type) {
      case 'Rajdhani':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Shatabdi':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Vande Bharat':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Duronto':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Superfast':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  if (trains.length === 0) {
    return (
      <div className="glass rounded-xl p-6 mt-2 text-center">
        <TrainIcon className="w-12 h-12 text-gray-500 mx-auto mb-3" />
        <p className="text-gray-400">No trains found for this route</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl overflow-hidden mt-2">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrainIcon className="w-5 h-5 text-blue-300" />
            <span className="font-semibold text-white">Available Trains</span>
          </div>
          <span className="text-sm text-blue-200">{trains.length} trains found</span>
        </div>
        <div className="flex items-center gap-2 mt-2 text-sm text-gray-300">
          <span className="capitalize">{source}</span>
          <ArrowRight className="w-4 h-4" />
          <span className="capitalize">{destination}</span>
        </div>
      </div>

      {/* Train List */}
      <div className="p-4 space-y-4 max-h-96 overflow-y-auto">
        {trains.map((train, index) => (
          <div
            key={index}
            className="glass-dark rounded-lg p-4 hover:bg-white/5 transition-colors cursor-pointer group"
          >
            {/* Train Header */}
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-white group-hover:text-orange-400 transition-colors">
                    {train.trainName}
                  </h4>
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${getTrainTypeColor(train.trainType)}`}>
                    {train.trainType}
                  </span>
                </div>
                <p className="text-sm text-gray-400 font-mono">{train.trainNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-white">{train.duration}</p>
                <p className="text-xs text-gray-500">Duration</p>
              </div>
            </div>

            {/* Journey Details */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-lg font-semibold text-green-400">{train.departureTime}</p>
                <p className="text-sm text-gray-400">{train.source.name}</p>
              </div>
              <div className="flex-1 px-4">
                <div className="relative">
                  <div className="border-t-2 border-dashed border-gray-600" />
                  <ArrowRight className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 bg-slate-800" />
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-semibold text-red-400">{train.arrivalTime}</p>
                <p className="text-sm text-gray-400">{train.destination.name}</p>
              </div>
            </div>

            {/* Classes & Running Days */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Armchair className="w-4 h-4 text-gray-500" />
                <div className="flex gap-1">
                  {train.classes.slice(0, 4).map((cls, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-2 py-0.5 rounded ${
                        cls.available
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {cls.code}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span className="text-xs text-gray-400">
                  {train.runningDays.length === 7 ? 'Daily' : train.runningDays.slice(0, 3).join(', ')}
                  {train.runningDays.length > 3 && train.runningDays.length < 7 && '...'}
                </span>
              </div>
            </div>

            {/* Fare Preview */}
            {train.classes[0]?.fare && (
              <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs text-gray-500">Starting from</span>
                <span className="font-semibold text-orange-400">
                  ₹{Math.min(...train.classes.filter(c => c.fare).map(c => c.fare!))}
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

