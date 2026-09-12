"use client";

import { motion } from "framer-motion";
import { Code2, GitBranch, Lightbulb } from "lucide-react";

export default function ProblemSolving() {
  return (
    <section id="problem-solving" className="dark-section relative py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4 mb-16 items-center text-center"
        >
          <div className="flex items-center gap-4 text-[#00e5ff] font-mono text-sm tracking-wider justify-center">
            <span className="w-8 h-[1px] bg-[#00e5ff]"></span>
            <span>05 // LOGIC</span>
            <span className="w-8 h-[1px] bg-[#00e5ff]"></span>
          </div>
          <h2 className="text-4xl md:text-5xl font-['Space_Grotesk'] font-bold text-[#f0f0f0]">
            Problem Solving
          </h2>
          <p className="text-lg text-[#a0a0ab] max-w-2xl mt-4 font-light leading-relaxed">
            I enjoy breaking complex problems into smaller, understandable components and building practical solutions through algorithms, data structures, backend systems, and intelligent decision-making workflows.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: <Code2 size={24} />, title: "Data Structures & Algorithms" },
            { icon: <GitBranch size={24} />, title: "System Design" },
            { icon: <Lightbulb size={24} />, title: "AI/ML Logic" },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="glass-panel p-8 text-center flex flex-col items-center justify-center gap-4 rounded-sm border border-[#222]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="text-[#00e5ff]">{item.icon}</div>
              <h3 className="font-['Space_Grotesk'] font-bold text-[#f0f0f0]">{item.title}</h3>
            </motion.div>
          ))}
        </div>

        {/* Coding Profiles */}
        <motion.div 
          className="glass-panel p-8 md:p-12 rounded-sm border border-dashed border-[#333]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-xl font-bold font-['Space_Grotesk'] mb-6 text-[#888] text-center">Competitive Programming & Platforms</h3>
          
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            {["LeetCode", "HackerRank", "CodeChef"].map(platform => (
              <div key={platform} className="p-6 bg-[#0a0a0f] border border-[#111] rounded-sm">
                <h4 className="text-[#d0d0d5] font-bold mb-3">{platform}</h4>
                <p className="text-sm text-[#555] font-mono italic">Profile details to be added</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
