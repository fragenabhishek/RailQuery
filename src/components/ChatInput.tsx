'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Mic, Loader2, Sparkles } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
  suggestions?: string[];
}

export function ChatInput({ onSend, isLoading, suggestions = [] }: ChatInputProps) {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSend(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onSend(suggestion);
  };

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  }, [message]);

  return (
    <div className="space-y-3">
      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2 justify-center">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              disabled={isLoading}
              className="group flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm
                       bg-white/5 border border-white/10 text-gray-300
                       hover:bg-orange-500/10 hover:border-orange-500/30 hover:text-orange-400
                       transition-all duration-200 disabled:opacity-50"
            >
              <Sparkles className="w-3 h-3 opacity-50 group-hover:opacity-100" />
              {suggestion}
            </button>
          ))}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="relative">
        <div
          className={`relative flex items-end gap-2 p-2 rounded-2xl transition-all duration-300
                     glass border ${
                       isFocused
                         ? 'border-orange-500/50 shadow-lg shadow-orange-500/10'
                         : 'border-white/10'
                     }`}
        >
          {/* Text Input */}
          <textarea
            ref={inputRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="Ask about trains, schedules, PNR status..."
            disabled={isLoading}
            rows={1}
            className="flex-1 bg-transparent text-white placeholder-gray-500
                     resize-none outline-none px-3 py-2 text-sm leading-relaxed
                     max-h-[120px] min-h-[44px]"
          />

          {/* Voice Input Button (UI only for now) */}
          <button
            type="button"
            className="p-2 rounded-xl text-gray-400 hover:text-gray-300 
                     hover:bg-white/5 transition-colors"
            title="Voice input (coming soon)"
          >
            <Mic className="w-5 h-5" />
          </button>

          {/* Send Button */}
          <button
            type="submit"
            disabled={!message.trim() || isLoading}
            className={`p-2 rounded-xl transition-all duration-200 ${
              message.trim() && !isLoading
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-105'
                : 'bg-white/5 text-gray-500'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Character count (optional) */}
        {message.length > 100 && (
          <div className="absolute -bottom-5 right-4 text-xs text-gray-500">
            {message.length}/500
          </div>
        )}
      </form>
    </div>
  );
}

