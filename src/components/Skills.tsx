import React from 'react';
import { Database, Brain, BarChart, Code, Server, Cloud, Notebook as Robot, Smartphone, TestTube, Network, Lock, Palette, BookOpen, Lightbulb } from 'lucide-react';
import { skills } from '../data/skills';

const iconMap = {
  Database,
  Brain,
  BarChart,
  Code,
  Server,
  Cloud,
  Robot,
  Mobile: Smartphone,
  TestTube,
  Network,
  Lock,
  Design: Palette,
  Book: BookOpen,
  Lightbulb
};

export function Skills() {
  return (
    <section className="py-32 bg-gradient-to-b from-light-darker to-light dark:from-dark-darker dark:to-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-dark dark:bg-grid-white bg-[size:20px_20px] opacity-[var(--grid-opacity)]"></div>
      <div className="container mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-dark dark:text-white mb-4">Core Skills</h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = iconMap[skill.icon as keyof typeof iconMap];
            return (
              <div 
                key={index} 
                className="group bg-dark/5 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-dark/10 dark:border-white/10 hover:bg-dark/10 dark:hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                  {Icon && <Icon size={32} />}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-dark dark:text-white">{skill.title}</h3>
                <p className="text-dark/60 dark:text-gray-400">{skill.technologies}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}