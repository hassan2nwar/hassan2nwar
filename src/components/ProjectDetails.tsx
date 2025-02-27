import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink, Calendar, Tag, CheckCircle } from 'lucide-react';
import { projects } from '../data/projects';

export function ProjectDetails() {
  const { id } = useParams();
  const project = projects[Number(id)];

  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-light via-light-darker to-light dark:from-dark dark:via-dark-darker dark:to-dark flex items-center justify-center relative">
        <div className="absolute inset-0 bg-grid-dark dark:bg-grid-white bg-[size:20px_20px] opacity-[var(--grid-opacity)]"></div>
        <div className="text-center relative">
          <h2 className="text-3xl font-bold mb-6 text-dark dark:text-white">Project not found</h2>
          <Link 
              to="/"
              onClick={() => {
                setTimeout(() => {
                  const projectsSection = document.getElementById("projects-section");
                  if (projectsSection) {
                    projectsSection.scrollIntoView({ behavior: "smooth" });
                  }
                }, 100);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all hover:scale-105"
            >
              <ArrowLeft size={20} />
              Return to homepage
            </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-light via-light-darker to-light dark:from-dark dark:via-dark-darker dark:to-dark relative">
      <div className="absolute inset-0 bg-grid-dark dark:bg-grid-white bg-[size:20px_20px] opacity-[var(--grid-opacity)]"></div>
      <div className="container mx-auto px-6 py-12 relative">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-dark/5 dark:bg-white/5 text-primary hover:bg-dark/10 dark:hover:bg-white/10 rounded-xl transition-all hover:scale-105 mb-8"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </Link>

        <div className="bg-dark/5 dark:bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-dark/10 dark:border-white/10">
          <div className="relative h-[60vh]">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-darker dark:from-dark-darker via-light-darker/80 dark:via-dark-darker/80 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-dark dark:text-white">{project.title}</h1>
              <div className="flex flex-wrap gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-dark/10 hover:bg-dark/20 dark:bg-white/10 dark:hover:bg-white/20 text-dark dark:text-white rounded-xl transition-all hover:scale-105 backdrop-blur-sm"
                  >
                    <Github size={20} />
                    View Code
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-xl transition-all hover:scale-105"
                  >
                    <ExternalLink size={20} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
          
          <div className="p-8 space-y-12">
            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-dark dark:text-white">
                <Tag size={24} className="text-primary" />
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-xl"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-dark dark:text-white">
                <Calendar size={24} className="text-primary" />
                Overview
              </h2>
              <p className="text-dark/80 dark:text-gray-300 leading-relaxed text-lg">
                {project.longDescription}
              </p>
            </div>

            {project.achievements && (
              <div>
                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3 text-dark dark:text-white">
                  <CheckCircle size={24} className="text-primary" />
                  Key Achievements
                </h2>
                <ul className="space-y-4">
                  {project.achievements.map((achievement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-dark/80 dark:text-gray-300">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
