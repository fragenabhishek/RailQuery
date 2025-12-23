'use client';

import { Train, Clock, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface RouteStop {
  code: string;
  name: string;
  arrival: string | null;
  departure: string | null;
  day: number;
  distance: number;
  halt: number;
  platform?: number;
}

interface RouteVisualizationProps {
  trainNumber: string;
  trainName: string;
  route: RouteStop[];
  currentPosition?: number; // Index of current stop (for simulation)
  variant?: 'vertical' | 'horizontal' | 'compact';
}

export function RouteVisualization({ 
  trainNumber, 
  trainName, 
  route, 
  currentPosition,
  variant = 'vertical' 
}: RouteVisualizationProps) {
  const [expanded, setExpanded] = useState(false);
  
  const displayRoute = expanded ? route : route.slice(0, 5);
  const hasMore = route.length > 5;

  if (variant === 'horizontal') {
    return (
      <div className="glass-dark rounded-xl p-4 overflow-x-auto">
        <div className="flex items-center gap-2 mb-4">
          <Train className="w-5 h-5 text-orange-400" />
          <span className="font-semibold text-white">{trainNumber}</span>
          <span className="text-gray-400">{trainName}</span>
        </div>
        
        <div className="flex items-center min-w-max py-4">
          {route.map((stop, index) => {
            const isFirst = index === 0;
            const isLast = index === route.length - 1;
            const isCurrent = currentPosition === index;
            
            return (
              <div key={stop.code} className="flex items-center">
                {/* Station */}
                <div className="flex flex-col items-center">
                  <div className={`
                    w-4 h-4 rounded-full border-2 relative z-10
                    ${isCurrent 
                      ? 'bg-orange-500 border-orange-500 animate-pulse' 
                      : isFirst || isLast 
                        ? 'bg-green-500 border-green-500' 
                        : 'bg-gray-700 border-gray-500'}
                  `}>
                    {isCurrent && (
                      <Train className="w-3 h-3 text-white absolute -top-4 left-1/2 -translate-x-1/2" />
                    )}
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-mono text-orange-400">{stop.code}</div>
                    <div className="text-[10px] text-gray-500 max-w-[60px] truncate">{stop.name}</div>
                    <div className="text-[10px] text-gray-400">
                      {stop.departure || stop.arrival}
                    </div>
                  </div>
                </div>
                
                {/* Connector line */}
                {!isLast && (
                  <div className={`
                    h-0.5 w-16 mx-1
                    ${currentPosition !== undefined && index < currentPosition 
                      ? 'bg-orange-500' 
                      : 'bg-gray-600'}
                  `}>
                    <div className="text-[8px] text-gray-500 text-center -mt-3">
                      {route[index + 1].distance - stop.distance} km
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>Total: {route[route.length - 1].distance} km</span>
          <span>{route.length} stops</span>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="glass-dark rounded-lg p-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full" />
            <span className="font-mono text-orange-400">{route[0].code}</span>
            <span className="text-gray-400">{route[0].departure}</span>
          </div>
          <div className="flex-1 mx-4 border-t border-dashed border-gray-600 relative">
            <Train className="w-4 h-4 text-orange-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-900" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400">{route[route.length - 1].arrival}</span>
            <span className="font-mono text-orange-400">{route[route.length - 1].code}</span>
            <div className="w-2 h-2 bg-red-500 rounded-full" />
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 mt-1">
          {route.length} stops • {route[route.length - 1].distance} km
        </div>
      </div>
    );
  }

  // Vertical variant (default)
  return (
    <div className="glass-dark rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Train className="w-5 h-5 text-orange-400" />
          <span className="font-semibold text-white">Route Map</span>
        </div>
        <span className="text-sm text-gray-400">{route.length} stops</span>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gray-700" />
        
        {/* Progress line (if current position) */}
        {currentPosition !== undefined && (
          <div 
            className="absolute left-[11px] top-2 w-0.5 bg-orange-500 transition-all duration-500"
            style={{ height: `${(currentPosition / (route.length - 1)) * 100}%` }}
          />
        )}

        <div className="space-y-1">
          {displayRoute.map((stop, index) => {
            const isFirst = index === 0;
            const isLast = index === route.length - 1 && expanded;
            const isCurrent = currentPosition === index;
            const isPast = currentPosition !== undefined && index < currentPosition;

            return (
              <div key={stop.code} className="flex items-start gap-4 relative">
                {/* Station dot */}
                <div className={`
                  w-6 h-6 rounded-full border-2 flex items-center justify-center
                  flex-shrink-0 z-10 transition-all
                  ${isCurrent 
                    ? 'bg-orange-500 border-orange-500 scale-110' 
                    : isPast
                      ? 'bg-orange-500/50 border-orange-500'
                      : isFirst || isLast 
                        ? 'bg-green-500 border-green-500' 
                        : 'bg-gray-800 border-gray-600'}
                `}>
                  {isCurrent && <Train className="w-3 h-3 text-white" />}
                  {(isFirst || isLast) && !isCurrent && (
                    <MapPin className="w-3 h-3 text-white" />
                  )}
                </div>

                {/* Station details */}
                <div className="flex-1 pb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-mono text-orange-400 text-sm">{stop.code}</span>
                      <span className="text-white ml-2">{stop.name}</span>
                      {stop.day > 1 && (
                        <span className="text-xs text-gray-500 ml-2">Day {stop.day}</span>
                      )}
                    </div>
                    <div className="text-right text-sm">
                      {stop.arrival && (
                        <div className="text-gray-400">
                          <span className="text-xs text-gray-500">Arr:</span> {stop.arrival}
                        </div>
                      )}
                      {stop.departure && (
                        <div className="text-green-400">
                          <span className="text-xs text-gray-500">Dep:</span> {stop.departure}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mt-1 text-xs text-gray-500">
                    <span>{stop.distance} km</span>
                    {stop.halt > 0 && (
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {stop.halt} min halt
                      </span>
                    )}
                    {stop.platform && (
                      <span>Platform {stop.platform}</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show more/less button */}
        {hasMore && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-2 text-sm text-orange-400 hover:text-orange-300 
                     mt-2 ml-10 transition-colors"
          >
            {expanded ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Show less
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show all {route.length} stops
              </>
            )}
          </button>
        )}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-lg font-semibold text-white">{route[route.length - 1].distance}</div>
          <div className="text-xs text-gray-500">Total km</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-white">{route.length}</div>
          <div className="text-xs text-gray-500">Stops</div>
        </div>
        <div>
          <div className="text-lg font-semibold text-white">
            {route[route.length - 1].day > 1 ? `${route[route.length - 1].day} days` : '1 day'}
          </div>
          <div className="text-xs text-gray-500">Journey</div>
        </div>
      </div>
    </div>
  );
}

export default RouteVisualization;

