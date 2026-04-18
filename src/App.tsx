/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectDetail } from './components/ProjectDetail';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { projects } from './data';

function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-primary-text selection:bg-accent/30 selection:text-white">
      {/* Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-[100] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply" />
      
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <ProjectGrid />
        
        {/* Full Project Details Layer */}
        <div className="relative">
          {projects.map((project, index) => (
            <ProjectDetail key={project.id} project={project} index={index} />
          ))}
        </div>

        <Skills />
        <Contact />
      </main>
      
      <footer className="py-12 text-center border-t border-border bg-card-bg/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-sm font-mono text-secondary-text uppercase tracking-widest">
              © {new Date().getFullYear()} MOHAMED AMER
            </div>
            <div className="flex gap-8">
              {["LinkedIn", "Email", "Resume"].map((link) => (
                <a key={link} href="#" className="text-[10px] font-mono font-bold text-secondary-text hover:text-accent uppercase tracking-[0.2em] transition-colors">
                  {link}
                </a>
              ))}
            </div>
            <div className="text-[10px] font-mono text-secondary-text/50 uppercase tracking-widest">
              Built with Precision // v2.0
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
