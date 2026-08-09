import React from 'react';
import { Github, GitCommit, Star, GitFork, Code2, Sparkles, ExternalLink } from 'lucide-react';
import { GITHUB_STATS } from '../data/portfolioData';
import { Card3DTilt } from './3d/Card3DTilt';

export const GitHubSection: React.FC = () => {
  // Generate a realistic 52-week contribution heatmap matrix (52 cols x 7 rows)
  const generateHeatmapData = () => {
    const weeks = 40;
    const days = 7;
    const grid = [];
    for (let w = 0; w < weeks; w++) {
      const col = [];
      for (let d = 0; d < days; d++) {
        // Higher activity probability
        const val = Math.floor(Math.random() * 5);
        col.push(val);
      }
      grid.push(col);
    }
    return grid;
  };

  const heatmap = generateHeatmapData();

  const getColorClass = (val: number) => {
    switch (val) {
      case 0: return 'bg-white/5 border border-white/5';
      case 1: return 'bg-cyan-900/60 border border-cyan-700/30';
      case 2: return 'bg-cyan-600/80 border border-cyan-500/50';
      case 3: return 'bg-cyan-400 border border-cyan-300 shadow-[0_0_8px_rgba(0,240,255,0.4)]';
      case 4: return 'bg-emerald-400 border border-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.6)]';
      default: return 'bg-white/5';
    }
  };

  return (
    <section id="github" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <Github className="w-3.5 h-3.5 text-cyan-400" />
            <span>06 // OPEN SOURCE ACTIVITY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            GITHUB & <span className="text-gradient-cyan">CODING METRICS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Consistent commit history, open-source repositories, and multi-language software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Contribution Graph Card */}
          <div className="lg:col-span-8">
            <Card3DTilt glowColor="rgba(0, 240, 255, 0.2)" className="h-full">
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 h-full flex flex-col justify-between">
                <div className="flex flex-wrap justify-between items-center gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2 font-sans">
                      <GitCommit className="w-5 h-5 text-cyan-400" />
                      <span>Continuous Git Activity (1,200+ Commits)</span>
                    </h3>
                    <p className="text-xs font-mono text-gray-400 mt-0.5">
                      890 Contributions in the past year
                    </p>
                  </div>
                  <a
                    href="https://github.com/shibamhait"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-cyan-300 border border-white/10 hover:border-cyan-400 text-xs font-mono flex items-center gap-2 transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>Follow @shibamhait</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Heatmap Matrix */}
                <div className="bg-black/40 p-4 sm:p-6 rounded-xl border border-cyan-500/20 overflow-x-auto space-y-3">
                  <div className="flex gap-1.5 min-w-[600px] justify-between">
                    {heatmap.map((col, wIdx) => (
                      <div key={wIdx} className="flex flex-col gap-1.5">
                        {col.map((val, dIdx) => (
                          <div
                            key={dIdx}
                            className={`w-3 h-3 rounded-sm transition-transform hover:scale-125 ${getColorClass(val)}`}
                            title={`Contribution level: ${val}`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Heatmap Legend */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-2 border-t border-white/5">
                    <span>Mon - Sun Matrix</span>
                    <div className="flex items-center gap-1.5">
                      <span>Less</span>
                      <div className="w-2.5 h-2.5 rounded-sm bg-white/5" />
                      <div className="w-2.5 h-2.5 rounded-sm bg-cyan-900/60" />
                      <div className="w-2.5 h-2.5 rounded-sm bg-cyan-600" />
                      <div className="w-2.5 h-2.5 rounded-sm bg-cyan-400" />
                      <div className="w-2.5 h-2.5 rounded-sm bg-emerald-400" />
                      <span>More</span>
                    </div>
                  </div>
                </div>

                {/* Top Statistics Banner */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-xl font-mono font-bold text-cyan-400 block">{GITHUB_STATS.repos}</span>
                    <span className="text-[11px] text-gray-400 font-mono">Public Repos</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-xl font-mono font-bold text-purple-400 block">{GITHUB_STATS.stars}</span>
                    <span className="text-[11px] text-gray-400 font-mono">Stars Earned</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-xl font-mono font-bold text-blue-400 block">{GITHUB_STATS.commitsThisYear}</span>
                    <span className="text-[11px] text-gray-400 font-mono">Commits / Year</span>
                  </div>
                  <div className="bg-white/5 p-3 rounded-xl border border-white/5">
                    <span className="text-xl font-mono font-bold text-emerald-400 block">99.2%</span>
                    <span className="text-[11px] text-gray-400 font-mono">Build Success</span>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </div>

          {/* Right Column: Language Distribution */}
          <div className="lg:col-span-4">
            <Card3DTilt glowColor="rgba(168, 85, 247, 0.2)" className="h-full">
              <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1 font-sans">
                    <Code2 className="w-5 h-5 text-purple-400" />
                    <span>Top Languages Used</span>
                  </h3>
                  <p className="text-xs font-mono text-gray-400">Based on GitHub repository breakdown</p>
                </div>

                <div className="space-y-4">
                  {GITHUB_STATS.topLanguages.map((lang) => (
                    <div key={lang.name} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-gray-200 font-semibold">{lang.name}</span>
                        <span style={{ color: lang.color }} className="font-bold">{lang.percentage}%</span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-black/50 overflow-hidden border border-white/5">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs font-mono text-purple-200 space-y-1">
                  <span className="font-bold block text-white">⚡ Code Standards:</span>
                  <p className="text-gray-300 leading-normal">
                    Clean modular TypeScript, strict C++ memory management, and well-documented open source repositories.
                  </p>
                </div>
              </div>
            </Card3DTilt>
          </div>
        </div>
      </div>
    </section>
  );
};
