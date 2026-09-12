"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function WhatIDo() {
  return (
    <section id="what-i-do" className="relative w-full min-h-screen flex items-center justify-center py-24 overflow-hidden bg-black z-10">
      
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 relative flex flex-col md:flex-row items-center justify-between">
        
        {/* Left Side: Typography */}
        <div className="flex flex-col z-20 md:w-1/3 mb-12 md:mb-0">
          <motion.h2 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-8xl lg:text-9xl font-black leading-none tracking-tighter"
          >
            <span className="block text-white">WHAT</span>
            <span className="block text-neon-purple text-glow-purple">I DO</span>
          </motion.h2>
        </div>

        {/* Center: 3D Character (Absolute on desktop, relative on mobile) */}
        <div className="md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full max-w-lg md:max-w-xl lg:max-w-2xl z-10 pointer-events-none mb-12 md:mb-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative w-full aspect-square drop-shadow-[0_0_30px_rgba(176,38,255,0.2)]"
          >
            <Image 
              src="/3d_developer_avatar.png" 
              alt="3D Developer Avatar" 
              fill
              className="object-contain"
              priority
            />
          </motion.div>
        </div>

        {/* Right Side: Feature Cards */}
        <div className="flex flex-col gap-8 z-20 md:w-1/3 md:ml-auto">
          
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="crosshair-card group"
          >
            <div className="crosshair-tl"></div>
            <div className="crosshair-tr"></div>
            <div className="crosshair-bl"></div>
            <div className="crosshair-br"></div>
            
            <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">DEVELOP</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Started building websites with JavaScript and PHP, now I craft them with TypeScript, React, Next.js, Node... and a little bit of magic!
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="crosshair-card group"
          >
            <div className="crosshair-tl"></div>
            <div className="crosshair-tr"></div>
            <div className="crosshair-bl"></div>
            <div className="crosshair-br"></div>
            
            <h3 className="text-3xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">DESIGN</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              I started designing as a hobby, but like many hobbies, it slowly crept into my career—now it won't leave me alone!
            </p>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
