"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navLinks.map(link => link.href.substring(1));
      let current = "home";
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 200) {
          current = section;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace(/.*\#/, "");
    const elem = document.getElementById(targetId);
    if (elem) {
      window.scrollTo({
        top: elem.offsetTop,
        behavior: "smooth",
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Left Side: Logo & Name */}
        <div className="flex items-center gap-4 z-50">
          <div className="w-10 h-10 rounded-full bg-[#222] text-white flex items-center justify-center font-['Space_Grotesk'] text-lg font-bold">
            N
          </div>
          <Link 
            href="#home"
            onClick={(e) => scrollToSection(e, "#home")}
            className="flex items-center gap-3"
            aria-label="Home"
          >
            <div className="w-8 h-8 relative rounded-full overflow-hidden hidden sm:block">
              <Image 
                src="/profile.jpg" 
                alt="Huzefa" 
                fill 
                className="object-cover"
              />
            </div>
            <span className="text-lg font-bold font-['Space_Grotesk'] text-black tracking-tight">
              Huzefa Bagwan
            </span>
          </Link>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors ${
                activeSection === link.href.substring(1)
                  ? "bg-[#e5e5e5] text-black"
                  : "text-[#666] hover:text-black"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side: CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 z-50">
          <a 
            href="#contact"
            onClick={(e) => scrollToSection(e, "#contact")}
            className="hidden md:flex items-center gap-2 bg-[#111] text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-black transition-colors"
          >
            Hire Me <ArrowRight size={16} />
          </a>

          <button
            className="md:hidden text-black focus:outline-none p-1"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute top-0 left-0 w-full h-screen bg-[#f4f4f4]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`text-2xl font-['Space_Grotesk'] font-bold tracking-tight ${
                    activeSection === link.href.substring(1)
                      ? "text-black"
                      : "text-[#666]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a 
                href="#contact"
                onClick={(e) => scrollToSection(e, "#contact")}
                className="mt-4 flex items-center gap-2 bg-[#111] text-white px-8 py-4 rounded-full text-lg font-medium"
              >
                Hire Me <ArrowRight size={20} />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
