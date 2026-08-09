import React from 'react';
import { ArrowRight, Download, Sparkles, Terminal, Code2, Cpu, ExternalLink, Bot } from 'lucide-react';
import { HeroCore3D } from './3d/HeroCore3D';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEffects } from '../utils/soundEffects';

interface HeroProps {
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResumeModal }) => {
  const handleExploreClick = () => {
    soundEffects.playClick();
    const projectsSec = document.getElementById('projects');
    if (projectsSec) {
      projectsSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text & CTA Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Available for Software Engineering & AI Roles</span>
            </div>

            {/* Main Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-sans">
                HI, I'S <br />
                <span className="text-gradient-cyan glow-cyan tracking-wider">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
              <p className="text-lg sm:text-2xl font-mono text-cyan-400 font-semibold tracking-wide flex items-center gap-2">
                <Terminal className="w-5 h-5 text-purple-400 inline shrink-0" />
                <span>{PERSONAL_INFO.title}</span>
              </p>
            </div>

            {/* Intro Paragraph */}
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed font-normal">
              "{PERSONAL_INFO.subtitle}"
            </p>

            {/* Tech Focus Highlights */}
            <div className="flex flex-wrap gap-2 pt-1">
              {['B.Tech CSE', 'Generative AI', 'Full-Stack Software', 'Data Structures & Algorithms', 'Google Cloud AI'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-gray-300 hover:border-cyan-400/50 hover:text-cyan-300 transition-all cursor-default"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* Primary CTA Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={handleExploreClick}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm flex items-center gap-2.5 shadow-[0_0_25px_rgba(0,240,255,0.35)] transition-all transform hover:scale-105 active:scale-95 group cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  soundEffects.playClick();
                  onOpenResumeModal();
                }}
                className="px-6 py-3.5 rounded-xl glass-panel border border-cyan-500/40 hover:border-cyan-400 text-cyan-300 hover:text-white font-semibold text-sm flex items-center gap-2.5 shadow-lg transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                <span>Download Resume</span>
              </button>
            </div>

            {/* Quick Stats Banner */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg">
              <div>
                <p className="text-2xl font-mono font-bold text-cyan-400">20+</p>
                <p className="text-xs text-gray-400">Projects Built</p>
              </div>
              <div>
                <p className="text-2xl font-mono font-bold text-purple-400">8+</p>
                <p className="text-xs text-gray-400">Certifications</p>
              </div>
              <div>
                <p className="text-2xl font-mono font-bold text-blue-400">1200+</p>
                <p className="text-xs text-gray-400">Git Commits</p>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Core Object */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            <div className="w-full max-w-md lg:max-w-none relative">
              <HeroCore3D />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
