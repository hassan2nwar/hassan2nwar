import React from 'react';
import { Send, ArrowRight } from 'lucide-react';

export function CallToAction() {
  return (
    <section className="py-32 bg-gradient-to-b from-light-darker to-light dark:from-dark-darker dark:to-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark dark:bg-grid-white bg-[size:20px_20px] opacity-[var(--grid-opacity)]"></div>
      <div className="container mx-auto px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block p-3 bg-primary/10 rounded-full mb-8">
            <Send size={32} className="text-primary" />
          </div>
          <h2 className="text-4xl font-bold mb-6 text-dark dark:text-white">
            Let's Work Together
          </h2>
          <p className="text-xl text-dark/60 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            Ready to transform your data into actionable insights? I'm always interested in new challenges and opportunities to create impact through data science.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="mailto:hassancodeanwar@gmail.com"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all hover:scale-105 group"
            >
              Get in Touch
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="https://linkedin.com/in/hassancodeanwar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-dark/5 hover:bg-dark/10 dark:bg-white/5 dark:hover:bg-white/10 text-dark dark:text-white border border-dark/10 dark:border-white/10 rounded-xl transition-all hover:scale-105"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}