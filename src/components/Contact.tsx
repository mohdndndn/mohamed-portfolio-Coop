import React from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Linkedin, FileText } from "lucide-react";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 lg:py-64 px-6 md:px-12 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-t from-accent/10 to-transparent -z-10" />

      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-block text-[10px] font-mono font-bold text-accent uppercase tracking-[0.5em] mb-10">
            Get In Touch // 04
          </div>
          <h2 className="text-5xl md:text-7xl font-display font-bold text-primary-text tracking-tighter mb-10 leading-[0.85]">
            Seeking <span className="text-accent italic">Co-op</span> Opportunities.
          </h2>
          <p className="text-xl md:text-2xl text-secondary-text mb-16 max-w-2xl mx-auto font-light leading-relaxed">
            I am a driven Mechanical Engineering student actively seeking Co-op roles. Ready to bring my hands-on experience in CAD, FEA, and manufacturing to your team.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-20">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:mhdamer2006@gmail.com"
              className="group flex flex-col items-center gap-4 p-8 rounded-3xl border border-border bg-card-bg/50 backdrop-blur-sm hover:border-accent/50 transition-all duration-500 w-full md:w-auto min-w-[280px]"
            >
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-500">
                <Mail size={20} />
              </div>
              <div className="text-[10px] font-mono font-bold text-secondary-text uppercase tracking-widest">Email Me At</div>
              <div className="text-lg font-display font-bold text-primary-text">mhdamer2006@gmail.com</div>
            </motion.a>

            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              className="group flex flex-col items-center gap-4 p-8 rounded-3xl border border-border bg-card-bg/50 backdrop-blur-sm hover:border-accent/50 transition-all duration-500 w-full md:w-auto min-w-[280px]"
            >
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-500">
                <Linkedin size={20} />
              </div>
              <div className="text-[10px] font-mono font-bold text-secondary-text uppercase tracking-widest">Connect On</div>
              <div className="text-lg font-display font-bold text-primary-text">LinkedIn Profile</div>
            </motion.a>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#" 
              className="accent-button flex items-center gap-3 shadow-xl shadow-accent/20"
            >
              <FileText size={18} />
              Download Resume
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
