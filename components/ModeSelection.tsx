import React from 'react';
import { Sparkles, Ghost, Zap, Globe, Cpu, Clock, ShieldCheck, Flame } from 'lucide-react';

interface ModeSelectionProps {
  onSelectMode: (mode: 'h2h' | 'ai') => void;
}

const ModeSelection: React.FC<ModeSelectionProps> = ({ onSelectMode }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden bg-[#0f0720]">
      
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-violet-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[40%] bg-pink-600/10 rounded-full blur-[100px] animate-pulse delay-1000"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[40%] bg-indigo-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="mb-12 text-center relative group cursor-default">
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-pink-600 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
            <div className="relative inline-flex items-center justify-center p-6 mb-6 bg-whispr-800/50 backdrop-blur-xl border border-whispr-700/50 rounded-3xl shadow-2xl ring-1 ring-white/10 group-hover:scale-105 transition-transform duration-500">
                <Ghost size={48} className="text-white drop-shadow-[0_0_15px_rgba(139,92,246,0.5)]" />
            </div>
            
            <h1 className="text-6xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-white/50 drop-shadow-sm mb-2">
                WHISPR
            </h1>
            <div className="flex items-center justify-center gap-2 text-indigo-300/60 font-mono text-xs uppercase tracking-[0.3em]">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                System Online
            </div>
        </div>

        {/* Gamified Card Selection */}
        <div className="w-full grid grid-cols-1 gap-4 mb-12">
            {/* Card 1: H2H */}
            <button 
                onClick={() => onSelectMode('h2h')}
                className="group relative w-full h-24 bg-whispr-800/40 hover:bg-whispr-800/60 border border-whispr-700/50 hover:border-pink-500/50 rounded-2xl transition-all duration-300 overflow-hidden flex items-center px-6 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)] active:scale-95"
            >
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-pink-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="p-3 bg-pink-500/10 rounded-xl mr-5 group-hover:rotate-6 transition-transform text-pink-400 border border-pink-500/20">
                    <Globe size={24} />
                </div>
                
                <div className="flex flex-col items-start text-left">
                    <span className="text-lg font-bold text-white group-hover:text-pink-200 transition-colors">Anonymous Peer</span>
                    <span className="text-xs text-indigo-200/50">Connect with a stranger</span>
                </div>

                <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                    <Zap size={20} className="text-pink-400 fill-current" />
                </div>
            </button>

            {/* Card 2: AI */}
            <button 
                onClick={() => onSelectMode('ai')}
                className="group relative w-full h-24 bg-whispr-800/40 hover:bg-whispr-800/60 border border-whispr-700/50 hover:border-indigo-500/50 rounded-2xl transition-all duration-300 overflow-hidden flex items-center px-6 hover:shadow-[0_0_30px_rgba(99,102,241,0.1)] active:scale-95"
            >
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-indigo-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="p-3 bg-indigo-500/10 rounded-xl mr-5 group-hover:rotate-6 transition-transform text-indigo-400 border border-indigo-500/20">
                    <Cpu size={24} />
                </div>
                
                <div className="flex flex-col items-start text-left">
                    <span className="text-lg font-bold text-white group-hover:text-indigo-200 transition-colors">The Confidant</span>
                    <span className="text-xs text-indigo-200/50">Vent to an AI Core</span>
                </div>

                 <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300">
                    <Sparkles size={20} className="text-indigo-400 fill-current" />
                </div>
            </button>
        </div>

        {/* Footer Stats */}
        <div className="flex items-center justify-between w-full px-6 py-4 border-t border-white/5 bg-black/20 rounded-2xl backdrop-blur-sm">
            <div className="flex flex-col items-center gap-1">
                <Clock size={16} className="text-whispr-300" />
                <span className="text-[10px] text-whispr-300/60 font-mono uppercase font-bold tracking-wider">7 Mins</span>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="flex flex-col items-center gap-1">
                <ShieldCheck size={16} className="text-whispr-300" />
                <span className="text-[10px] text-whispr-300/60 font-mono uppercase font-bold tracking-wider">Secure</span>
            </div>
            <div className="w-px h-8 bg-white/10"></div>
            <div className="flex flex-col items-center gap-1">
                <Flame size={16} className="text-whispr-300" />
                <span className="text-[10px] text-whispr-300/60 font-mono uppercase font-bold tracking-wider">Burn</span>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ModeSelection;