"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    num: "01",
    title: "Programming Languages",
    skills: ["Python", "JavaScript", "C++"]
  },
  {
    num: "02",
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS"]
  },
  {
    num: "03",
    title: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "Express", "REST APIs"]
  },
  {
    num: "04",
    title: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL"]
  },
  {
    num: "05",
    title: "AI / Machine Learning",
    skills: ["scikit-learn", "Pandas", "NumPy", "Data Preprocessing"]
  },
  {
    num: "06",
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "VS Code", "Postman"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="dark-section relative py-32 overflow-hidden bg-[#0c0c0e]">
      
      {/* Huge Background Typography */}
      <div className="bg-text-skills font-['Space_Grotesk'] tracking-tighter select-none">
        SKILLS
      </div>
      
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="dark-card p-8 min-h-[280px] flex flex-col hover:border-[#444] transition-colors"
            >
              <div className="text-[#a0a0ab] font-mono text-sm mb-6 font-bold tracking-widest">
                {category.num}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-8 font-['Space_Grotesk']">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3 mt-auto">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="dark-card-pill px-4 py-2 text-sm font-medium transition-colors hover:text-white hover:border-[#555]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
