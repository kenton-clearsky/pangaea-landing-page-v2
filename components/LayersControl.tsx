import React from 'react';
import { Layers, Bone, GitBranch, Globe } from 'lucide-react';

interface LayersControlProps {
  showPlateBoundaries: boolean;
  setShowPlateBoundaries: (val: boolean) => void;
  showDinosaurFossils: boolean;
  setShowDinosaurFossils: (val: boolean) => void;
  isLoadingBoundaries: boolean;
  timeAgo: number;
}

const LayersControl: React.FC<LayersControlProps> = ({
  showPlateBoundaries,
  setShowPlateBoundaries,
  showDinosaurFossils,
  setShowDinosaurFossils,
  isLoadingBoundaries,
  timeAgo
}) => {
  const isPast = timeAgo > 0;
  return (
    <div className="absolute left-6 bottom-32 md:bottom-28 z-40 bg-gray-900/80 backdrop-blur-md border border-cyan-500/30 p-4 rounded-2xl shadow-[0_0_30px_rgba(34,211,238,0.15)] flex flex-col gap-3 min-w-[210px] text-left">
      <div className="flex items-center gap-2 border-b border-cyan-500/20 pb-2 mb-1">
        <Layers className="w-4 h-4 text-cyan-400" />
        <span className="text-xs font-bold uppercase tracking-wider text-cyan-200">Visualization Layers</span>
      </div>

      {/* Layer 1: Coastlines (Constant) */}
      <div className="flex items-center justify-between py-1">
        <div className="flex items-center gap-2.5">
          <Globe className="w-4 h-4 text-cyan-500" />
          <span className="text-xs font-medium text-gray-300">Historical Coastlines</span>
        </div>
        <span className="text-[10px] uppercase font-bold text-cyan-500 bg-cyan-950/50 border border-cyan-500/30 px-1.5 py-0.5 rounded">Active</span>
      </div>

      {/* Layer 2: Tectonic Plate Boundaries */}
      <label className="flex items-center justify-between py-1 cursor-pointer group">
        <div className="flex items-center gap-2.5">
          <GitBranch className={`w-4 h-4 transition-colors ${showPlateBoundaries ? 'text-amber-400' : 'text-gray-500'}`} />
          <span className="text-xs font-medium text-gray-300 group-hover:text-cyan-400 transition-colors">Tectonic Plates</span>
        </div>
        <div className="flex items-center gap-2">
          {isLoadingBoundaries && showPlateBoundaries && (
            <div className="w-3 h-3 border border-t-transparent border-amber-400 rounded-full animate-spin shrink-0" />
          )}
          <input
            type="checkbox"
            checked={showPlateBoundaries}
            onChange={(e) => setShowPlateBoundaries(e.target.checked)}
            className="sr-only peer"
          />
          <div className="relative w-7 h-4 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-gray-400 after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-amber-500 peer-checked:after:bg-black peer-checked:after:border-transparent"></div>
        </div>
      </label>

      {/* Layer 3: Dinosaur Fossils */}
      <label className={`flex items-center justify-between py-1 group ${isPast ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}>
        <div className="flex flex-col">
          <div className="flex items-center gap-2.5">
            <Bone className={`w-4 h-4 transition-colors ${showDinosaurFossils && !isPast ? 'text-pink-400' : 'text-gray-500'}`} />
            <span className="text-xs font-medium text-gray-300 group-hover:text-cyan-400 transition-colors">Fossil Discoveries</span>
          </div>
          {isPast && (
            <span className="text-[9px] text-pink-400/80 font-mono pl-6 mt-0.5">Present-day only</span>
          )}
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            disabled={isPast}
            checked={showDinosaurFossils && !isPast}
            onChange={(e) => setShowDinosaurFossils(e.target.checked)}
            className="sr-only peer"
          />
          <div className="relative w-7 h-4 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-gray-400 after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-pink-500 peer-checked:after:bg-black peer-checked:after:border-transparent"></div>
        </div>
      </label>
    </div>
  );
};

export default LayersControl;
