'use client';

import { Clock, TrendingUp, AlertTriangle, CheckCircle, Calendar } from 'lucide-react';

interface DelayPattern {
  dayOfWeek: string;
  averageDelay: number; // in minutes
  onTimePercentage: number;
  latePercentage: number;
  sampleSize: number;
}

interface StationDelay {
  stationCode: string;
  stationName: string;
  averageDelay: number;
  maxDelay: number;
}

interface DelayAnalysisProps {
  trainNumber: string;
  trainName: string;
  overallOnTime: number;
  averageDelay: number;
  maxDelay: number;
  patterns: DelayPattern[];
  stationDelays?: StationDelay[];
  lastUpdated?: string;
}

// Mock historical delay data (would come from actual historical analysis)
export const MOCK_DELAY_DATA: Record<string, DelayAnalysisProps> = {
  '12301': {
    trainNumber: '12301',
    trainName: 'Howrah Rajdhani Express',
    overallOnTime: 72,
    averageDelay: 18,
    maxDelay: 180,
    patterns: [
      { dayOfWeek: 'Monday', averageDelay: 25, onTimePercentage: 65, latePercentage: 35, sampleSize: 48 },
      { dayOfWeek: 'Tuesday', averageDelay: 15, onTimePercentage: 78, latePercentage: 22, sampleSize: 52 },
      { dayOfWeek: 'Wednesday', averageDelay: 12, onTimePercentage: 82, latePercentage: 18, sampleSize: 50 },
      { dayOfWeek: 'Thursday', averageDelay: 20, onTimePercentage: 70, latePercentage: 30, sampleSize: 49 },
      { dayOfWeek: 'Friday', averageDelay: 28, onTimePercentage: 62, latePercentage: 38, sampleSize: 51 },
      { dayOfWeek: 'Saturday', averageDelay: 22, onTimePercentage: 68, latePercentage: 32, sampleSize: 47 },
      { dayOfWeek: 'Sunday', averageDelay: 15, onTimePercentage: 75, latePercentage: 25, sampleSize: 50 },
    ],
    stationDelays: [
      { stationCode: 'CNB', stationName: 'Kanpur Central', averageDelay: 8, maxDelay: 45 },
      { stationCode: 'ALD', stationName: 'Prayagraj', averageDelay: 12, maxDelay: 60 },
      { stationCode: 'MGS', stationName: 'Mughal Sarai', averageDelay: 15, maxDelay: 90 },
      { stationCode: 'DHN', stationName: 'Dhanbad', averageDelay: 20, maxDelay: 120 },
    ],
    lastUpdated: '2024-01-15',
  },
  '12951': {
    trainNumber: '12951',
    trainName: 'Mumbai Rajdhani Express',
    overallOnTime: 85,
    averageDelay: 10,
    maxDelay: 90,
    patterns: [
      { dayOfWeek: 'Monday', averageDelay: 12, onTimePercentage: 82, latePercentage: 18, sampleSize: 48 },
      { dayOfWeek: 'Tuesday', averageDelay: 8, onTimePercentage: 88, latePercentage: 12, sampleSize: 52 },
      { dayOfWeek: 'Wednesday', averageDelay: 10, onTimePercentage: 85, latePercentage: 15, sampleSize: 50 },
      { dayOfWeek: 'Thursday', averageDelay: 11, onTimePercentage: 84, latePercentage: 16, sampleSize: 49 },
      { dayOfWeek: 'Friday', averageDelay: 15, onTimePercentage: 78, latePercentage: 22, sampleSize: 51 },
      { dayOfWeek: 'Saturday', averageDelay: 9, onTimePercentage: 87, latePercentage: 13, sampleSize: 47 },
      { dayOfWeek: 'Sunday', averageDelay: 8, onTimePercentage: 89, latePercentage: 11, sampleSize: 50 },
    ],
    lastUpdated: '2024-01-15',
  },
};

function getDelayColor(minutes: number): string {
  if (minutes <= 5) return 'text-green-400';
  if (minutes <= 15) return 'text-yellow-400';
  if (minutes <= 30) return 'text-orange-400';
  return 'text-red-400';
}

function getOnTimeColor(percentage: number): string {
  if (percentage >= 80) return 'text-green-400';
  if (percentage >= 60) return 'text-yellow-400';
  if (percentage >= 40) return 'text-orange-400';
  return 'text-red-400';
}

