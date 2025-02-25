import React from 'react';
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToContent = () => {
    const experienceSection = document.getElementById('experience');
    experienceSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="min-h-screen bg-gradient-to-br from-light via-light-darker to-light dark:from-dark dark:via-dark-darker dark:to-dark relative">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-primary/5 backdrop-blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-primary/10"></div>
      </div>
      
      <div className="relative min-h-screen container mx-auto px-6 py-20 flex items-center justify-center">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
          <div className="md:w-1/2 text-center md:text-left space-y-8">
            <div className="inline-block px-6 py-2 bg-primary/10 rounded-full text-primary-light mb-4">
              Data Scientist & ML Engineer
            </div>
            <h1 className="text-4xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-dark via-primary to-primary-light dark:from-white dark:via-primary-light dark:to-primary bg-clip-text text-transparent">
              Hassan Anwar
            </h1>
            <p className="text-lg text-dark/80 dark:text-gray-300 max-w-lg">
              Transforming complex data into actionable insights and building intelligent solutions that drive business success.
            </p>
            <div className="flex justify-center md:justify-start space-x-6">
              <a 
                href="https://github.com/hassancodeanwar" 
                className="p-3 bg-primary/10 rounded-full text-primary hover:bg-primary/20 transition-colors"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://linkedin.com/in/hassancodeanwar" 
                className="p-3 bg-primary/10 rounded-full text-primary hover:bg-primary/20 transition-colors"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="mailto:hassancodeanwar@gmail.com" 
                className="p-3 bg-primary/10 rounded-full text-primary hover:bg-primary/20 transition-colors"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-primary via-primary-light to-primary-dark rounded-full blur-3xl opacity-20"></div>
              <img 
                src="https://github.com/hassananwar01/portfolio/blob/main/src/img/03.jpg?raw=true"
                alt="Hassan Anwar"
                className="relative w-72 h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-primary/30 shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}