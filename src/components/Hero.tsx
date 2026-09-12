"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const elem = document.getElementById(id);
    if (elem) {
      window.scrollTo({
        top: elem.offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#f4f4f4] pt-20"
    >
      {/* Background Typography */}
      <div className="bg-text-hero font-['Space_Grotesk']">
        HUZEFA
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full z-10 grid lg:grid-cols-3 gap-8 items-center h-[calc(100vh-100px)]">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-start gap-6 lg:order-1 order-2"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-['Space_Grotesk'] text-black leading-[1.1] tracking-tight">
            Full Stack<br />Developer
          </h1>
          <p className="text-[#555] text-lg md:text-xl font-light max-w-sm">
            Designing and building digital solutions that are clean, scalable, and practically focused.
          </p>
          <a 
            href="#contact"
            onClick={(e) => scrollToSection(e, "contact")}
            className="mt-2 flex items-center gap-2 bg-[#111] text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-colors shadow-lg"
          >
            Let's collaborate <ArrowUpRight size={18} />
          </a>
        </motion.div>

        {/* Center Image Cutout */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex justify-center items-center lg:order-2 order-1 h-full"
        >
          <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-[200px] overflow-hidden border-[12px] border-white shadow-2xl bg-white">
            <Image
              src="/profile.jpg"
              alt="Huzefa Bagwan"
              fill
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        {/* Right Social Pills */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col gap-4 items-end justify-center lg:order-3 order-3"
        >
          {[
            { name: "GitHub", icon: <FaGithub size={18} />, href: "https://github.com/huzefabagwan" },
            { name: "LinkedIn", icon: <FaLinkedin size={18} />, href: "https://www.linkedin.com/in/huzefabagwan/" },
            { name: "Email", icon: <Mail size={18} />, href: "mailto:huzefabagwan187@gmail.com" },
          ].map((social) => (
            <a 
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-light flex items-center gap-3 px-6 py-3 w-40 text-black font-medium hover:bg-gray-50 transition-colors"
            >
              {social.icon}
              {social.name}
            </a>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
