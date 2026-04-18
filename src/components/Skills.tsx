import React from "react";
import { motion } from "motion/react";
import { skillCategories } from "../data";

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-32 lg:py-48 px-6 md:px-12 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[160px] -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block text-[10px] font-mono font-bold text-accent uppercase tracking-[0.4em] mb-6 border border-accent/20 px-4 py-1 rounded-full"
          >
            Capabilities
          </motion.div>
          <h2 className="text-5xl md:text-6xl font-display font-bold text-primary-text tracking-tighter mb-6">
            Technical <span className="text-accent italic">Proficiency</span>
          </h2>
          <p className="text-xl text-secondary-text max-w-2xl mx-auto font-light">
            Core competencies across mechanical design, structural analysis, and advanced manufacturing.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border/50 border border-border rounded-3xl overflow-hidden shadow-xl shadow-black/5">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-background p-10 lg:p-12 group hover:bg-card-bg transition-colors duration-500"
            >
              <div className="mb-10 flex items-center justify-between">
                <h3 className="text-xs font-mono font-bold text-accent uppercase tracking-widest">{category.name}</h3>
                <div className="w-8 h-[1px] bg-border group-hover:w-12 group-hover:bg-accent transition-all duration-500" />
              </div>
              <ul className="space-y-6">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center justify-between group/item">
                    <span className="text-primary-text font-display text-lg font-medium tracking-tight group-hover/item:text-accent transition-colors">
                      {skill}
                    </span>
                    <div className="w-1.5 h-1.5 rounded-full bg-border group-hover/item:bg-accent transition-colors" />
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Technical Footer */}
        <div className="mt-20 flex flex-wrap justify-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
          {["SolidWorks", "ANSYS", "AutoCAD", "MATLAB", "Python"].map((tool) => (
            <span key={tool} className="text-sm font-mono font-bold tracking-[0.3em] uppercase">{tool}</span>
          ))}
        </div>
      </div>
    </section>
  );
};
