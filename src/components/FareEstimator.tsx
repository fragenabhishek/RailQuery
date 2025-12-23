'use client';

import { Calculator, IndianRupee, Info } from 'lucide-react';
import { useState, useMemo } from 'react';

interface FareEstimatorProps {
  distance: number;
  trainType?: 'Rajdhani' | 'Shatabdi' | 'Duronto' | 'Superfast' | 'Express' | 'Vande Bharat' | 'Garib Rath';
  availableClasses?: string[];
}

// Base fare per km for different classes (approximate 2024 rates)
const BASE_RATES: Record<string, number> = {
  '1A': 4.25,   // First AC
  '2A': 2.55,   // AC 2-Tier
  '3A': 1.85,   // AC 3-Tier
  'EC': 3.50,   // Executive Chair Car
  'CC': 2.00,   // AC Chair Car
  'SL': 0.60,   // Sleeper
  '2S': 0.35,   // Second Sitting
  'GN': 0.25,   // General
};

// Multipliers for train types
const TYPE_MULTIPLIERS: Record<string, number> = {
  'Rajdhani': 1.5,
  'Shatabdi': 1.4,
  'Vande Bharat': 1.6,
  'Duronto': 1.3,
  'Garib Rath': 0.9,
  'Superfast': 1.1,
  'Express': 1.0,
};

// Minimum fares
const MIN_FARES: Record<string, number> = {
  '1A': 1500,
  '2A': 800,
  '3A': 500,
  'EC': 700,
  'CC': 400,
  'SL': 150,
  '2S': 50,
  'GN': 30,
};

// Class labels
const CLASS_LABELS: Record<string, string> = {
  '1A': 'First AC',
  '2A': 'AC 2-Tier',
  '3A': 'AC 3-Tier',
  'EC': 'Executive Chair',
  'CC': 'AC Chair Car',
  'SL': 'Sleeper',
  '2S': 'Second Sitting',
  'GN': 'General',
};

function calculateFare(
  distance: number, 
  trainClass: string, 
  trainType: string
): number {
  const baseRate = BASE_RATES[trainClass] || BASE_RATES['SL'];
  const multiplier = TYPE_MULTIPLIERS[trainType] || 1.0;
  const minFare = MIN_FARES[trainClass] || 100;
  
  const calculatedFare = Math.round(distance * baseRate * multiplier);
  return Math.max(calculatedFare, minFare);
}

export function FareEstimator({ 
  distance, 
  trainType = 'Express',
  availableClasses = ['1A', '2A', '3A', 'SL'] 
}: FareEstimatorProps) {
  const [selectedClass, setSelectedClass] = useState(availableClasses[0]);

  const fares = useMemo(() => {
    return availableClasses.map(cls => ({
      class: cls,
      label: CLASS_LABELS[cls] || cls,
      fare: calculateFare(distance, cls, trainType),
    }));
  }, [distance, trainType, availableClasses]);

  const selectedFare = fares.find(f => f.class === selectedClass);

  return (
    <div className="glass-dark rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
          <Calculator className="w-5 h-5 text-green-400" />
        </div>
        <div>
          <h3 className="font-semibold text-white">Fare Estimate</h3>
          <p className="text-xs text-gray-500">{distance} km • {trainType}</p>
        </div>
      </div>

      {/* Class selector */}
      <div className="flex flex-wrap gap-2 mb-4">
        {fares.map(({ class: cls, label }) => (
          <button
            key={cls}
            onClick={() => setSelectedClass(cls)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              selectedClass === cls
                ? 'bg-orange-500 text-white'
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            {cls}
          </button>
        ))}
      </div>

      {/* Selected fare display */}
      {selectedFare && (
        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-400">{selectedFare.label}</div>
              <div className="flex items-center gap-1 text-2xl font-bold text-white">
                <IndianRupee className="w-5 h-5" />
                {selectedFare.fare.toLocaleString('en-IN')}
              </div>
            </div>
            <div className="text-right text-xs text-gray-500">
              <div>~₹{(selectedFare.fare / distance).toFixed(2)}/km</div>
            </div>
          </div>
        </div>
      )}

      {/* All fares table */}
      <div className="space-y-2">
        <div className="text-xs text-gray-500 uppercase tracking-wide mb-2">All Classes</div>
        {fares.map(({ class: cls, label, fare }) => (
          <div 
            key={cls}
            className={`flex items-center justify-between p-2 rounded-lg ${
              selectedClass === cls ? 'bg-white/10' : 'bg-white/5'
            }`}
          >
            <div>
              <span className="font-mono text-orange-400 text-sm">{cls}</span>
              <span className="text-gray-400 text-sm ml-2">{label}</span>
            </div>
            <div className="font-semibold text-white">
              ₹{fare.toLocaleString('en-IN')}
            </div>
          </div>
        ))}
      </div>

      {/* Disclaimer */}
      <div className="mt-4 flex items-start gap-2 text-xs text-gray-500 bg-amber-500/10 p-3 rounded-lg">
        <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-400">Estimated fares only.</strong> Actual prices may vary based on 
          dynamic pricing, tatkal charges, and GST. Book on{' '}
          <a href="https://www.irctc.co.in" target="_blank" rel="noopener" 
             className="text-orange-400 hover:underline">IRCTC</a> for exact fares.
        </div>
      </div>
    </div>
  );
}

export default FareEstimator;

