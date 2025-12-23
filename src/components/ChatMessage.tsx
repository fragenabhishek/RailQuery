'use client';

import { Message, LiveStatus, TrainSchedule, PNRStatus, StationInfo, Train, SearchResult } from '@/types/train';
import { LiveStatusCard } from './LiveStatusCard';
import { ScheduleCard } from './ScheduleCard';
import { PNRCard } from './PNRCard';
import { StationInfoCard } from './StationInfoCard';
import { TrainSearchCard } from './TrainSearchCard';
import { Train as TrainIcon, User, Sparkles } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.type === 'user';

  return (
    <div
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'} animate-slide-up`}
      style={{ animationDelay: '0.1s' }}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
          isUser
            ? 'bg-gradient-to-br from-orange-500 to-orange-600'
            : 'bg-gradient-to-br from-blue-600 to-indigo-700 glow-orange'
        }`}
      >
        {isUser ? (
          <User className="w-5 h-5 text-white" />
        ) : (
          <div className="relative">
            <TrainIcon className="w-5 h-5 text-white train-running" />
            <Sparkles className="w-3 h-3 text-yellow-300 absolute -top-1 -right-1" />
          </div>
        )}
      </div>

      {/* Message Content */}
      <div className={`flex flex-col gap-2 max-w-[85%] ${isUser ? 'items-end' : 'items-start'}`}>
        {/* Text Content */}
        <div
          className={`px-4 py-3 rounded-2xl ${
            isUser
              ? 'message-user text-white rounded-tr-md'
              : 'message-bot text-gray-100 rounded-tl-md'
          }`}
        >
          <div className="whitespace-pre-wrap text-sm leading-relaxed">
            {formatMessageContent(message.content)}
          </div>
        </div>

        {/* Data Cards */}
        {message.data && (
          <div className="w-full">
            {renderDataCard(message.data)}
          </div>
        )}

        {/* Timestamp */}
        <span className="text-xs text-gray-500 px-2">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}

function formatMessageContent(content: string): React.ReactNode {
  // Convert markdown-style bold to styled spans
  const parts = content.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <span key={index} className="font-semibold text-orange-400">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

function renderDataCard(data: Message['data']): React.ReactNode {
  if (!data) return null;

  switch (data.type) {
    case 'live-status':
      return <LiveStatusCard status={data.payload as LiveStatus} />;
    case 'schedule':
      return <ScheduleCard schedule={data.payload as TrainSchedule} />;
    case 'pnr':
      return <PNRCard pnr={data.payload as PNRStatus} />;
    case 'station-info':
      return <StationInfoCard info={data.payload as StationInfo} />;
    case 'search':
      const searchResult = data.payload as SearchResult;
      const sourceName = searchResult?.source 
        ? (typeof searchResult.source === 'string' ? searchResult.source : searchResult.source?.name || 'Unknown') 
        : 'Unknown';
      const destName = searchResult?.destination 
        ? (typeof searchResult.destination === 'string' ? searchResult.destination : searchResult.destination?.name || 'Unknown') 
        : 'Unknown';
      return <TrainSearchCard trains={searchResult?.trains || []} source={sourceName} destination={destName} />;
    default:
      return null;
  }
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

