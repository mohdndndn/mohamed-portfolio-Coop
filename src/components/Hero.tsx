import React from "react";
import { motion } from "motion/react";
import { FileText, ArrowRight } from "lucide-react";

export const Hero: React.FC = () => {
  const headline = "Designing and Building Real Mechanical Systems";

  return (
    <section className="relative pt-32 pb-24 lg:pt-56 lg:pb-40 px-6 md:px-12 overflow-hidden">
      {/* Background Technical Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-1/4 left-10 w-[1px] h-40 bg-gradient-to-b from-transparent via-accent/20 to-transparent" />
        <div className="absolute top-1/2 right-20 w-60 h-[1px] bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 border border-accent/10 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-24 items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-3 px-4 py-2 bg-card-bg/50 backdrop-blur-sm border border-border rounded-full mb-10"
          >
            <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(59,130,246,0.5)] animate-pulse" />
            <span className="text-[10px] font-mono font-bold text-secondary-text uppercase tracking-[0.3em]">
              Precision Engineering // 2024
            </span>
          </motion.div>
          
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] text-primary-text mb-10 tracking-tighter">
            {headline.split(' ').map((word, i) => (
              <span key={i} className="inline-block mr-4 last:mr-0">
                {word}
              </span>
            ))}
          </h1>
          
          <p className="text-xl lg:text-2xl text-secondary-text mb-12 max-w-2xl leading-relaxed font-light">
            Mechanical Engineering student at Toronto Metropolitan University. Specializing in <span className="text-primary-text font-medium">CAD design</span>, <span className="text-primary-text font-medium">CNC manufacturing</span>, and <span className="text-primary-text font-medium">structural validation</span>.
          </p>
          
          <div className="flex flex-wrap gap-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#projects" 
              className="accent-button flex items-center gap-3 shadow-xl shadow-accent/20"
            >
              Explore Projects
              <ArrowRight size={18} />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#" 
              className="outline-button flex items-center gap-3"
            >
              <FileText size={18} />
              Resume.pdf
            </motion.a>
          </div>

          {/* Stats/Quick Info */}
          <div className="mt-20 grid grid-cols-3 gap-8 border-t border-border pt-10 max-w-xl">
            <div>
              <div className="text-2xl font-display font-bold text-primary-text">120+</div>
              <div className="text-[10px] uppercase tracking-widest text-secondary-text mt-1">Parts Fabricated</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-primary-text">5+</div>
              <div className="text-[10px] uppercase tracking-widest text-secondary-text mt-1">Major Projects</div>
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-primary-text">3.0k</div>
              <div className="text-[10px] uppercase tracking-widest text-secondary-text mt-1">Max RPM Dyno</div>
            </div>
          </div>
        </motion.div>

        {/* Right Visuals */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 w-full aspect-[4/5] rounded-[40px] overflow-hidden border border-border shadow-xl shadow-black/5 group">
            <div className="absolute inset-0 bg-accent/10 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700 z-10" />
            <img 
              src="/mohamed12.png" 
              alt="Mohamed Amer El Bekshi"
              className="w-full h-full object-cover transition-transform duration-1000 scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
            {/* Technical Overlay */}
            <div className="absolute bottom-8 left-8 z-20 bg-background/80 backdrop-blur-md border border-border p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="text-[10px] font-mono text-accent mb-1">COORDINATES</div>
              <div className="text-xs font-mono text-primary-text">43.6532° N, 79.3832° W</div>
            </div>
          </div>
          
          {/* Decorative Background Glows */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-[120px] -z-10" />
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-accent/5 rounded-full blur-[100px] -z-10" />
        </motion.div>
      </div>
    </section>
  );
};
