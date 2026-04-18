import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight } from "lucide-react";
import { projects } from "../data";

export const ProjectGrid: React.FC = () => {
  const [filter, setFilter] = useState("ALL");
  const filters = ["ALL", "DESIGN", "MFG", "FEA"];

  const filteredProjects = projects.filter(p => {
    if (filter === "ALL") return true;
    const skillsStr = p.skills.join(" ").toUpperCase();
    if (filter === "DESIGN") return skillsStr.includes("DESIGN") || skillsStr.includes("CAD");
    if (filter === "MFG") return skillsStr.includes("MACHINING") || skillsStr.includes("MANUFACTURING") || skillsStr.includes("ASSEMBLY");
    if (filter === "FEA") return skillsStr.includes("ANSYS") || skillsStr.includes("FEA") || skillsStr.includes("ANALYSIS");
    return true;
  });

  return (
    <section id="projects" className="py-32 lg:py-48 px-6 md:px-12 relative">
      {/* Section Divider with Label */}
      <div className="absolute top-0 left-0 w-full flex items-center gap-8 px-6 md:px-12 pointer-events-none">
        <div className="h-[1px] flex-1 bg-border" />
        <span className="text-[10px] font-mono font-bold text-secondary-text uppercase tracking-[0.5em] whitespace-nowrap">
          Selected Works // 001-005
        </span>
        <div className="h-[1px] flex-1 bg-border" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-primary-text tracking-tighter mb-6">
              Engineering <span className="text-accent italic">Showcase</span>
            </h2>
            <p className="text-xl text-secondary-text leading-relaxed font-light">
              A curated selection of mechanical design, manufacturing, and structural validation projects.
            </p>
          </div>
          <div className="hidden md:block text-right">
            <div className="text-[10px] font-mono text-secondary-text uppercase tracking-widest mb-2">FILTER BY</div>
            <div className="flex gap-4">
              {filters.map((f) => (
                <button 
                  key={f} 
                  onClick={() => setFilter(f)}
                  className={`text-xs font-bold transition-colors ${filter === f ? 'text-accent' : 'text-primary-text hover:text-accent'}`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.a
                layout
                key={project.id}
                href={`#project-${project.id}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group technical-card flex flex-col relative"
              >
              {/* Project Number */}
              <div className="absolute top-6 left-6 z-20 text-[10px] font-mono font-bold text-primary-text bg-background/80 backdrop-blur-md px-2 py-1 rounded-md border border-border">
                0{index + 1}
              </div>

              <div className="aspect-[16/10] overflow-hidden relative shrink-0">
                <img 
                  src={project.coverImage} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity duration-500" />
              </div>

              <div className="p-8 flex flex-col flex-1 relative">
                {/* Decorative Line */}
                <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
                
                <h3 className="text-2xl font-display font-bold text-primary-text mb-3 group-hover:text-accent transition-all duration-300">
                  {project.title}
                </h3>
                
                {project.subtitle ? (
                  <p className="text-sm text-secondary-text mb-8 line-clamp-2 font-light leading-relaxed">
                    {project.subtitle}
                  </p>
                ) : (
                  <p className="text-sm text-secondary-text mb-8 line-clamp-2 font-light leading-relaxed">
                    {project.body[0]}
                  </p>
                )}

                <div className="mt-auto flex items-center justify-between pt-6 border-t border-border/50">
                  <div className="flex gap-2">
                    {project.skills.slice(0, 2).map((skill) => (
                      <span key={skill} className="text-[9px] font-mono font-bold text-accent uppercase tracking-wider bg-accent/5 px-2 py-1 rounded border border-accent/10">
                        {skill}
                      </span>
                    ))}
                  </div>
                  <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-300">
                    <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
