import React from 'react';
import { motion } from 'motion/react';
import { successMetrics } from '../constants';
import { CheckCircleIcon } from './IconComponents';

const stats = [
  { value: "70%+", label: "Reduction in Duplicated Code" },
  { value: "25+", label: "Managed AI Agents Registry" },
  { value: "0", label: "Downtime During Infrastructure Migration" },
  { value: "100%", label: "API Backward-Compatibility" }
];

const MetricsSection: React.FC = () => {
  return (
    <section id="metrics" className="relative py-24 md:py-32 bg-[#060a16] border-t border-cyan-500/10 overflow-hidden">
      {/* Dynamic ambient highlights */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-pink-500/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center max-w-7xl mx-auto">
          
          {/* Left Side: Stats Grid */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-gray-950/45 p-6 rounded-2xl border border-gray-800/80 shadow-inner flex flex-col justify-between"
                >
                  <span className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-400 to-blue-500 font-mono tracking-tight">
                    {stat.value}
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-gray-400 mt-4 leading-relaxed">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Section Title & Checkmarks */}
          <div className="lg:col-span-5 order-1 lg:order-2 space-y-8">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-pink-400 bg-pink-950/40 border border-pink-500/20 px-3 py-1 rounded-full">
                Success Indicators
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mt-4 mb-6">
                Operational Excellence
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Pangaea’s unified interface and service consolidation ensure maximum performance parity and developer velocity without compromising backward-compatibility.
              </p>
            </div>

            <div className="space-y-4">
              {successMetrics.map((metric, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex items-center space-x-3.5"
                >
                  <div className="text-cyan-400 shrink-0">
                    <CheckCircleIcon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-sm md:text-base text-gray-300 font-medium font-sans">
                    {metric}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MetricsSection;
