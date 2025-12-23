'use client';

import { useState, useRef, useEffect } from 'react';
import { Train, Sparkles, Menu, X, Info, Github, Globe, List } from 'lucide-react';
import Link from 'next/link';
import { ChatMessage } from '@/components/ChatMessage';
import { ChatInput } from '@/components/ChatInput';
import { LoadingIndicator } from '@/components/LoadingIndicator';
import { Disclaimer } from '@/components/Disclaimer';
import { Message, LiveStatus, TrainSchedule, PNRStatus, StationInfo, SearchResult } from '@/types/train';
import { parseQuery, generateResponse, getFollowUpSuggestions } from '@/services/queryParser';
import { processQuery, getSuggestedQueries, getRecentSearches, getPopularTrains, clearRecentSearches } from '@/services/trainApi';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(getSuggestedQueries());
  const [showSidebar, setShowSidebar] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load recent searches on mount
  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Welcome message on first load
  useEffect(() => {
    const welcomeMessage: Message = {
      id: 'welcome',
      type: 'bot',
      content: generateResponse('greeting', true),
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
  }, []);

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      type: 'user',
      content,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setSuggestions([]);

    try {
      // Parse the query
      const parsedQuery = parseQuery(content);
      
      // Process the query
      const result = await processQuery(parsedQuery);
      
      // Check if this is a Gemini text response
      if (result.isTextResponse && result.message) {
        // Show Gemini's text response directly
        const botMessage: Message = {
          id: `bot-${Date.now()}`,
          type: 'bot',
          content: result.message,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, botMessage]);
        setSuggestions([
          "Check another train",
          "Trains from Delhi to Mumbai",
          "Schedule of Shatabdi Express",
        ]);
      } else {
        // Generate response for local data
        const responseText = result.success 
          ? generateResponse(parsedQuery.intent, true) 
          : result.message || generateResponse(parsedQuery.intent, false);

        // Create bot message with data cards
        const botMessage: Message = {
          id: `bot-${Date.now()}`,
          type: 'bot',
          content: responseText,
          timestamp: new Date(),
          data: result.success && result.data ? {
            type: getDataType(parsedQuery.intent),
            payload: result.data as LiveStatus | TrainSchedule | PNRStatus | StationInfo | SearchResult,
          } : undefined,
        };

        setMessages(prev => [...prev, botMessage]);
        setSuggestions(getFollowUpSuggestions(parsedQuery.intent));
      }
    } catch (error) {
      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        type: 'bot',
        content: "Sorry, I encountered an error while processing your request. Please try again.",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
      setSuggestions(getSuggestedQueries());
    } finally {
      setIsLoading(false);
      // Update recent searches
      setRecentSearches(getRecentSearches());
    }
  };

  const getDataType = (intent: string): 'live-status' | 'schedule' | 'pnr' | 'search' | 'station-info' => {
    switch (intent) {
      case 'live-status': return 'live-status';
      case 'schedule': return 'schedule';
      case 'pnr-status': return 'pnr';
      case 'trains-between': return 'search';
      case 'station-info': return 'station-info';
      default: return 'live-status';
    }
  };

  const clearChat = () => {
    const welcomeMessage: Message = {
      id: 'welcome-new',
      type: 'bot',
      content: generateResponse('greeting', true),
      timestamp: new Date(),
    };
    setMessages([welcomeMessage]);
    setSuggestions(getSuggestedQueries());
  };

  return (
    <div className="min-h-screen animated-gradient flex flex-col">
      {/* Disclaimer Banner */}
      <Disclaimer variant="banner" />

      {/* Header */}
      <header className="glass border-b border-white/10 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowSidebar(!showSidebar)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-300" />
            </button>
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <Train className="w-5 h-5 text-white train-running" />
                </div>
                <Sparkles className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl text-white">
                  Rail<span className="text-orange-400">Query</span>
                </h1>
                <p className="text-xs text-gray-400">AI Railway Enquiry</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Link 
              href="/trains"
              className="px-3 py-1.5 text-sm rounded-lg bg-white/5 text-gray-300 
                       hover:bg-white/10 transition-colors border border-white/10
                       flex items-center gap-2"
            >
              <List className="w-4 h-4" />
              <span className="hidden sm:inline">All Trains</span>
            </Link>
            <button 
              onClick={clearChat}
              className="px-3 py-1.5 text-sm rounded-lg bg-white/5 text-gray-300 
                       hover:bg-white/10 transition-colors border border-white/10"
            >
              New Chat
            </button>
            <a 
              href="https://railquery.in" 
              target="_blank"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
              title="RailQuery.in"
            >
              <Globe className="w-5 h-5 text-gray-400" />
            </a>
            <a 
              href="https://github.com/railquery/railquery" 
              target="_blank"
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <Github className="w-5 h-5 text-gray-400" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar (mobile overlay) */}
        {showSidebar && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setShowSidebar(false)}
          />
        )}
        
        <aside className={`
          fixed lg:static inset-y-0 left-0 w-72 glass border-r border-white/10
          transform transition-transform duration-300 z-50
          ${showSidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          lg:flex flex-col hidden
        `}>
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h2 className="font-semibold text-white">Quick Actions</h2>
            <button 
              onClick={() => setShowSidebar(false)}
              className="lg:hidden p-1 rounded hover:bg-white/10"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          
          <div className="p-4 space-y-3 flex-1 overflow-y-auto">
            <SidebarButton 
              icon="🚂" 
              label="Track Train" 
              onClick={() => handleSendMessage("Where is train 12301?")} 
            />
            <SidebarButton 
              icon="📋" 
              label="Train Schedule" 
              onClick={() => handleSendMessage("Show schedule of Rajdhani Express")} 
            />
            <SidebarButton 
              icon="🎫" 
              label="PNR Status" 
              onClick={() => handleSendMessage("Check PNR 1234567890")} 
            />
            <SidebarButton 
              icon="🔍" 
              label="Find Trains" 
              onClick={() => handleSendMessage("Trains from Delhi to Mumbai")} 
            />
            <SidebarButton 
              icon="🏛️" 
              label="Station Info" 
              onClick={() => handleSendMessage("Arrivals at New Delhi")} 
            />

            <div className="pt-4 border-t border-white/10">
              <Link 
                href="/trains"
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                         bg-orange-500/10 border border-orange-500/30 text-orange-400
                         hover:bg-orange-500/20 transition-all duration-200 text-sm"
              >
                <span className="text-lg">📃</span>
                <span>Browse All Trains</span>
              </Link>
            </div>

            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-500 uppercase tracking-wide">Recent</span>
                  <button 
                    onClick={() => { clearRecentSearches(); setRecentSearches([]); }}
                    className="text-xs text-gray-500 hover:text-gray-400"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-1">
                  {recentSearches.slice(0, 5).map((search, idx) => (
                    <button
                      key={idx}
                      onClick={() => { handleSendMessage(search); setRecentSearches(getRecentSearches()); }}
                      className="w-full text-left px-2 py-1.5 rounded text-xs text-gray-400 
                               hover:bg-white/5 hover:text-gray-300 transition-colors truncate"
                    >
                      🕐 {search}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Popular Trains */}
            <div className="pt-4 border-t border-white/10">
              <span className="text-xs text-gray-500 uppercase tracking-wide mb-2 block">Popular Trains</span>
              <div className="space-y-1">
                {getPopularTrains().slice(0, 4).map((train) => (
                  <button
                    key={train.number}
                    onClick={() => handleSendMessage(`What is train ${train.number}?`)}
                    className="w-full text-left px-2 py-1.5 rounded text-xs text-gray-400 
                             hover:bg-white/5 hover:text-gray-300 transition-colors truncate"
                  >
                    🚂 {train.number} - {train.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-white/10">
            <div className="glass-dark rounded-lg p-3">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-orange-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    <strong className="text-orange-400">RailQuery</strong> uses static data for demo. 
                    For live status, visit{' '}
                    <a href="https://enquiry.indianrail.gov.in" target="_blank" 
                       className="text-orange-400 hover:underline">NTES</a>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Chat Area */}
        <main className="flex-1 flex flex-col min-w-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="max-w-3xl mx-auto">
              {messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))}
              {isLoading && <LoadingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-white/10 glass p-4">
            <div className="max-w-3xl mx-auto">
              <ChatInput 
                onSend={handleSendMessage} 
                isLoading={isLoading}
                suggestions={suggestions}
              />
              <p className="text-center text-xs text-gray-500 mt-3">
                <a href="https://railquery.in" className="text-orange-400 hover:underline">RailQuery</a> 
                {' '}uses static data for demo •{' '}
                <a href="https://enquiry.indianrail.gov.in" target="_blank" 
                   className="text-orange-400 hover:underline">NTES</a> for live status •{' '}
                <a href="https://www.irctc.co.in" target="_blank" 
                   className="text-orange-400 hover:underline">IRCTC</a> for bookings
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function SidebarButton({ icon, label, onClick }: { icon: string; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
               bg-white/5 border border-white/10 text-gray-300
               hover:bg-orange-500/10 hover:border-orange-500/30 hover:text-orange-400
               transition-all duration-200 text-sm text-left"
    >
      <span className="text-lg">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
