'use client';

import { usePortfolio } from '@/contexts/PortfolioContext';
import type { Project } from '@/lib/portfolio-data';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Code } from 'lucide-react';
import { getSkillIcon } from '@/lib/skill-icons';

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="bg-slate-800 border border-slate-700/50 hover:border-slate-500/70 rounded-xl p-6 shadow-md hover:shadow-2xl transition-all flex flex-col"
    >
      <h3 className="text-xl font-semibold mb-3 text-slate-100">{project.title}</h3>
      <p className="text-slate-300 mb-4 leading-relaxed flex-1">{project.description}</p>
      {project.tech.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((tech, tIndex) => {
            const TechIcon = getSkillIcon(tech);
            return (
              <span
                key={tIndex}
                className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-900/40 text-blue-300 rounded-full text-xs font-medium border border-blue-700/30"
              >
                {TechIcon ? <TechIcon className="w-3.5 h-3.5 flex-shrink-0" /> : <Code className="w-3.5 h-3.5 flex-shrink-0" />}
                {tech}
              </span>
            );
          })}
        </div>
      )}
      <div className="flex gap-3">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors text-sm"
          >
            <Github size={16} />
            <span>Code</span>
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors text-sm"
          >
            <ExternalLink size={16} />
            <span>Demo</span>
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const { portfolio } = usePortfolio();
  const featuredProjects = portfolio.projects;

  return (
    <section id="projects" className="section-brighten py-20 px-4 bg-black/65 text-slate-100 backdrop-blur-md">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-heading"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.github || project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
