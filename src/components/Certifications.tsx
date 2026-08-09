import React, { useState } from 'react';
import { Award, Cloud, Sparkles, Palette, Bot, Cpu, ExternalLink, CheckCircle, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { Certification } from '../types';
import { Card3DTilt } from './3d/Card3DTilt';
import { soundEffects } from '../utils/soundEffects';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cloud': return Cloud;
      case 'Sparkles': return Sparkles;
      case 'Palette': return Palette;
      case 'Bot': return Bot;
      case 'Cpu': return Cpu;
      default: return Award;
    }
  };

  const handleOpenCert = (cert: Certification) => {
    soundEffects.playClick();
    setSelectedCert(cert);
  };

  return (
    <section id="certifications" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <Award className="w-3.5 h-3.5 text-cyan-400" />
            <span>05 // VERIFIED CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            CERTIFICATIONS & <span className="text-gradient-gold">ACCREDITATIONS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Industry-recognized credentials in Generative AI, Cloud Systems, UI/UX Engineering, and Algorithmic Foundations.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map((cert) => {
            const IconComp = getBadgeIcon(cert.badgeIcon);
            return (
              <Card3DTilt key={cert.id} glowColor="rgba(0, 240, 255, 0.25)" maxTilt={12}>
                <div className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-cyan-400/50 transition-all flex flex-col justify-between h-full group relative overflow-hidden">
                  {/* Holographic Border Shimmer */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.gradient}`} />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono text-cyan-300 bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                        {cert.date}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-white group-hover:text-cyan-300 transition-colors font-sans">
                        {cert.title}
                      </h3>
                      <p className="text-xs font-mono text-cyan-400 mt-1 font-semibold">
                        {cert.issuer}
                      </p>
                    </div>

                    {/* Covered Skills Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {cert.skillsCovered.map((skill, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/5 text-gray-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* View Certificate Button */}
                  <div className="pt-6 border-t border-white/10 mt-4">
                    <button
                      onClick={() => handleOpenCert(cert)}
                      className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-cyan-300 hover:text-white border border-white/10 hover:border-cyan-400 text-xs font-mono font-medium flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                      <span>View Verified Credential</span>
                    </button>
                  </div>
                </div>
              </Card3DTilt>
            );
          })}
        </div>
      </div>

      {/* Certificate Modal Preview */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl glass-panel rounded-2xl border border-cyan-500/40 p-6 sm:p-8 text-white space-y-6 shadow-[0_0_50px_rgba(0,240,255,0.3)]">
            <button
              onClick={() => {
                soundEffects.playClick();
                setSelectedCert(null);
              }}
              className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-3 pt-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.4)]">
                <Award className="w-8 h-8" />
              </div>
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">
                Official Credential Verification
              </span>
              <h3 className="text-2xl font-bold text-white font-sans">{selectedCert.title}</h3>
              <p className="text-sm text-gray-300 font-mono">Issued by {selectedCert.issuer} • {selectedCert.date}</p>
            </div>

            <div className="bg-black/50 p-4 rounded-xl border border-white/10 text-xs font-mono space-y-2 text-gray-300">
              <div className="flex justify-between">
                <span className="text-gray-400">Credential ID:</span>
                <span className="text-cyan-300 font-bold">{selectedCert.credentialId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Recipient Name:</span>
                <span className="text-white font-bold">SHIBAM HAIT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Status:</span>
                <span className="text-emerald-400 font-bold">VERIFIED & ACTIVE</span>
              </div>
            </div>

            <div className="flex gap-3">
              <a
                href={selectedCert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-xs font-mono flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Verify Online</span>
              </a>
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-3 rounded-xl glass-panel border border-white/10 text-gray-300 hover:text-white text-xs font-mono cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
