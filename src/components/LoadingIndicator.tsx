'use client';

import { Train } from 'lucide-react';

export function LoadingIndicator() {
  return (
    <div className="flex items-center gap-3 p-4">
      <div className="relative">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
          <Train className="w-5 h-5 text-white train-running" />
        </div>
        <div className="absolute inset-0 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
      </div>
      <div className="flex flex-col gap-1">
        <div className="flex gap-1">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
        <span className="text-xs text-gray-500">Fetching train data...</span>
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="glass rounded-xl overflow-hidden mt-2 animate-pulse">
      <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/10 shimmer" />
          <div className="space-y-2">
            <div className="h-4 w-32 bg-white/10 rounded shimmer" />
            <div className="h-3 w-20 bg-white/10 rounded shimmer" />
          </div>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <div className="h-4 w-full bg-white/5 rounded shimmer" />
        <div className="h-4 w-3/4 bg-white/5 rounded shimmer" />
        <div className="h-4 w-1/2 bg-white/5 rounded shimmer" />
      </div>
    </div>
  );
}

