import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { experiences } from '../data/experiences';

export function Experience() {
  return (
    <section id="experience" className="py-32 bg-gradient-to-b from-light to-light-darker dark:from-dark dark:to-dark-darker relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark dark:bg-grid-white bg-[size:20px_20px] opacity-[var(--grid-opacity)]"></div>
      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark dark:text-white mb-4">Work Experience</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className="relative pl-8 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-primary/20"
            >
              <div className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-primary ring-4 ring-light dark:ring-dark"></div>
              <div className="bg-dark/5 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-dark/10 dark:border-white/10 hover:bg-dark/10 dark:hover:bg-white/10 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-dark dark:text-white mb-1">{exp.position}</h3>
                    <p className="text-primary">{exp.company}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-dark/60 dark:text-gray-400">
                      <Calendar size={16} className="text-primary" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-dark/60 dark:text-gray-400">
                      <MapPin size={16} className="text-primary" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-dark/80 dark:text-gray-300">
                      <span className="text-primary mt-1.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}