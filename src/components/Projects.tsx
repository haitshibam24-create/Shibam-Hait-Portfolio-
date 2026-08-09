import React, { useState } from 'react';
import { ExternalLink, Github, Sparkles, FolderGit2, CheckCircle2, Play, Code2 } from 'lucide-react';
import { Card3DTilt } from './3d/Card3DTilt';
import { PROJECTS_DATA } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectDemoModal } from './ProjectDemoModal';
import { soundEffects } from '../utils/soundEffects';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);

  const categories = ['All', 'AI Apps', 'Full Stack', 'Web & Games'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  const handleOpenDemo = (project: Project) => {
    soundEffects.playClick();
    setActiveDemoProject(project);
  };

  return (
    <section id="projects" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>03 // PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            FEATURED <span className="text-gradient-cyan">PROJECTS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            High-impact software applications combining artificial intelligence, clean design, and high-performance algorithms.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  soundEffects.playClick();
                  setSelectedCategory(cat);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-[0_0_20px_rgba(0,240,255,0.3)] border border-cyan-400/50'
                    : 'glass-panel text-gray-400 hover:text-white hover:bg-white/5 border border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <Card3DTilt key={project.id} glowColor="rgba(0, 240, 255, 0.2)" maxTilt={10}>
              <div className="glass-panel rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-all overflow-hidden flex flex-col h-full group relative">
                {/* Image Container with Hover Shimmer */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/40 to-transparent" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-panel border border-cyan-500/40 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5 shadow-lg">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>{project.category}</span>
                  </div>

                  {/* Featured Tag */}
                  {project.featured && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-[11px] font-mono font-bold text-white border border-purple-400/40 shadow-lg">
                      FEATURED BUILD
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-400 font-semibold">
                      {project.subtitle}
                    </p>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features checklist */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                      {project.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills & Action Buttons */}
                  <div className="space-y-4 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-mono text-cyan-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3 pt-2">
                      {/* Live Demo Button */}
                      <button
                        onClick={() => handleOpenDemo(project)}
                        className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-medium text-xs sm:text-sm flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-white" />
                        <span>Interactive Live Demo</span>
                      </button>

                      {/* GitHub Link */}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => soundEffects.playClick()}
                        className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-white transition-all cursor-pointer"
                        title="View Source on GitHub"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          ))}
        </div>
      </div>

      {/* Interactive Project Modal */}
      <ProjectDemoModal project={activeDemoProject} onClose={() => setActiveDemoProject(null)} />
    </section>
  );
};
