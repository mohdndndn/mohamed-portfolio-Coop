import React from "react";
import { motion } from "motion/react";

export const About: React.FC = () => {
  const stats = [
    { label: "Design Teams", value: "02", detail: "FSAE & Mars Rover" },
    { label: "Fabrication", value: "120+", detail: "Custom Parts Machined" },
    { label: "Core Skills", value: "CAD", detail: "SolidWorks & ANSYS" },
    { label: "Status", value: "Co-op", detail: "Actively Seeking Roles" }
  ];

  return (
    <section id="about" className="py-32 lg:py-48 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          
          {/* Left: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block text-[10px] font-mono font-bold text-accent uppercase tracking-[0.4em] mb-8">
              Background // 01
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-primary-text tracking-tighter mb-10 leading-[0.9]">
              Engineering <span className="text-accent italic">Philosophy</span>
            </h2>
            <div className="space-y-8">
              <p className="text-2xl text-secondary-text leading-relaxed font-light">
                Mechanical Engineering student at Toronto Metropolitan University. My work bridges the gap between <span className="text-primary-text font-medium">theoretical analysis</span> and <span className="text-primary-text font-medium">physical realization</span>.
              </p>
              <p className="text-lg text-secondary-text leading-relaxed font-light">
                From designing high-performance suspension uprights for Formula SAE to managing the manufacturing of 120+ custom parts for a Mars Rover, I thrive in environments that demand precision, structural integrity, and innovative problem-solving.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-6">
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-accent">
                <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
              </div>
              <span className="text-xs font-mono font-bold text-primary-text uppercase tracking-widest">Currently based in Toronto, Canada</span>
            </div>
          </motion.div>
          
          {/* Right: Technical Stats Grid */}
          <div className="grid grid-cols-2 gap-px bg-border/30 border border-border rounded-3xl overflow-hidden shadow-xl shadow-black/5">
            {stats.map((stat, index) => (
              <motion.div 
                key={stat.label} 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-10 bg-background hover:bg-card-bg transition-colors duration-500 group"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-primary-text mb-4 group-hover:text-accent transition-colors">
                  {stat.value}
                </div>
                <div className="text-[10px] font-mono font-bold text-secondary-text uppercase tracking-[0.3em] mb-1">
                  {stat.label}
                </div>
                <div className="text-[9px] font-mono text-secondary-text/50 uppercase tracking-widest">
                  {stat.detail}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
