import React, { useRef, useEffect } from 'react';
import { Send, Sparkles, ShieldCheck, Zap, AlertTriangle, Radio } from 'lucide-react';
import { Message } from '../types';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isTyping: boolean;
  isSending: boolean;
  suggestions: string[];
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isTyping, isSending, suggestions }) => {
  const [input, setInput] = React.useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, suggestions]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isSending) {
      onSendMessage(input.trim());
      setInput('');
    }
  };

  const handleSuggestionClick = (text: string) => {
    if (!isSending) {
      onSendMessage(text);
    }
  };

  const getSystemMessageStyle = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes('connected') || lower.includes('scanning')) {
      return { icon: <Radio size={12} className="text-green-400" />, bg: 'bg-green-500/10', border: 'border-green-500/20', text: 'text-green-300' };
    }
    if (lower.includes('secure') || lower.includes('encrypt')) {
      return { icon: <ShieldCheck size={12} className="text-blue-400" />, bg: 'bg-blue-500/10', border: 'border-blue-500/20', text: 'text-blue-300' };
    }
    if (lower.includes('error') || lower.includes('fail') || lower.includes('warn')) {
      return { icon: <AlertTriangle size={12} className="text-red-400" />, bg: 'bg-red-500/10', border: 'border-red-500/20', text: 'text-red-300' };
    }
    return { icon: <Sparkles size={12} className="text-indigo-400" />, bg: 'bg-indigo-900/30', border: 'border-indigo-500/20', text: 'text-indigo-300/70' };
  };

  return (
    <div className="flex flex-col h-screen relative bg-[#0f0720]">
      {/* Background gradients for chat */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-whispr-800/30 to-transparent"></div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 pb-44 pt-24 space-y-6 scrollbar-hide z-10">
        {messages.map((msg) => {
          const isMe = msg.sender === 'me';
          const isSystem = msg.sender === 'system';

          if (isSystem) {
            const style = getSystemMessageStyle(msg.text);
            return (
              <div key={msg.id} className="flex justify-center my-6 opacity-0 animate-fade-in">
                <div className={`flex items-center gap-2 text-xs ${style.text} ${style.bg} border ${style.border} px-4 py-1.5 rounded-full uppercase tracking-wider font-mono backdrop-blur-sm shadow-sm`}>
                  <span className="animate-pulse">{style.icon}</span>
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div
              key={msg.id}
              className={`flex w-full ${isMe ? 'justify-end' : 'justify-start'} animate-slide-up`}
            >
              <div
                className={`max-w-[85%] px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed shadow-lg relative ${
                  isMe
                    ? 'bg-gradient-to-br from-whispr-500 to-indigo-600 text-white rounded-br-sm'
                    : 'bg-whispr-800/80 border border-whispr-700/50 text-gray-100 rounded-bl-sm backdrop-blur-sm'
                }`}
              >
                {msg.text}
                <div className={`text-[10px] mt-1.5 opacity-50 text-right font-mono tracking-tighter ${isMe ? 'text-indigo-200' : 'text-gray-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-whispr-800/50 border border-whispr-700/50 px-4 py-4 rounded-2xl rounded-bl-none flex items-center gap-1.5 backdrop-blur-sm">
              <div className="w-2 h-2 bg-whispr-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-2 h-2 bg-whispr-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2 h-2 bg-whispr-400 rounded-full animate-bounce"></div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area + Suggestions */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-t from-[#0f0720] via-[#0f0720]/95 to-transparent pb-4 pt-4">
        <div className="max-w-2xl mx-auto px-4">
          
          {/* Quick Reply Suggestions */}
          <div className={`flex items-center gap-2 overflow-x-auto pb-3 scrollbar-hide transition-all duration-300 ${suggestions.length > 0 && !isTyping ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}>
            {suggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSuggestionClick(suggestion)}
                className="flex-shrink-0 bg-whispr-800/80 hover:bg-whispr-700 border border-whispr-600/50 hover:border-whispr-500 text-indigo-200 text-xs px-4 py-2 rounded-full transition-all active:scale-95 whitespace-nowrap shadow-sm backdrop-blur-sm"
              >
                {suggestion}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="relative flex items-center gap-2 bg-whispr-900/90 backdrop-blur-xl border border-whispr-700/50 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.6)] p-2 ring-1 ring-white/5">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Whisper your secret..."
              disabled={isSending}
              className="w-full bg-transparent text-white placeholder-whispr-500/50 px-4 py-2 focus:outline-none text-base"
            />
            <button
              type="submit"
              disabled={!input.trim() || isSending}
              className="bg-whispr-500 hover:bg-whispr-400 text-white p-3 rounded-xl transition-all disabled:opacity-0 disabled:scale-75 shadow-lg shadow-whispr-500/20"
            >
              <Send size={20} className={isSending ? 'animate-pulse' : ''} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;