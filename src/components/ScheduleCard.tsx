'use client';

import { TrainSchedule } from '@/types/train';
import { Train, MapPin, Clock, Calendar, Route } from 'lucide-react';

interface ScheduleCardProps {
  schedule: TrainSchedule;
}

export function ScheduleCard({ schedule }: ScheduleCardProps) {
  if (!schedule) {
    return (
      <div className="glass rounded-xl overflow-hidden mt-2 p-4 text-center text-gray-400">
        <p>Schedule information not available</p>
      </div>
    );
  }

  const runningDays = schedule.runningDays || [];
  const stations = schedule.stations || [];

  return (
    <div className="glass rounded-xl overflow-hidden mt-2">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-900 to-purple-900 p-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-lg">
            <Route className="w-6 h-6 text-purple-300" />
          </div>
          <div>
            <h3 className="font-semibold text-white">{schedule.trainName || 'Unknown Train'}</h3>
            <p className="text-sm text-gray-300 font-mono">{schedule.trainNumber || 'N/A'}</p>
          </div>
        </div>
      </div>

      {/* Running Days */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
          <Calendar className="w-4 h-4" />
          <span>Running Days</span>
        </div>
        <div className="flex gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
            <span
              key={day}
              className={`px-2 py-1 text-xs rounded-md ${
                runningDays.includes(day)
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-white/5 text-gray-500'
              }`}
            >
              {day}
            </span>
          ))}
        </div>
      </div>

      {/* Schedule Table */}
      <div className="p-4">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
          <Clock className="w-4 h-4" />
          <span>Station Schedule</span>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-gradient-to-b from-green-500 via-orange-500 to-red-500" />

          {/* Stations */}
          <div className="space-y-4">
            {stations.map((stop, index) => {
              const isFirst = index === 0;
              const isLast = index === stations.length - 1;
              const stationName = stop?.station?.name || 'Unknown Station';
              const stationCode = stop?.station?.code || 'N/A';

              return (
                <div key={index} className="flex items-start gap-4 relative">
                  {/* Station Dot */}
                  <div
                    className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                      isFirst
                        ? 'bg-green-500'
                        : isLast
                        ? 'bg-red-500'
                        : 'bg-white/20 border-2 border-orange-500'
                    }`}
                  >
                    {isFirst || isLast ? (
                      <Train className="w-4 h-4 text-white" />
                    ) : (
                      <div className="w-2 h-2 bg-orange-500 rounded-full" />
                    )}
                  </div>

                  {/* Station Info */}
                  <div className="flex-1 pb-4">
                    <div className="glass-dark rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-white">{stationName}</p>
                          <p className="text-xs text-gray-400 font-mono">{stationCode}</p>
                        </div>
                        <div className="text-right">
                          {!isFirst && (
                            <p className="text-sm">
                              <span className="text-gray-400">Arr: </span>
                              <span className="text-green-400 font-mono">{stop?.scheduledArrival || 'N/A'}</span>
                            </p>
                          )}
                          {!isLast && (
                            <p className="text-sm">
                              <span className="text-gray-400">Dep: </span>
                              <span className="text-orange-400 font-mono">{stop?.scheduledDeparture || 'N/A'}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Additional Info */}
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        {stop?.platform && (
                          <span>Platform: {stop.platform}</span>
                        )}
                        <span>Day {stop?.dayNumber ?? 1}</span>
                        <span>{stop?.distance ?? 0} km</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 bg-white/5 border-t border-white/5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Total Distance</span>
          <span className="font-semibold text-white">{schedule.totalDistance} km</span>
        </div>
      </div>
    </div>
  );
}

