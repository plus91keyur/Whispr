import React, { useEffect, useState } from 'react';
import { Trash2, RefreshCw } from 'lucide-react';

interface SessionEndedProps {
  onRestart: () => void;
}

const SessionEnded: React.FC<SessionEndedProps> = ({ onRestart }) => {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    // Simple visual effect to simulate data being wiped
    const interval = setInterval(() => {
      setGlitch(prev => !prev);
    }, 100);
    setTimeout(() => clearInterval(interval), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`flex flex-col items-center justify-center min-h-screen px-6 text-center transition-all ${glitch ? 'opacity-80 translate-x-1' : 'opacity-100'}`}>
      
      <div className="w-24 h-24 bg-red-500/10 rounded-full flex items-center justify-center mb-6 animate-pulse">
        <Trash2 size={48} className="text-whispr-accent" />
      </div>

      <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">
        SESSION ENDED
      </h2>
      <p className="text-whispr-accent font-mono text-sm mb-8 bg-red-950/30 px-4 py-2 rounded border border-red-900/50">
        CONVERSATION PERMANENTLY DESTROYED
      </p>

      <p className="text-whispr-300 max-w-xs mb-12">
        Your secrets have vanished into the void. No logs. No history. No traces.
      </p>

      <button
        onClick={onRestart}
        className="flex items-center gap-2 bg-whispr-100 text-whispr-900 px-8 py-3 rounded-full font-bold hover:bg-white hover:scale-105 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)]"
      >
        <RefreshCw size={20} />
        Start New Whispr
      </button>
    </div>
  );
};

export default SessionEnded;