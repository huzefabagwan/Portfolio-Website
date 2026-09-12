"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const focusAreas = [
  "Full Stack Development",
  "Backend Engineering",
  "API Development",
  "AI/ML Integration",
  "System Integration",
  "Problem Solving",
  "Hackathon Development"
];

export default function Experience() {
  return (
    <section id="experience" className="dark-section relative py-32 border-t border-[#222]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-4 text-[#00e5ff] font-mono text-sm tracking-wider">
            <span className="w-12 h-[1px] bg-[#00e5ff]"></span>
            <span>04 // HISTORY</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-['Space_Grotesk'] font-bold text-[#f0f0f0]">
            Development Experience
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl text-[#d0d0d5] leading-relaxed font-light mb-10">
              Hands-on development experience through software projects, hackathons, team-based engineering, backend integration, AI/ML experimentation, and practical problem solving.
            </p>
            
            <div className="flex flex-wrap gap-3">
              {focusAreas.map((area, i) => (
                <motion.span
                  key={area}
                  className="px-4 py-2 border border-[#222] bg-[#0a0a0f] text-[#a0a0ab] rounded-sm text-sm hover:border-[#00e5ff] hover:text-[#00e5ff] transition-colors"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  {area}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass-panel p-8 md:p-12 rounded-sm relative overflow-hidden"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="absolute top-0 right-0 p-6 text-[#333]">
              <Terminal size={48} strokeWidth={1} />
            </div>
            
            <h3 className="text-2xl font-bold font-['Space_Grotesk'] mb-2 text-[#888]">Professional Timeline</h3>
            <p className="text-[#a0a0ab] font-mono mb-8">Role and company history</p>
            
            <div className="border-l-2 border-[#222] pl-6 py-2 relative">
              <div className="absolute w-3 h-3 bg-[#333] rounded-full -left-[7px] top-4"></div>
              <p className="font-mono text-[#555] italic">
                Details to be added
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
