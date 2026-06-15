import React from 'react';
import { X, Bone, Eye, Info, Sparkles } from 'lucide-react';

interface Dinosaur {
  id: string;
  name: string;
  period: string;
  timeRange: string;
  modernCountry: string;
  modernLat: number;
  modernLon: number;
  diet: string;
  size: string;
  fact: string;
}

interface DinosaurPanelProps {
  dino: Dinosaur | null;
  onClose: () => void;
}

const DinosaurPanel: React.FC<DinosaurPanelProps> = ({ dino, onClose }) => {
  if (!dino) return null;

  const isCarnivore = dino.diet.toLowerCase().includes('carnivore') || dino.diet.toLowerCase().includes('piscivore');

  return (
    <div
      className="absolute top-24 left-6 md:left-12 z-20 w-full max-w-sm p-6 bg-gray-900/85 backdrop-blur-md rounded-2xl border border-pink-500/30 shadow-[0_0_30px_rgba(244,63,94,0.15)] text-left animate-fade-in"
      style={{ animation: 'fade-in 0.3s ease-out' }}
    >
      <div className="flex justify-between items-start">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-pink-400 bg-pink-950/40 border border-pink-500/20 px-2 py-0.5 rounded-full">
            Fossil Bio
          </span>
          <h2 className="text-2xl font-black text-white italic tracking-tight mt-1">{dino.name}</h2>
          <p className="text-xs text-rose-300/80 font-mono tracking-wider">{dino.period} ({dino.timeRange})</p>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition-colors p-1 rounded-full hover:bg-gray-800"
          aria-label="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {/* Diet & Size Badges */}
        <div className="flex gap-2">
          <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg border ${
            isCarnivore 
              ? 'bg-rose-950/50 text-rose-400 border-rose-500/30' 
              : 'bg-emerald-950/50 text-emerald-400 border-emerald-500/30'
          }`}>
            🐾 {dino.diet}
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-cyan-950/50 text-cyan-400 border border-cyan-500/30">
            📏 {dino.size}
          </span>
        </div>

        {/* Discovery Details */}
        <div className="bg-gray-950/40 border border-gray-800 p-3 rounded-xl space-y-1.5 font-mono text-xs text-gray-300">
          <div className="flex justify-between">
            <span className="text-gray-500">Discovery Site:</span>
            <span className="text-gray-200 font-semibold">{dino.modernCountry}</span>
          </div>
          <div className="flex justify-between font-mono text-[11px]">
            <span className="text-gray-500">Modern Coordinates:</span>
            <span className="text-cyan-400/80">{dino.modernLat.toFixed(1)}°N, {dino.modernLon.toFixed(1)}°E</span>
          </div>
        </div>

        {/* Fun Fact / Bio info */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-cyan-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Paleo Fact File</span>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed bg-cyan-950/10 border border-cyan-500/10 p-3 rounded-xl italic">
            "{dino.fact}"
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
      `}</style>
    </div>
  );
};

export default DinosaurPanel;
