import React from 'react';
import { Clock, ShieldAlert } from 'lucide-react';

interface TimerHeaderProps {
  timeLeft: number;
  onEndSession: () => void;
  mode: 'h2h' | 'ai';
}

const TimerHeader: React.FC<TimerHeaderProps> = ({ timeLeft, onEndSession, mode }) => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isUrgent = timeLeft < 60; // Less than 1 minute

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#0f0720]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className={`px-3 py-1 rounded-full border ${mode === 'ai' ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' : 'bg-pink-500/10 border-pink-500/20 text-pink-300'}`}>
          {mode === 'ai' ? (
            <span className="font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                The Confidant
            </span>
          ) : (
            <span className="font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse"></span>
                Peer Link
            </span>
          )}
        </div>
      </div>

      <div className={`flex items-center gap-2 font-mono text-lg font-bold transition-all duration-300 ${isUrgent ? 'text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)] animate-pulse' : 'text-white'}`}>
        <Clock size={16} className="opacity-70" />
        <span>
          {minutes}:{seconds.toString().padStart(2, '0')}
        </span>
      </div>

      <button
        onClick={onEndSession}
        className="group flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 px-3 py-1.5 rounded-lg transition-all border border-red-500/20 hover:border-red-500/40 text-xs font-medium"
      >
        <ShieldAlert size={14} className="group-hover:rotate-12 transition-transform" />
        <span className="hidden sm:inline">TERMINATE</span>
        <span className="sm:hidden">END</span>
      </button>
    </div>
  );
};

export default TimerHeader;