'use client';

import { AlertTriangle, ExternalLink, Info } from 'lucide-react';
import { useState } from 'react';

interface DisclaimerProps {
  variant?: 'banner' | 'card' | 'inline' | 'footer';
  showLinks?: boolean;
}

export function Disclaimer({ variant = 'banner', showLinks = true }: DisclaimerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed && variant === 'banner') return null;

  const officialLinks = [
    { name: 'NTES', url: 'https://enquiry.indianrail.gov.in', desc: 'Official Live Status' },
    { name: 'IRCTC', url: 'https://www.irctc.co.in', desc: 'Book Tickets' },
  ];

  if (variant === 'banner') {
    return (
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-2">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm">
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
            <span className="text-amber-200">
              <strong>Demo Data:</strong> RailQuery uses static schedules for reference. 
              {showLinks && (
                <span className="hidden sm:inline">
                  {' '}For live status, visit{' '}
                  <a href="https://enquiry.indianrail.gov.in" target="_blank" rel="noopener" 
                     className="text-amber-400 hover:underline">NTES</a>
                </span>
              )}
            </span>
          </div>
          <button 
            onClick={() => setDismissed(true)}
            className="text-amber-400 hover:text-amber-300 text-sm"
          >
            ✕
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className="glass-dark rounded-xl p-4 border border-amber-500/20">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <Info className="w-5 h-5 text-amber-400" />
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-amber-400 mb-1">Reference Data Only</h4>
            <p className="text-sm text-gray-400 mb-3">
              RailQuery provides static train schedules and route information for educational purposes. 
              This is <strong>not real-time data</strong>.
            </p>
            {showLinks && (
              <div className="flex flex-wrap gap-2">
                {officialLinks.map(link => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium
                             bg-amber-500/10 text-amber-400 rounded-lg hover:bg-amber-500/20 transition-colors"
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'inline') {
    return (
      <div className="flex items-center gap-2 text-xs text-amber-400/80 bg-amber-500/10 px-3 py-1.5 rounded-lg">
        <AlertTriangle className="w-3 h-3" />
        <span>Static reference data • Not real-time</span>
      </div>
    );
  }

  // Footer variant
  return (
    <div className="text-center text-xs text-gray-500 py-4 border-t border-white/5">
      <p className="mb-2">
        ⚠️ <strong>RailQuery</strong> uses static reference data for educational purposes.
      </p>
      <p>
        For live train status:{' '}
        <a href="https://enquiry.indianrail.gov.in" target="_blank" rel="noopener" 
           className="text-orange-400 hover:underline">NTES</a>
        {' '} • {' '}
        For bookings:{' '}
        <a href="https://www.irctc.co.in" target="_blank" rel="noopener"
           className="text-orange-400 hover:underline">IRCTC</a>
      </p>
    </div>
  );
}

export default Disclaimer;

