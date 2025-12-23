'use client';

import { PNRStatus } from '@/types/train';
import { 
  Ticket, 
  Train, 
  MapPin, 
  Calendar, 
  User, 
  CheckCircle, 
  XCircle,
  Clock
} from 'lucide-react';

interface PNRCardProps {
  pnr: PNRStatus;
}

export function PNRCard({ pnr }: PNRCardProps) {
  if (!pnr) {
    return (
      <div className="glass rounded-xl overflow-hidden mt-2 p-4 text-center text-gray-400">
        <p>PNR information not available</p>
      </div>
    );
  }

  const boardingStation = pnr.boardingStation || { name: 'Unknown', code: 'N/A' };
  const destinationStation = pnr.destinationStation || { name: 'Unknown', code: 'N/A' };
  const passengers = pnr.passengers || [];

  const getStatusColor = (status: string | undefined) => {
    if (!status) return 'text-gray-400 bg-gray-500/20';
    if (status.startsWith('CNF')) return 'text-green-400 bg-green-500/20';
    if (status.startsWith('RAC')) return 'text-yellow-400 bg-yellow-500/20';
    if (status.startsWith('WL')) return 'text-red-400 bg-red-500/20';
    return 'text-gray-400 bg-gray-500/20';
  };

  const getStatusIcon = (status: string | undefined) => {
    if (!status) return <Clock className="w-4 h-4 text-yellow-400" />;
    if (status.startsWith('CNF')) return <CheckCircle className="w-4 h-4 text-green-400" />;
    if (status.startsWith('WL')) return <XCircle className="w-4 h-4 text-red-400" />;
    return <Clock className="w-4 h-4 text-yellow-400" />;
  };

  return (
    <div className="glass rounded-xl overflow-hidden mt-2">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-900 to-orange-900 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/10 p-2 rounded-lg">
              <Ticket className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="text-sm text-amber-200">PNR Number</p>
              <p className="font-mono font-bold text-xl text-white tracking-wider">{pnr.pnrNumber || 'N/A'}</p>
            </div>
          </div>
          <div className={`px-3 py-1.5 rounded-full ${
            pnr.chartStatus === 'prepared' 
              ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
              : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
          }`}>
            <span className="text-sm font-medium">
              Chart {pnr.chartStatus === 'prepared' ? 'Prepared' : 'Not Prepared'}
            </span>
          </div>
        </div>
      </div>

      {/* Train Info */}
      <div className="p-4 border-b border-white/5">
        <div className="flex items-center gap-3 mb-3">
          <Train className="w-5 h-5 text-orange-400" />
          <div>
            <p className="font-semibold text-white">{pnr.trainName || 'Unknown Train'}</p>
            <p className="text-sm text-gray-400 font-mono">{pnr.trainNumber || 'N/A'}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-green-400 mt-1" />
            <div>
              <p className="text-xs text-gray-400">From</p>
              <p className="text-sm font-medium text-white">{boardingStation.name}</p>
              <p className="text-xs text-gray-500 font-mono">{boardingStation.code}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-red-400 mt-1" />
            <div>
              <p className="text-xs text-gray-400">To</p>
              <p className="text-sm font-medium text-white">{destinationStation.name}</p>
              <p className="text-xs text-gray-500 font-mono">{destinationStation.code}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Journey Details */}
      <div className="p-4 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-gray-400">Journey Date</span>
        </div>
        <span className="font-medium text-white">
          {pnr.journeyDate ? new Date(pnr.journeyDate).toLocaleDateString('en-IN', {
            weekday: 'short',
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }) : 'N/A'}
        </span>
      </div>

      {/* Passenger Status */}
      <div className="p-4">
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
          <User className="w-4 h-4" />
          <span>Passenger Status</span>
        </div>

        <div className="space-y-3">
          {passengers.length === 0 ? (
            <p className="text-gray-400 text-center py-4">No passenger data available</p>
          ) : passengers.map((passenger, index) => (
            <div
              key={passenger?.number || index}
              className="glass-dark rounded-lg p-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <span className="text-sm font-medium text-white">{passenger?.number || index + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Passenger {passenger?.number || index + 1}</p>
                    <p className="text-xs text-gray-500">Class: {pnr.bookingClass || 'N/A'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(passenger?.currentStatus)}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Booking Status</p>
                  <p className={`text-sm font-mono px-2 py-1 rounded ${getStatusColor(passenger?.bookingStatus)}`}>
                    {passenger?.bookingStatus || 'N/A'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Current Status</p>
                  <p className={`text-sm font-mono px-2 py-1 rounded ${getStatusColor(passenger?.currentStatus)}`}>
                    {passenger?.currentStatus || 'N/A'}
                  </p>
                </div>
              </div>

              {passenger?.coach && (
                <div className="mt-3 flex items-center gap-4 text-xs text-gray-400">
                  <span>Coach: <span className="text-white">{passenger.coach}</span></span>
                  <span>Berth: <span className="text-white">{passenger?.berth || 'N/A'}</span></span>
                  <span>Type: <span className="text-white">{passenger?.berthType || 'N/A'}</span></span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

