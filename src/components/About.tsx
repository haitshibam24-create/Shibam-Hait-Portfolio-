import React from 'react';
import { GraduationCap, BrainCircuit, Code, Cpu, Palette, Cloud, Sparkles, CheckCircle2, UserCheck, Terminal } from 'lucide-react';
import { Card3DTilt } from './3d/Card3DTilt';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const highlights = [
    { title: 'B.Tech CSE', icon: GraduationCap, color: 'text-cyan-400', desc: 'Core Algorithms, OOP, OS & DBMS' },
    { title: 'AI/ML & GenAI', icon: BrainCircuit, color: 'text-purple-400', desc: 'LLMs, RAG, PyTorch & Prompt Pipelines' },
    { title: 'Software Engineering', icon: Code, color: 'text-blue-400', desc: 'Full-Stack Architecture & Clean Code' },
    { title: 'Data Structures & Algorithms', icon: Cpu, color: 'text-emerald-400', desc: 'Problem Solving & Optimization' },
    { title: 'UI/UX Design', icon: Palette, color: 'text-pink-400', desc: 'Figma Prototyping & Glass Design' },
    { title: 'Cloud & DevOps', icon: Cloud, color: 'text-amber-400', desc: 'Google Cloud Run, Docker & CI/CD' },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>01 // ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            ENGINEERING THE <span className="text-gradient-cyan">FUTURE</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Passionate Computer Science student bridging cutting-edge AI research with high-performance web software.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Holographic 3D Avatar & Quick Profile Card */}
          <div className="lg:col-span-5">
            <Card3DTilt glowColor="rgba(0, 240, 255, 0.3)" className="w-full">
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 relative overflow-hidden group">
                {/* Background Shimmer & Holographic Lines */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 pointer-events-none" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl" />

                {/* Cyber HUD Corner Elements */}
                <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-cyan-400" />
                <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-cyan-400" />
                <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-cyan-400" />
                <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-cyan-400" />

                {/* Avatar Hologram Circle */}
                <div className="relative mx-auto w-36 h-36 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-tr from-cyan-500 via-blue-500 to-purple-600 shadow-[0_0_30px_rgba(0,240,255,0.4)] mb-6">
                  <div className="w-full h-full rounded-full bg-[#070b19] flex items-center justify-center overflow-hidden relative">
                    <img
                      src={PERSONAL_INFO.avatar || '/shibam_hait.svg'}
                      alt="Shibam Hait Profile Picture"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay" />
                    {/* Scanline overlay */}
                    <div className="absolute inset-0 scanline opacity-40 pointer-events-none" />
                  </div>
                  {/* Floating Hologram Tech Ring */}
                  <div className="absolute -inset-2 rounded-full border border-cyan-400/30 animate-spin-slow pointer-events-none" />
                </div>

                {/* Name & Title */}
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-white tracking-wide font-sans">{PERSONAL_INFO.name}</h3>
                  <p className="text-xs font-mono text-cyan-400 bg-cyan-500/10 py-1 px-3 rounded-full inline-block border border-cyan-500/30">
                    B.Tech CSE Undergraduate
                  </p>
                </div>

                {/* Quick Info Grid */}
                <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-gray-400 block">Degree:</span>
                    <span className="text-gray-200 font-semibold">B.Tech CSE</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Location:</span>
                    <span className="text-gray-200 font-semibold">West Bengal, India</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Specialization:</span>
                    <span className="text-cyan-300 font-semibold">AI & Software Eng</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Status:</span>
                    <span className="text-emerald-400 font-semibold">Open to Work</span>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </div>

          {/* Right Column: Narrative & Focus Areas */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Terminal className="w-6 h-6 text-cyan-400" />
                <span>Career Overview & Bio</span>
              </h3>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                {PERSONAL_INFO.bio}
              </p>
              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                My journey combines mathematical rigor with intuitive software design. Whether it's training custom neural models, crafting full-stack web architectures with React & TypeScript, or optimizing algorithmic space-time complexity, I approach every project with technical exactness and aesthetic craftsmanship.
              </p>
            </div>

            {/* Core Domain Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <Card3DTilt key={idx} glowColor="rgba(0, 240, 255, 0.2)">
                    <div className="glass-panel p-4 rounded-xl border border-white/10 hover:border-cyan-400/50 transition-all h-full flex flex-col justify-between">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${item.color}`}>
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <h4 className="font-semibold text-sm text-white">{item.title}</h4>
                      </div>
                      <p className="text-xs text-gray-400 leading-normal">{item.desc}</p>
                    </div>
                  </Card3DTilt>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
