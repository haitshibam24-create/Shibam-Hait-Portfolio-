import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, MapPin, Sparkles, CheckCircle2, MessageSquare, Bot } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Card3DTilt } from './3d/Card3DTilt';
import { soundEffects } from '../utils/soundEffects';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEffects.playClick();
    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');
      soundEffects.playSuccess();

      // Confetti celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#00f0ff', '#3b82f6', '#a855f7', '#ffffff']
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border border-cyan-500/30 text-xs font-mono text-cyan-300">
            <MessageSquare className="w-3.5 h-3.5 text-cyan-400" />
            <span>08 // GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            LET'S BUILD SOMETHING <span className="text-gradient-cyan">EXTRAORDINARY</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
            Open for software engineering roles, AI research collaborations, and ambitious technical projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Links & 3D Holographic Orb Interface */}
          <div className="lg:col-span-5 space-y-6">
            <Card3DTilt glowColor="rgba(0, 240, 255, 0.25)" className="w-full">
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 relative overflow-hidden space-y-6">
                {/* Glowing AI Contact Orb Visualizer */}
                <div className="relative w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[2px] shadow-[0_0_30px_rgba(0,240,255,0.4)] flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-[#050814] flex flex-col items-center justify-center relative overflow-hidden">
                    <Bot className="w-10 h-10 text-cyan-400 animate-pulse" />
                    <span className="text-[9px] font-mono text-cyan-300 tracking-widest mt-1">ONLINE AI LINK</span>
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  <h3 className="text-xl font-bold text-white text-center font-sans">
                    Contact & Channels
                  </h3>

                  {/* Info Cards */}
                  <div className="space-y-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="p-4 rounded-xl glass-panel border border-white/10 hover:border-cyan-400/50 flex items-center gap-3.5 transition-all text-gray-300 hover:text-white group"
                    >
                      <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 group-hover:scale-110 transition-transform">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-gray-400 block">Direct Email</span>
                        <span className="font-mono text-xs sm:text-sm text-cyan-300 font-semibold">{PERSONAL_INFO.email}</span>
                      </div>
                    </a>

                    <a
                      href={PERSONAL_INFO.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4 rounded-xl glass-panel border border-white/10 hover:border-blue-400/50 flex items-center gap-3.5 transition-all text-gray-300 hover:text-white group"
                    >
                      <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/30 group-hover:scale-110 transition-transform">
                        <Linkedin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-gray-400 block">Professional Network</span>
                        <span className="font-mono text-xs sm:text-sm text-blue-300 font-semibold">linkedin.com/in/shibamhait</span>
                      </div>
                    </a>

                    <a
                      href={PERSONAL_INFO.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4 rounded-xl glass-panel border border-white/10 hover:border-purple-400/50 flex items-center gap-3.5 transition-all text-gray-300 hover:text-white group"
                    >
                      <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/30 group-hover:scale-110 transition-transform">
                        <Github className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-mono text-gray-400 block">Code Repository</span>
                        <span className="font-mono text-xs sm:text-sm text-purple-300 font-semibold">github.com/shibamhait</span>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <Card3DTilt glowColor="rgba(168, 85, 247, 0.2)" className="w-full">
              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-white font-sans flex items-center gap-2">
                    <Send className="w-6 h-6 text-cyan-400" />
                    <span>Send Message</span>
                  </h3>
                  <p className="text-xs font-mono text-gray-400 mt-1">
                    Fill out the form below for instant dispatch
                  </p>
                </div>

                {status === 'success' ? (
                  <div className="p-8 text-center space-y-4 bg-cyan-500/10 border border-cyan-500/40 rounded-xl animate-in zoom-in-95 duration-300">
                    <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-400 flex items-center justify-center shadow-[0_0_20px_rgba(52,211,153,0.4)]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h4 className="text-2xl font-bold text-white">Message Transmitted!</h4>
                    <p className="text-sm text-cyan-200 font-mono">
                      Thank you for reaching out. Shibam will inspect your transmission and respond promptly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 rounded-xl bg-cyan-500 text-black font-semibold text-xs font-mono hover:bg-cyan-400 transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-gray-300 block">Your Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Mercer"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-mono"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-gray-300 block">Your Email</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. alex@company.com"
                          className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-mono"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300 block">Subject</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="Software Engineering Opportunity / AI Project Inquiry"
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-300 block">Message</label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Share project details or role requirements..."
                        className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(0,240,255,0.3)] transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{status === 'submitting' ? 'Transmitting Message...' : 'Send Message'}</span>
                    </button>
                  </form>
                )}
              </div>
            </Card3DTilt>
          </div>
        </div>
      </div>
    </section>
  );
};
