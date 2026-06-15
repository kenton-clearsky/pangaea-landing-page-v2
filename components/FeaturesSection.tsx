import React from 'react';
import { motion } from 'motion/react';
import FeatureCard from './FeatureCard';
import { features } from '../constants';

const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="relative py-24 md:py-32 bg-[#060a16] overflow-hidden">
      {/* Decorative ambient glow background */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-black uppercase tracking-widest text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 px-3 py-1 rounded-full">
              Platform Features
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mt-4 mb-6" style={{ textShadow: '0 0 15px rgba(255, 255, 255, 0.1)' }}>
              Unified Geological Intelligence
            </h2>
            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              The PANGAEA Platform consolidates multiple specialized AI agents, deep geophysics pipelines, and cloud-scale databases under one unified, high-performance ecosystem.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                items={feature.items}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
