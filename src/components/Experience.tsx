import React, { useState } from 'react';
import { GraduationCap, Bot, CloudCheck, Trophy, Calendar, MapPin, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import { EXPERIENCE_TIMELINE } from '../data/portfolioData';
import { ExperienceItem } from '../types';
import { Card3DTilt } from './3d/Card3DTilt';
import { soundEffects } from '../utils/soundEffects';

export const Experience: React.FC = () => {
  const [activeItem, setActiveItem] = useState<ExperienceItem>(EXPERIENCE_TIMELINE[0]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return GraduationCap;
      case 'Bot': return Bot;
      case 'CloudCheck': return CloudCheck;
      case 'Trophy': return Trophy;
      default: return GraduationCap;
    }
  };

  return (
    <section id="experience" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <Calendar className="w-3.5 h-3.5 text-cyan-400" />
            <span>04 // ROADMAP & MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            LEARNING & <span className="text-gradient-purple">EXPERIENCE</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Academic progression, specialized AI agent training, and competitive software development milestones.
          </p>
        </div>

        {/* Futuristic Timeline Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Horizontal / Vertical Node Nav Selector */}
          <div className="lg:col-span-5 space-y-4">
            <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Select Milestone Node</span>
            </div>

            <div className="space-y-3">
              {EXPERIENCE_TIMELINE.map((item, idx) => {
                const IconComp = getIcon(item.icon);
                const isSelected = activeItem.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      soundEffects.playClick();
                      setActiveItem(item);
                    }}
                    className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer flex items-center justify-between group ${
                      isSelected
                        ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border-cyan-400 text-white shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                        : 'glass-panel border-white/10 text-gray-400 hover:text-white hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center border ${
                          isSelected
                            ? 'bg-cyan-500 text-black border-cyan-300 shadow-[0_0_10px_rgba(0,240,255,0.5)]'
                            : 'bg-white/5 border-white/10 text-cyan-400'
                        }`}
                      >
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-sm font-sans">{item.title}</h4>
                        <span className="text-xs font-mono text-cyan-400 block">{item.period}</span>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? 'text-cyan-400 translate-x-1' : 'text-gray-600'}`} />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Milestone Detailed View */}
          <div className="lg:col-span-7">
            <Card3DTilt glowColor="rgba(168, 85, 247, 0.25)" className="w-full">
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-purple-500/30 relative overflow-hidden space-y-6">
                <div className="flex flex-wrap justify-between items-start gap-4 pb-4 border-b border-white/10">
                  <div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-purple-500/20 text-purple-300 border border-purple-500/40 inline-block mb-2">
                      {activeItem.badge}
                    </span>
                    <h3 className="text-2xl font-bold text-white font-sans">{activeItem.title}</h3>
                    <p className="text-sm font-mono text-cyan-400">{activeItem.organization}</p>
                  </div>
                  <div className="text-right text-xs font-mono text-gray-400">
                    <p className="flex items-center gap-1.5 justify-end text-cyan-300 font-semibold">
                      <Calendar className="w-3.5 h-3.5" /> {activeItem.period}
                    </p>
                    <p className="flex items-center gap-1.5 justify-end text-gray-400 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {activeItem.location}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                  {activeItem.description}
                </p>

                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-mono text-purple-300 uppercase tracking-wider font-semibold">
                    // Key Learnings & Achievements:
                  </h4>
                  <div className="space-y-2">
                    {activeItem.highlights.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300 bg-white/5 p-3 rounded-xl border border-white/5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </div>
        </div>
      </div>
    </section>
  );
};
