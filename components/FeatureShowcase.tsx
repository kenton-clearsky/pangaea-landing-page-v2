
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Database, Brain, TrendingUp, ChevronRight, ChevronLeft } from 'lucide-react';

const features = [
  {
    id: 1,
    title: "Speed of exploration",
    icon: <Zap className="w-5 h-5" />,
    problem: "Speed of Exploration, exploration is too slow to match demand",
    solution: "Pangaea advantage, Custom agentic workflows designed within minutes leads to 100s of analyses on 1000s of datasets.",
    impact: "“Four Years down to Four days”, Identify Basin opportunities in hours, Book more reserves",
    position: { top: '15%', left: '5%' }
  },
  {
    id: 2,
    title: "Data utilization",
    icon: <Database className="w-5 h-5" />,
    problem: "Poor data utilization: 10% by some estimates",
    solution: "Agents can analyze petabytes of data vs. gigabytes of data; all the earth’s subsurface data under one screen",
    impact: "Model accuracy, Find the “Right” data, Humans cannot look through all the data, Analogue Search",
    position: { top: '10%', left: '30%' }
  },
  {
    id: 3,
    title: "Technical Expertise",
    icon: <Brain className="w-5 h-5" />,
    problem: "Scarce technical expertise",
    solution: "1 geoscientist productive as 10… 100, SAGE: Accumulated library of SME knowledge",
    impact: "One “ironman” who can do the work of 10s of people. The “Knowledge” is leaving the industry, how can we capture it?",
    position: { top: '10%', right: '30%' }
  },
  {
    id: 4,
    title: "Commercial Success",
    icon: <TrendingUp className="w-5 h-5" />,
    problem: "Low probability of commercial success (30% → 35%-40%)",
    solution: "Test 100’s of physics-based algorithms to find the 5 most attributes that impact on PoSC",
    impact: "5% increase in success equals $millions impact on each asset. Engineer: “Every time I get a geologic model, I have to cut the expectations in half”",
    position: { top: '15%', right: '5%' }
  }
];

const FeatureShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isHovering && !isCollapsed) {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % features.length);
      }, 6000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isHovering, isCollapsed]);

  return (
    <div className="absolute top-12 md:top-16 right-4 md:right-6 pointer-events-none z-30 flex flex-col gap-2 items-end">
      <div className="pointer-events-auto mb-1">
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="flex items-center gap-2 px-3 py-2 bg-gray-900/80 backdrop-blur-md border border-cyan-500/30 rounded-xl text-cyan-400 hover:bg-cyan-500/20 transition-colors shadow-[0_0_15px_rgba(34,211,238,0.15)]"
        >
          <span className="text-xs font-bold uppercase tracking-wider">{isCollapsed ? 'Show Features' : 'Hide Features'}</span>
          {isCollapsed ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
      <AnimatePresence>
        {!isCollapsed && features.map((feature, index) => {
          const isActive = activeIndex === index;
          return (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50, transition: { duration: 0.2 } }}
              className="pointer-events-auto"
              onMouseEnter={() => {
                setIsHovering(true);
                setActiveIndex(index);
              }}
              onMouseLeave={() => setIsHovering(false)}
            >
            <motion.div
              initial={false}
              animate={{
                scale: isActive ? 1.02 : 1,
                borderColor: isActive ? 'rgba(34, 211, 238, 0.6)' : 'rgba(34, 211, 238, 0.1)',
                backgroundColor: isActive ? 'rgba(10, 15, 31, 0.95)' : 'rgba(10, 15, 31, 0.7)',
              }}
              className={`p-4 rounded-xl border backdrop-blur-md transition-all duration-500 ${
                isActive ? 'shadow-[0_0_30px_rgba(34,211,238,0.2)]' : ''
              } w-72 md:w-80 cursor-pointer group`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg transition-all duration-300 ${isActive ? 'bg-cyan-500 text-black shadow-[0_0_15px_rgba(34,211,238,0.5)]' : 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20'}`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-sm md:text-base uppercase tracking-wider text-white">
                  {feature.title}
                </h3>
              </div>

              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 pt-2 border-t border-cyan-500/10">
                      <div>
                        <p className="text-[10px] uppercase text-cyan-500 font-bold mb-1 tracking-widest">Industry Problem</p>
                        <p className="text-xs text-gray-300 leading-relaxed">{feature.problem}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-cyan-500 font-bold mb-1 tracking-widest">Pangaea Solution</p>
                        <p className="text-xs text-gray-300 leading-relaxed">{feature.solution}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-cyan-500 font-bold mb-1 tracking-widest">Business Impact</p>
                        <p className="text-xs text-cyan-200/90 font-medium italic leading-relaxed">{feature.impact}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="h-0.5 bg-cyan-500/10 rounded-full mt-2 overflow-hidden relative">
                {isActive && !isHovering && (
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 6, ease: "linear" }}
                    className="absolute inset-0 bg-cyan-500"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        );
      })}
      </AnimatePresence>
    </div>
  );
};

export default FeatureShowcase;
