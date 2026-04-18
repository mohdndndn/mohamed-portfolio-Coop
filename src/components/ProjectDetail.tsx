import React, { useState } from "react";
import { motion } from "motion/react";
import { ProjectData } from "../data";

export const ProjectDetail: React.FC<{ project: ProjectData; index: number }> = ({ project, index }) => {
  const [mainImage, setMainImage] = useState(project.galleryImages[0]);

  return (
    <section id={`project-${project.id}`} className="py-32 lg:py-48 px-6 md:px-12 border-t border-border/50 scroll-mt-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid lg:grid-cols-[1fr_1fr] gap-16 lg:gap-32 items-start"
        >
          {/* Content Side */}
          <div className={`flex flex-col ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <div className="text-accent font-mono font-bold tracking-[0.4em] uppercase text-[10px] bg-accent/5 border border-accent/20 px-3 py-1 rounded-full">
                  Case Study // 0{index + 1}
                </div>
                <div className="h-[1px] flex-1 bg-border" />
              </div>
              <h2 className="text-5xl lg:text-6xl font-display font-bold text-primary-text tracking-tighter mb-6 leading-tight">
                {project.title}
              </h2>
              {project.subtitle && (
                <h3 className="text-xl text-secondary-text font-light italic">{project.subtitle}</h3>
              )}
            </div>

            <div className="space-y-8 mb-16">
              {project.body.map((paragraph, i) => (
                <p key={i} className="text-lg text-secondary-text leading-relaxed font-light">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="p-8 bg-card-bg/50 backdrop-blur-sm border border-border rounded-3xl">
              <h4 className="text-[10px] font-mono font-bold text-accent uppercase tracking-[0.3em] mb-8">Technical Stack</h4>
              <div className="grid grid-cols-2 gap-y-6 gap-x-8">
                {project.skills.map((skill) => (
                  <div key={skill} className="flex items-center justify-between group/skill">
                    <span className="text-sm font-display font-medium text-primary-text group-hover/skill:text-accent transition-colors">
                      {skill}
                    </span>
                    <div className="w-1 h-1 rounded-full bg-border group-hover/skill:bg-accent transition-colors" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Gallery Side */}
          <div className={`flex flex-col gap-8 ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
            {/* Main Image Container */}
            <div className="relative group">
              <div className="aspect-[4/3] rounded-[40px] overflow-hidden bg-card-bg border border-border shadow-xl shadow-black/5 relative">
                <motion.img 
                  key={mainImage.url}
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                  src={mainImage.url} 
                  alt={mainImage.label || project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Image Overlay Label */}
                <div className="absolute bottom-6 left-6 right-6 z-20 bg-background/80 backdrop-blur-md border border-border p-4 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="text-[10px] font-mono text-accent mb-1 uppercase tracking-widest">Component Analysis</div>
                  <div className="text-xs font-display font-medium text-primary-text">{mainImage.label || "System Detail View"}</div>
                </div>
              </div>
              
              {/* Decorative Accents */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-accent/20 rounded-tr-[40px] pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-accent/20 rounded-bl-[40px] pointer-events-none" />
            </div>

            {/* Thumbnails Grid */}
            <div className="grid grid-cols-4 gap-6">
              {project.galleryImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-500 group ${mainImage.url === img.url ? 'border-accent shadow-lg scale-105' : 'border-border/50 hover:border-accent/50 opacity-80 hover:opacity-100'}`}
                >
                  <img 
                    src={img.url} 
                    alt={`Thumbnail ${i + 1}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  {mainImage.url === img.url && (
                    <div className="absolute inset-0 bg-accent/10 pointer-events-none" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
