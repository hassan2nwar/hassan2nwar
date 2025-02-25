import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 bg-light-darker dark:bg-dark-darker relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark dark:bg-grid-white bg-[size:20px_20px] opacity-[var(--grid-opacity)]"></div>
      <div className="container mx-auto px-6 relative">
        <div className="text-center space-y-6">
          <p className="text-dark/60 dark:text-gray-400">Hassan Anwar • Data Scientist</p>
          <div className="flex justify-center space-x-6">
            <a 
              href="https://github.com/hassancodeanwar" 
              className="p-3 bg-dark/5 dark:bg-white/5 rounded-full text-primary hover:bg-dark/10 dark:hover:bg-white/10 transition-all hover:scale-110"
            >
              <Github size={20} />
            </a>
            <a 
              href="https://linkedin.com/in/hassancodeanwar" 
              className="p-3 bg-dark/5 dark:bg-white/5 rounded-full text-primary hover:bg-dark/10 dark:hover:bg-white/10 transition-all hover:scale-110"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href="mailto:hassancodeanwar@gmail.com" 
              className="p-3 bg-dark/5 dark:bg-white/5 rounded-full text-primary hover:bg-dark/10 dark:hover:bg-white/10 transition-all hover:scale-110"
            >
              <Mail size={20} />
            </a>
          </div>
          <p className="text-dark/40 dark:text-gray-500 text-sm">© {new Date().getFullYear()} • All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}