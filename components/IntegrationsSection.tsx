import React from 'react';
import { motion } from 'motion/react';
import { integrations } from '../constants';

const IntegrationsSection: React.FC = () => {
  return (
    <section id="architecture" className="relative py-24 md:py-32 bg-[#090f1f] border-t border-cyan-500/10 overflow-hidden">
      {/* Visual background enhancements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,123,255,0.02),transparent_60%)]" />
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center max-w-7xl mx-auto">
          
          {/* Left Column: Title & Cards */}
          <div className="lg:col-span-7 space-y-12">
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-amber-400 bg-amber-950/40 border border-amber-500/30 px-3 py-1 rounded-full">
                System Integration
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mt-4 mb-6">
                Enterprise-Grade Architecture
              </h2>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Pangaea unites siloed applications into a coherent, secure, and hyper-scalable platform. All workflows, data lakes, and agent networks are consolidated under a standardized architectural mesh.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {integrations.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-gray-950/40 p-5 rounded-2xl border border-gray-800 hover:border-cyan-500/30 transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.05)] group"
                >
                  <div className="text-cyan-400 bg-cyan-950/30 w-12 h-12 rounded-xl flex items-center justify-center border border-cyan-500/10 mb-4 group-hover:scale-105 group-hover:bg-cyan-500/10 transition-all duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-white text-base mb-2 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Platform Schema */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-md p-6 bg-gray-950/70 border border-cyan-500/20 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden"
            >
              {/* Outer boundary glow */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />

              <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-6 pb-2 border-b border-cyan-500/10 flex items-center justify-between">
                <span>Core Ecosystem Schema</span>
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
              </h4>

              {/* Stack Visual Layers */}
              <div className="space-y-6 relative font-mono text-[10px] text-gray-300">
                {/* Connection lines using absolute div */}
                <div className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-0.5 bg-gradient-to-b from-cyan-500 via-amber-500 to-pink-500/40 z-0 pointer-events-none opacity-45" />

                {/* Layer 1: UI Entrance */}
                <div className="relative z-10 bg-gray-900 border border-cyan-500/30 p-3.5 rounded-xl text-center shadow-[0_0_15px_rgba(34,211,238,0.1)] hover:border-cyan-400 transition-colors">
                  <p className="text-cyan-400 font-bold uppercase tracking-wider">UI Gateway / Portal</p>
                  <p className="text-[9px] text-gray-500 mt-0.5">Localhost Entry • Shared Component Library</p>
                </div>

                {/* Layer 2: Orchestration Mesh */}
                <div className="relative z-10 bg-gray-900 border border-amber-500/30 p-3.5 rounded-xl text-center shadow-[0_0_15px_rgba(245,158,11,0.1)] hover:border-amber-400 transition-colors">
                  <p className="text-amber-400 font-bold uppercase tracking-wider">Service Mesh (Linkerd)</p>
                  <p className="text-[9px] text-gray-500 mt-0.5">mTLS Encryption • Temporal.io Workflows</p>
                  
                  {/* Floating Agent Sub-blocks inside stack */}
                  <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-amber-500/10">
                    <div className="bg-gray-950 p-1.5 rounded border border-gray-800 text-[9px]">
                      SAGE Agent
                    </div>
                    <div className="bg-gray-950 p-1.5 rounded border border-gray-800 text-[9px]">
                      Studio Agents
                    </div>
                  </div>
                </div>

                {/* Layer 3: Database Consolidation */}
                <div className="relative z-10 bg-gray-900 border border-pink-500/30 p-3.5 rounded-xl text-center shadow-[0_0_15px_rgba(244,63,94,0.1)] hover:border-pink-400 transition-colors">
                  <p className="text-pink-400 font-bold uppercase tracking-wider">Consolidated Storage Backend</p>
                  <p className="text-[9px] text-gray-500 mt-0.5">PostgreSQL • Elasticsearch • Neo4j</p>
                  
                  {/* Visual DB boxes */}
                  <div className="flex justify-between gap-1.5 mt-2.5">
                    <div className="flex-1 bg-gray-950 py-1.5 rounded border border-pink-500/10 text-[9px] font-bold text-gray-400 hover:text-white hover:border-pink-500/30 transition-colors">
                      Relational
                    </div>
                    <div className="flex-1 bg-gray-950 py-1.5 rounded border border-pink-500/10 text-[9px] font-bold text-gray-400 hover:text-white hover:border-pink-500/30 transition-colors">
                      Search
                    </div>
                    <div className="flex-1 bg-gray-950 py-1.5 rounded border border-pink-500/10 text-[9px] font-bold text-gray-400 hover:text-white hover:border-pink-500/30 transition-colors">
                      Knowledge Graph
                    </div>
                  </div>
                </div>

                {/* Infrastructure */}
                <div className="bg-gray-950/90 border border-gray-800 p-2.5 rounded-xl text-center text-gray-500 text-[9px]">
                  🔒 Kubernetes Namespace Orchestration
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
