"use client";

import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Certifications() {
  return (
    <section id="certifications" className="dark-section relative py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 text-[#00e5ff] font-mono text-sm tracking-wider mb-4">
              <span className="w-8 h-[1px] bg-[#00e5ff]"></span>
              <span>07 // CREDENTIALS</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-['Space_Grotesk'] font-bold text-[#f0f0f0]">
              Certifications
            </h2>
          </motion.div>

          <motion.div
            className="md:col-span-8 glass-panel p-8 rounded-sm border-l-2 border-l-[#333] flex items-center gap-6"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="p-4 bg-[#111] rounded-full text-[#555]">
              <Award size={32} />
            </div>
            <div>
              <p className="text-[#a0a0ab] font-mono italic">
                Details to be added
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