export function DelayAnalysis({
  trainNumber,
  trainName,
  overallOnTime,
  averageDelay,
  maxDelay,
  patterns,
  stationDelays,
  lastUpdated,
}: DelayAnalysisProps) {
  // Guard against empty patterns
  if (!patterns || patterns.length === 0) {
    return (
      <div className="glass-dark rounded-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <TrendingUp className="w-6 h-6 text-purple-400" />
          <h3 className="font-semibold text-white">Delay Analysis</h3>
        </div>
        <p className="text-gray-400 text-sm">No delay data available for this train.</p>
      </div>
    );
  }

  const bestDay = patterns.reduce((a, b) => a.onTimePercentage > b.onTimePercentage ? a : b);
  const worstDay = patterns.reduce((a, b) => a.onTimePercentage < b.onTimePercentage ? a : b);

  return (
    <div className="glass-dark rounded-xl p-5">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 
                      flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Delay Analysis</h3>
          <p className="text-sm text-gray-500">Historical performance of {trainNumber}</p>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-white/5 rounded-lg">
          <div className={`text-2xl font-bold ${getOnTimeColor(overallOnTime)}`}>
            {overallOnTime}%
          </div>
          <div className="text-xs text-gray-500">On-Time</div>
        </div>
        <div className="text-center p-3 bg-white/5 rounded-lg">
          <div className={`text-2xl font-bold ${getDelayColor(averageDelay)}`}>
            {averageDelay}m
          </div>
          <div className="text-xs text-gray-500">Avg Delay</div>
        </div>
        <div className="text-center p-3 bg-white/5 rounded-lg">
          <div className="text-2xl font-bold text-red-400">
            {maxDelay}m
          </div>
          <div className="text-xs text-gray-500">Max Delay</div>
        </div>
      </div>

      {/* Best/Worst Days */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="flex items-center gap-2 p-3 bg-green-500/10 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <div>
            <div className="text-sm font-medium text-green-400">Best Day</div>
            <div className="text-xs text-gray-400">
              {bestDay.dayOfWeek} ({bestDay.onTimePercentage}% on-time)
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 p-3 bg-red-500/10 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-red-400" />
          <div>
            <div className="text-sm font-medium text-red-400">Worst Day</div>
            <div className="text-xs text-gray-400">
              {worstDay.dayOfWeek} ({worstDay.onTimePercentage}% on-time)
            </div>
          </div>
        </div>
      </div>

      {/* Day-wise breakdown */}
      <div className="mb-6">
        <div className="text-sm text-gray-400 mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Day-wise Performance
        </div>
        <div className="space-y-2">
          {patterns.map(pattern => (
            <div key={pattern.dayOfWeek} className="flex items-center gap-3">
              <div className="w-20 text-sm text-gray-400">{pattern.dayOfWeek.slice(0, 3)}</div>
              <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    pattern.onTimePercentage >= 80 ? 'bg-green-500' :
                    pattern.onTimePercentage >= 60 ? 'bg-yellow-500' :
                    'bg-red-500'
                  }`}
                  style={{ width: `${pattern.onTimePercentage}%` }}
                />
              </div>
              <div className="w-16 text-right text-sm">
                <span className={getOnTimeColor(pattern.onTimePercentage)}>
                  {pattern.onTimePercentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Station-wise delays */}
      {stationDelays && stationDelays.length > 0 && (
        <div className="mb-4">
          <div className="text-sm text-gray-400 mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Delay Hotspots
          </div>
          <div className="grid grid-cols-2 gap-2">
            {stationDelays.map(station => (
              <div key={station.stationCode} className="p-2 bg-white/5 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-orange-400 text-sm">{station.stationCode}</span>
                  <span className={`text-sm ${getDelayColor(station.averageDelay)}`}>
                    +{station.averageDelay}m
                  </span>
                </div>
                <div className="text-xs text-gray-500 truncate">{station.stationName}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="pt-4 border-t border-white/10 text-xs text-gray-500">
        <p>
          ⚠️ Based on historical patterns (simulated data for demo).
          {lastUpdated && <span> Last updated: {lastUpdated}</span>}
        </p>
      </div>
    </div>
  );
}

export default DelayAnalysis;

