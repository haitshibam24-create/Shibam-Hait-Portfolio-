import React, { useState, useEffect, useRef } from 'react';
import { FolderGit2, Award, Layers, GitPullRequest, Flame, Clock, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS_METRICS } from '../data/portfolioData';
import { Card3DTilt } from './3d/Card3DTilt';

export const Achievements: React.FC = () => {
  const [counts, setCounts] = useState<{ [key: string]: number }>({});
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FolderGit2': return FolderGit2;
      case 'Award': return Award;
      case 'Layers': return Layers;
      case 'GitPullRequest': return GitPullRequest;
      case 'Flame': return Flame;
      case 'Clock': return Clock;
      default: return Sparkles;
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          ACHIEVEMENTS_METRICS.forEach((m) => {
            const duration = 1500;
            const steps = 40;
            const increment = m.value / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= m.value) {
                current = m.value;
                clearInterval(timer);
              }
              setCounts((prev) => ({ ...prev, [m.id]: Math.floor(current) }));
            }, duration / steps);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section id="achievements" ref={sectionRef} className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>07 // METRICS & HIGHLIGHTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            ENGINEERING <span className="text-gradient-gold">IMPACT</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Quantifiable achievements representing continuous dedication, build speed, and technical mastery.
          </p>
        </div>

        {/* HUD Metric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS_METRICS.map((metric) => {
            const IconComp = getIcon(metric.icon);
            const currentVal = counts[metric.id] ?? 0;

            return (
              <Card3DTilt key={metric.id} glowColor={`${metric.color}33`} maxTilt={15}>
                <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-all flex flex-col justify-between h-full group relative overflow-hidden">
                  {/* Cyber Corner HUD Lines */}
                  <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/20" />
                  <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/20" />
                  <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/20" />
                  <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/20" />

                  <div className="flex items-center justify-between mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${metric.color}15`,
                        borderColor: `${metric.color}40`,
                        boxShadow: `0 0 15px ${metric.color}25`
                      }}
                    >
                      <IconComp className="w-6 h-6" style={{ color: metric.color }} />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      HUD // METRIC
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline gap-1 font-mono font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
                      <span style={{ color: metric.color }}>{currentVal}</span>
                      <span className="text-gray-400 text-2xl">{metric.suffix}</span>
                    </div>
                    <h3 className="font-bold text-gray-200 text-lg font-sans pt-1">
                      {metric.label}
                    </h3>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed pt-3 border-t border-white/10 mt-4">
                    {metric.description}
                  </p>
                </div>
              </Card3DTilt>
            );
          })}
        </div>
      </div>
    </section>
  );
};
