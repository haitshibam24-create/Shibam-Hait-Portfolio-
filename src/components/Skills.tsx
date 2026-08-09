import React, { useState } from 'react';
import { Sparkles, Code, Cpu, Coffee, Terminal, FileCode, ShieldCheck, Layout, Atom, Palette, Server, Globe, BrainCircuit, Bot, CloudLightning, GitBranch, Laptop, Figma, Cloud, Filter } from 'lucide-react';
import { Card3DTilt } from './3d/Card3DTilt';
import { SKILLS_DATA } from '../data/portfolioData';
import { Skill } from '../types';
import { soundEffects } from '../utils/soundEffects';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Programming', 'Web Development', 'AI / ML', 'Tools'];

  const filteredSkills = selectedCategory === 'All'
    ? SKILLS_DATA
    : SKILLS_DATA.filter(skill => skill.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code': return Code;
      case 'Cpu': return Cpu;
      case 'Coffee': return Coffee;
      case 'Terminal': return Terminal;
      case 'FileCode': return FileCode;
      case 'ShieldCheck': return ShieldCheck;
      case 'Layout': return Layout;
      case 'Atom': return Atom;
      case 'Palette': return Palette;
      case 'Server': return Server;
      case 'Globe': return Globe;
      case 'BrainCircuit': return BrainCircuit;
      case 'Bot': return Bot;
      case 'CloudLightning': return CloudLightning;
      case 'GitBranch': return GitBranch;
      case 'Laptop': return Laptop;
      case 'Figma': return Figma;
      case 'Cloud': return Cloud;
      default: return Code;
    }
  };

  const handleCategoryChange = (cat: string) => {
    soundEffects.playClick();
    setSelectedCategory(cat);
  };

  return (
    <section id="skills" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>02 // TECHNICAL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            SKILLS & <span className="text-gradient-purple">CAPABILITIES</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Comprehensive tech stack spanning low-level algorithms, web engineering, and autonomous AI systems.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold shadow-[0_0_20px_rgba(0,240,255,0.3)] border border-cyan-400/50'
                    : 'glass-panel text-gray-400 hover:text-white hover:bg-white/5 border border-white/10'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSkills.map((skill) => {
            const IconComp = getIcon(skill.iconName);
            return (
              <Card3DTilt key={skill.name} glowColor={`${skill.color}33`} maxTilt={15}>
                <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-cyan-400/40 transition-all h-full flex flex-col justify-between group relative overflow-hidden">
                  {/* Popular Tag */}
                  {skill.popular && (
                    <span className="absolute top-3 right-3 text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                      ★ CORE
                    </span>
                  )}

                  <div>
                    {/* Header: Icon & Name */}
                    <div className="flex items-center gap-3.5 mb-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300 group-hover:scale-110"
                        style={{
                          backgroundColor: `${skill.color}15`,
                          borderColor: `${skill.color}40`,
                          boxShadow: `0 0 15px ${skill.color}25`
                        }}
                      >
                        <IconComp className="w-5 h-5" style={{ color: skill.color }} />
                      </div>
                      <div>
                        <h3 className="font-bold text-white text-base font-sans group-hover:text-cyan-300 transition-colors">
                          {skill.name}
                        </h3>
                        <span className="text-[11px] text-gray-400 font-mono">
                          {skill.category}
                        </span>
                      </div>
                    </div>

                    {/* Skill Description */}
                    <p className="text-xs text-gray-300 leading-relaxed mb-4">
                      {skill.description}
                    </p>
                  </div>

                  {/* Proficiency Bar */}
                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-gray-400">Proficiency</span>
                      <span className="font-bold" style={{ color: skill.color }}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden border border-white/5">
                      <div
                        className="h-full rounded-full transition-all duration-1000 ease-out"
                        style={{
                          width: `${skill.level}%`,
                          backgroundColor: skill.color,
                          boxShadow: `0 0 8px ${skill.color}`
                        }}
                      />
                    </div>
                  </div>
                </div>
              </Card3DTilt>
            );
          })}
        </div>
      </div>
    </section>
  );
};
