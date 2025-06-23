import React from 'react';
import { Download, Mail } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-light-darker to-light dark:from-dark-darker dark:to-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark dark:bg-grid-white bg-[size:20px_20px] opacity-[var(--grid-opacity)]"></div>
      <div className="container mx-auto px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-dark dark:text-white mb-4">About Me</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="bg-dark/5 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-8 shadow-xl border border-dark/10 dark:border-white/10">
            <p className="text-dark/80 dark:text-gray-300 leading-relaxed mb-8 text-lg">
              I'm a passionate Data Scientist with expertise in machine learning, statistical analysis, 
              and data visualization. With a strong background in both theoretical and practical aspects 
              of data science, I help organizations make data-driven decisions and build intelligent solutions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <a 
                href="https://drive.google.com/file/d/1iLLcYhFDvYIcWxHdcNiGBYjFTT9GF-tJ/view?usp=drivesdk" 
                className="flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white py-3 px-6 rounded-xl transition-colors group"
              >
                <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                Download Resume
              </a>
              <a 
                href="mailto:hassancodeanwar@gmail.com" 
                className="flex items-center justify-center gap-3 bg-dark/10 hover:bg-dark/20 dark:bg-white/10 dark:hover:bg-white/20 text-dark dark:text-white py-3 px-6 rounded-xl transition-colors group"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}