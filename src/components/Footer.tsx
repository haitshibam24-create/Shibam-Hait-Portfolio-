import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { soundEffects } from '../utils/soundEffects';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    soundEffects.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-cyan-500/20 bg-[#030308]/90 py-12 overflow-hidden">
      {/* Animated Glowing Line Top Divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_15px_rgba(0,240,255,0.8)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-1">
            <span className="font-mono text-lg font-bold tracking-wider text-white flex items-center gap-1.5">
              <Code2 className="w-5 h-5 text-cyan-400" />
              SHIBAM<span className="text-cyan-400">.AI</span>
            </span>
            <p className="text-xs font-mono text-gray-400">
              Designed & Built by <span className="text-cyan-300 font-semibold">{PERSONAL_INFO.name}</span>
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-cyan-400 text-gray-400 hover:text-white transition-all shadow-md"
              title="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-blue-400 text-gray-400 hover:text-white transition-all shadow-md"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-xl glass-panel border border-white/10 hover:border-purple-400 text-gray-400 hover:text-white transition-all shadow-md"
              title="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/40 hover:bg-cyan-500/20 text-cyan-300 hover:text-white transition-all flex items-center gap-2 text-xs font-mono cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.2)]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs font-mono text-gray-500">
          <p>© {new Date().getFullYear()} Shibam Hait. All Rights Reserved. Built with React, TypeScript & WebGL.</p>
        </div>
      </div>
    </footer>
  );
};
