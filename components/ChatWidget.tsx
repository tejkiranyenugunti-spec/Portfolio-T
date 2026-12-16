'use client';

import { useEffect, useRef } from 'react';
import { useChat } from 'ai/react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Loader2, Sparkles } from 'lucide-react';
import { usePortfolio } from '@/contexts/PortfolioContext';

const SUGGESTIONS = [
  'What are your strongest skills?',
  'Tell me about your work experience',
  'What projects have you built?',
  'Are you open to full-time roles?',
];

export default function ChatWidget() {
  const { portfolio } = usePortfolio();
  const { messages, input, handleInputChange, handleSubmit, append, isLoading } = useChat({
    api: '/api/chat',
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const hasMessages = messages.length > 0;

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className="relative flex items-center gap-2 bg-white rounded-full shadow-xl border border-gray-200 px-2 py-2"
      >
        <Sparkles className="text-blue-500 ml-3 flex-shrink-0" size={18} />
        <input
          value={input}
          onChange={handleInputChange}
          placeholder={`Ask me anything about ${portfolio.personal.name}...`}
          className="flex-1 bg-transparent outline-none text-gray-900 placeholder:text-gray-400 px-1 py-2 text-sm md:text-base"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send"
          className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center disabled:opacity-40 transition-opacity"
        >
          {isLoading ? <Loader2 size={16} className="animate-spin" /> : <ArrowUp size={16} />}
        </button>
      </form>

      {!hasMessages && (
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {SUGGESTIONS.map((q) => (
            <button
              key={q}
              onClick={() => append({ role: 'user', content: q })}
              className="px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs md:text-sm hover:bg-white/20 transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {hasMessages && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden"
          >
            <div
              ref={scrollRef}
              className="max-h-80 overflow-y-auto bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-200 p-4 space-y-3 text-left"
            >
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {isLoading && messages[messages.length - 1]?.role === 'user' && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 text-gray-500 rounded-2xl px-4 py-2 text-sm">
                    <Loader2 size={14} className="animate-spin" />
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
