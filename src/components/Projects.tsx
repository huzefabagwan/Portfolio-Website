"use client";

import { motion } from "framer-motion";
import { ArrowRight, Database, Code, BrainCircuit, Activity } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="dark-section relative py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4 mb-20"
        >
          <div className="flex items-center gap-4 text-[#00e5ff] font-mono text-sm tracking-wider">
            <span className="w-12 h-[1px] bg-[#00e5ff]"></span>
            <span>03 // PORTFOLIO</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-['Space_Grotesk'] font-bold text-[#f0f0f0]">
            Selected Work
          </h2>
        </motion.div>

        {/* RAILOPT Project */}
        <div className="flex flex-col gap-12 mb-32 relative">
          {/* Main Project Header */}
          <motion.div 
            className="flex flex-col lg:flex-row gap-8 lg:items-end justify-between border-b border-[#222] pb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-5xl md:text-7xl font-bold font-['Space_Grotesk'] tracking-tighter mb-4">
                RAIL<span className="text-[#00e5ff]">OPT</span>
              </h3>
              <p className="text-xl md:text-2xl text-[#f0f0f0] font-light max-w-2xl">
                AI-Powered Railway Maintenance Block Planning & Optimization
              </p>
            </div>
            <div className="text-right">
              <div className="inline-block px-4 py-2 border border-[#333] rounded-sm text-sm font-mono text-[#a0a0ab] mb-2">
                ROLE: Backend + Integration / AI-ML Integration
              </div>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Column: Description & Features */}
            <motion.div 
              className="lg:col-span-7 flex flex-col gap-8"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="glass-panel p-8 rounded-sm">
                <p className="text-lg text-[#d0d0d5] leading-relaxed font-light mb-6">
                  RAILOPT is an AI-powered railway maintenance block planning and optimization decision-support system designed to help railway controllers analyze maintenance requirements, prioritize work, detect conflicts, and generate practical block planning recommendations.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {["React", "Vite", "Tailwind CSS", "Python", "FastAPI", "Pydantic", "scikit-learn", "Pandas", "NumPy"].map(tech => (
                    <span key={tech} className="px-3 py-1 bg-[#111] text-[#00e5ff] text-xs font-mono border border-[#00e5ff]/30 rounded-sm">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <h4 className="text-lg font-bold mb-4 font-['Space_Grotesk'] border-b border-[#333] pb-2">Key Features</h4>
                <ul className="grid sm:grid-cols-2 gap-y-3 gap-x-6 text-[#a0a0ab] font-light">
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> Railway maintenance task analysis</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> AI-based priority assessment</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> Maintenance block optimization</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> Conflict detection</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> Data integration</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> Train/traffic awareness</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> ML-based priority prediction</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> Rule Engine + ML hybrid</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> FastAPI backend</li>
                  <li className="flex items-center gap-2"><ArrowRight size={14} className="text-[#00e5ff]" /> Interactive frontend dashboard</li>
                </ul>
              </div>

              {/* Safety & Disclaimer */}
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="border border-red-900/30 bg-red-950/10 p-6 rounded-sm">
                  <h4 className="text-red-400 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                    <Activity size={16} /> Safety Principle
                  </h4>
                  <p className="text-sm text-[#a0a0ab] font-light">
                    Safety-critical rules remain authoritative. The ML model must not downgrade a safety-critical maintenance task.
                  </p>
                </div>
                <div className="border border-yellow-900/30 bg-yellow-950/10 p-6 rounded-sm">
                  <h4 className="text-yellow-400 font-bold mb-2 flex items-center gap-2 text-sm uppercase tracking-wider">
                    <Database size={16} /> Data Context
                  </h4>
                  <p className="text-sm text-[#a0a0ab] font-light">
                    RAILOPT uses synthetic/simulated data for development. Real deployment requires authorized operational data.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Right Column: ML Architecture & Flow */}
            <motion.div 
              className="lg:col-span-5 flex flex-col gap-6"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <div className="glass-panel p-6 rounded-sm h-full flex flex-col">
                <h4 className="text-xl font-bold mb-6 font-['Space_Grotesk'] flex items-center gap-2 text-[#f0f0f0]">
                  <BrainCircuit size={20} className="text-[#00e5ff]" /> ML Architecture Flow
                </h4>
                
                <div className="flex-grow flex flex-col justify-between py-4 relative">
                  <div className="absolute left-4 top-4 bottom-4 w-px bg-gradient-to-b from-[#333] via-[#00e5ff] to-[#333]"></div>
                  
                  {[
                    "Simulator Data", "Dataset Generation", "Feature Engineering", 
                    "Label Generation", "ML Model Training", "Validation / Evaluation",
                    "ML Priority Prediction", "Rule Engine + ML", 
                    "Priority Decision Layer", "Block Optimizer"
                  ].map((step, i) => (
                    <motion.div 
                      key={step} 
                      className="flex items-center gap-4 relative z-10"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + (i * 0.1) }}
                    >
                      <div className="w-8 h-8 rounded-full bg-[#111] border border-[#333] flex items-center justify-center text-[10px] font-mono text-[#00e5ff]">
                        {i + 1}
                      </div>
                      <div className="text-sm text-[#d0d0d5] font-mono">{step}</div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 border-t border-[#333] pt-6">
                  <h5 className="text-sm text-[#a0a0ab] mb-3 font-mono">CLASSIFICATION (RANDOM FOREST)</h5>
                  <div className="flex gap-2">
                    <span className="flex-1 py-1 text-center text-xs font-bold bg-green-900/20 text-green-400 border border-green-900/50 rounded-sm">LOW</span>
                    <span className="flex-1 py-1 text-center text-xs font-bold bg-yellow-900/20 text-yellow-400 border border-yellow-900/50 rounded-sm">MEDIUM</span>
                    <span className="flex-1 py-1 text-center text-xs font-bold bg-orange-900/20 text-orange-400 border border-orange-900/50 rounded-sm">HIGH</span>
                    <span className="flex-1 py-1 text-center text-xs font-bold bg-red-900/20 text-red-400 border border-red-900/50 rounded-sm">CRITICAL</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Future Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {[2, 3].map((num) => (
            <motion.div
              key={num}
              className="glass-panel p-10 rounded-sm flex flex-col justify-between aspect-video border border-dashed border-[#333] hover:border-[#00e5ff]/50 transition-colors group relative overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 * num }}
            >
              <div className="absolute inset-0 tech-grid-bg opacity-5 group-hover:opacity-10 transition-opacity"></div>
              <div className="relative z-10">
                <div className="text-[#555] font-mono text-sm mb-4">Project 0{num}</div>
                <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-[#888] group-hover:text-[#f0f0f0] transition-colors">Future Project</h3>
              </div>
              <div className="relative z-10">
                <p className="text-[#555] font-mono text-sm flex items-center gap-2">
                  <Code size={16} /> Details to be added
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
