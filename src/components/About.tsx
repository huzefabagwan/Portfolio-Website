"use client";

import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="dark-section relative py-32 overflow-hidden">
      {/* Subtle vertical grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_100%] pointer-events-none"></div>
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-start gap-8"
        >
          {/* Main Title Stack */}
          <div className="flex flex-col font-['Space_Grotesk'] leading-[0.85] tracking-tighter uppercase font-bold text-7xl md:text-8xl lg:text-[110px]">
            <div className="flex flex-wrap gap-x-4">
              <span className="text-white">FROM</span>
              <span className="text-[#666]">IDEA</span>
            </div>
            <div className="flex flex-wrap gap-x-4">
              <span className="text-white">TO</span>
              <span className="text-[#666]">IMPACT</span>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-[#888] font-light max-w-lg mt-4 leading-relaxed">
            Building products at the intersection of AI, <span className="text-[#ff4d6d]">creativity,</span> and <span className="text-[#00e5ff]">technology.</span>
          </p>
          <p className="text-[#555] max-w-md font-light text-sm">
            I transform bold ideas into intelligent, intuitive applications that drive real-world impact.
          </p>

          <a 
            href="#contact"
            className="mt-4 flex items-center gap-4 border border-[#333] hover:border-[#666] text-white px-8 py-4 rounded-full font-medium transition-colors group"
          >
            Let's build something <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>

          <div className="flex items-center gap-4 mt-8 pt-8 border-t border-[#222]">
            <div className="w-12 h-12 rounded-full border border-dashed border-[#555] flex items-center justify-center text-[#555]">
              <Plus size={16} />
            </div>
            <span className="text-[#888] font-mono text-sm max-w-[150px]">
              Trusted by innovators worldwide
            </span>
          </div>
        </motion.div>

        {/* Right Portrait (Simulated Lighting) */}
        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[500px] aspect-square rounded-2xl overflow-hidden">
            {/* Dual color glow behind the image */}
            <div className="absolute top-1/2 left-0 w-1/2 h-full bg-[#00e5ff] blur-[100px] opacity-20 -translate-y-1/2 rounded-full"></div>
            <div className="absolute top-1/2 right-0 w-1/2 h-full bg-[#ff4d6d] blur-[100px] opacity-20 -translate-y-1/2 rounded-full"></div>
            
            <Image
              src="/profile.jpg"
              alt="Huzefa Bagwan"
              fill
              className="object-cover mix-blend-luminosity opacity-80"
            />
            {/* Overlay gradients to simulate the red/cyan lighting on the face */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00e5ff]/20 to-transparent mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-l from-[#ff4d6d]/20 to-transparent mix-blend-overlay"></div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
