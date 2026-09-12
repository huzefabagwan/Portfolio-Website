"use client";

import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="dark-section relative py-32 border-t border-[#222]">
      <div className="absolute inset-0 tech-grid-bg opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-4 mb-16 text-center items-center"
        >
          <div className="flex items-center gap-4 text-[#00e5ff] font-mono text-sm tracking-wider">
            <span className="w-8 h-[1px] bg-[#00e5ff]"></span>
            <span>08 // CONTACT</span>
            <span className="w-8 h-[1px] bg-[#00e5ff]"></span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-['Space_Grotesk'] font-bold text-[#f0f0f0] max-w-3xl">
            Let's Build Something Meaningful
          </h2>
          <p className="text-xl text-[#a0a0ab] font-light mt-4">
            Have a project, idea, or technical problem to discuss?
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Form UI */}
          <motion.div
            className="glass-panel p-8 md:p-10 rounded-sm relative border border-[#222] bg-[#111]"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <form 
              className="flex flex-col gap-6"
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const email = formData.get('email');
                const message = formData.get('message');
                window.location.href = `mailto:huzefabagwan187@gmail.com?subject=Portfolio Contact from ${name}&body=Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
              }}
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-[#a0a0ab] uppercase tracking-wider">Name</label>
                  <input required name="name" type="text" className="w-full bg-[#1a1a1c] border border-[#333] p-4 text-[#f0f0f0] placeholder:text-[#555] rounded-sm focus:outline-none focus:border-[#00e5ff] transition-colors" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-mono text-[#a0a0ab] uppercase tracking-wider">Email</label>
                  <input required name="email" type="email" className="w-full bg-[#1a1a1c] border border-[#333] p-4 text-[#f0f0f0] placeholder:text-[#555] rounded-sm focus:outline-none focus:border-[#00e5ff] transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono text-[#a0a0ab] uppercase tracking-wider">Message</label>
                <textarea required name="message" rows={5} className="w-full bg-[#1a1a1c] border border-[#333] p-4 text-[#f0f0f0] placeholder:text-[#555] rounded-sm focus:outline-none focus:border-[#00e5ff] transition-colors resize-none" placeholder="Tell me about your project..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-white hover:bg-gray-200 text-black font-bold rounded-sm flex items-center justify-center gap-2 transition-colors">
                Send Message <Send size={18} />
              </button>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex flex-col justify-center gap-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {[
              { icon: <Mail size={24} />, label: "Email", value: "huzefabagwan187@gmail.com", href: "mailto:huzefabagwan187@gmail.com" },
              { icon: <FaLinkedin size={24} />, label: "LinkedIn", value: "linkedin.com/in/huzefabagwan", href: "https://www.linkedin.com/in/huzefabagwan/" },
              { icon: <FaGithub size={24} />, label: "GitHub", value: "github.com/huzefabagwan", href: "https://github.com/huzefabagwan" },
            ].map((contact, i) => (
              <a href={contact.href} target="_blank" rel="noopener noreferrer" key={contact.label} className="flex items-center gap-6 group cursor-pointer">
                <div className="w-14 h-14 rounded-full border border-[#333] flex items-center justify-center text-[#a0a0ab] group-hover:border-[#00e5ff] group-hover:text-[#00e5ff] group-hover:shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-all duration-300">
                  {contact.icon}
                </div>
                <div>
                  <h4 className="text-sm font-mono text-[#555] uppercase tracking-wider mb-1">{contact.label}</h4>
                  <p className="text-lg text-[#d0d0d5] font-light group-hover:text-white transition-colors">{contact.value}</p>
                </div>
              </a>
            ))}

            <div className="mt-8 pt-8 border-t border-[#222]">
              <h4 className="text-sm font-mono text-[#555] uppercase tracking-wider mb-4">Resume</h4>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 border border-[#444] hover:border-[#00e5ff] hover:text-[#00e5ff] rounded-sm text-[#d0d0d5] font-mono transition-all duration-300">
                View / Download Resume
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
