import React from 'react';
import { Play, Pause } from 'lucide-react';

interface TimelineSliderProps {
  timeAgo: number;
  onChange: (time: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  loadedCount: number;
  totalCount: number;
}

const TimelineSlider: React.FC<TimelineSliderProps> = ({
  timeAgo,
  onChange,
  isPlaying,
  onTogglePlay,
  loadedCount,
  totalCount
}) => {
  const progress = (loadedCount / totalCount) * 100;

  const getEpoch = (t: number) => {
    if (t === 0) return 'Present';
    if (t < 66) return 'Cenozoic';
    if (t < 145) return 'Cretaceous';
    if (t < 201) return 'Jurassic';
    if (t < 252) return 'Triassic';
    if (t < 299) return 'Permian';
    if (t < 359) return 'Carboniferous';
    if (t < 419) return 'Devonian';
    if (t < 443) return 'Silurian';
    if (t < 485) return 'Ordovician';
    if (t < 539) return 'Cambrian';
    return 'Ediacaran';
  };

  return (
    <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 w-[92%] max-w-3xl z-40">
      <div className="bg-gray-900/85 backdrop-blur-md border border-cyan-500/30 px-6 py-4 rounded-2xl shadow-[0_0_30px_rgba(34,211,238,0.15)] flex flex-col gap-3 min-w-[280px]">
        <div className="flex items-center justify-between gap-4">
          
          {/* Action button: Play/Pause */}
          <div className="flex items-center gap-3">
            <button
              onClick={onTogglePlay}
              className="p-2.5 bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-400 rounded-full transition-all shrink-0 hover:scale-105 active:scale-95 border border-cyan-400/20 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-cyan-400/20" /> : <Play className="w-5 h-5 fill-cyan-400/20" />}
            </button>

            {/* Current epoch label display */}
            <div className="text-left font-mono shrink-0">
              <div className="text-sm font-semibold text-cyan-300">
                {getEpoch(timeAgo)}
              </div>
              <div className="text-[10px] text-gray-400 uppercase tracking-widest mt-0.5">
                Geologic Period
              </div>
            </div>
          </div>

          {/* Large timer show */}
          <div className="text-right font-mono">
            <span className="text-2xl font-black text-white tracking-widest">
              {timeAgo === 0 ? '0' : `${Math.round(timeAgo)}`}
            </span>
            <span className="text-xs text-cyan-400 font-bold ml-1 uppercase">
              {timeAgo === 0 ? 'Present' : 'Ma'}
            </span>
          </div>
        </div>

        {/* Horizontal Slider Area */}
        <div className="relative w-full flex flex-col justify-center select-none pt-2">
          {/* Slider line layout */}
          <div className="relative w-full h-1.5 flex items-center">
            {/* Loading background progress */}
            <div className="absolute left-0 w-full h-1.5 bg-gray-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-cyan-950/40 transition-all duration-300 absolute left-0"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            {/* Dynamic customized colored highlight fill */}
            <div 
              className="absolute left-0 h-1.5 bg-cyan-400 rounded-full pointer-events-none"
              style={{ width: `${(250 - timeAgo) / 250 * 100}%`, boxShadow: '0 0 10px rgba(34, 211, 238, 0.6)' }}
            />

            {/* Real HTML slider */}
            <input
              type="range"
              min="0"
              max="250"
              step="0.1"
              value={250 - timeAgo}
              onChange={(e) => onChange(250 - parseFloat(e.target.value))}
              className="absolute w-full h-full cursor-pointer z-10 appearance-none bg-transparent custom-horizontal-slider"
            />
          </div>

          {/* Quick jump geologic tick marks with customized spacing and descriptors */}
          <div className="flex justify-between w-full px-1 mt-2 text-[10px] font-mono text-cyan-500/60 transition-colors">
            <button className="hover:text-cyan-300 flex flex-col items-start focus:outline-none" onClick={() => onChange(250)}>
              <span>250Ma</span>
              <span className="text-[8px] text-gray-500 hidden sm:inline uppercase">Pangaea</span>
            </button>
            <button className="hover:text-cyan-300 flex flex-col items-center focus:outline-none" onClick={() => onChange(200)}>
              <span>200Ma</span>
              <span className="text-[8px] text-gray-500 hidden sm:inline uppercase">Jurassic</span>
            </button>
            <button className="hover:text-cyan-300 flex flex-col items-center focus:outline-none" onClick={() => onChange(145)}>
              <span>145Ma</span>
              <span className="text-[8px] text-gray-500 hidden sm:inline uppercase">Cretaceous</span>
            </button>
            <button className="hover:text-cyan-300 flex flex-col items-center focus:outline-none" onClick={() => onChange(66)}>
              <span>66Ma</span>
              <span className="text-[8px] text-gray-500 hidden sm:inline uppercase">Extinction</span>
            </button>
            <button className="hover:text-cyan-300 flex flex-col items-end focus:outline-none" onClick={() => onChange(0)}>
              <span>Present</span>
              <span className="text-[8px] text-gray-500 hidden sm:inline uppercase">Now</span>
            </button>
          </div>
        </div>

        {/* Buffer Loading indicator status under slider */}
        <div className="flex items-center justify-between text-[9px] text-cyan-500/50 font-mono mt-1 border-t border-cyan-500/10 pt-1.5">
          <span className="uppercase tracking-wider">Dynamic GPlates Reconstructions</span>
          <span>{loadedCount < totalCount ? `Syncing Earth Data: ${Math.round(progress)}%` : 'All Geologic Epochs Loaded ✓'}</span>
        </div>
      </div>
      <style>{`
        .custom-horizontal-slider {
          -webkit-appearance: none;
          background: transparent;
        }
        .custom-horizontal-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #22d3ee;
          cursor: pointer;
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.8);
          border: 2px solid #ffffff;
          transition: transform 0.1s;
        }
        .custom-horizontal-slider::-webkit-slider-thumb:hover {
          transform: scale(1.25);
        }
      `}</style>
    </div>
  );
};

export default TimelineSlider;
