import React from 'react';
import { X, Download, ExternalLink, Mail, Phone, MapPin, Globe, CheckCircle2, Award, GraduationCap, Briefcase, Code } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import { soundEffects } from '../utils/soundEffects';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    soundEffects.playSuccess();
    // Generate text/markdown downloadable resume blob for immediate recruiter download
    const resumeText = `
===================================================================
                       SHIBAM HAIT
  B.Tech Computer Science & Engineering | AI & Software Engineer
===================================================================
Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}
Location: ${PERSONAL_INFO.location}

SUMMARY:
${PERSONAL_INFO.bio}

EDUCATION:
- B.Tech Computer Science & Engineering (2025 - 2029)
  Key Coursework: Data Structures & Algorithms, Object-Oriented Programming,
  Operating Systems, Database Management Systems, Computer Networks, AI & ML.

TECHNICAL SKILLS:
- Languages: C, C++, Java, Python, JavaScript, TypeScript, HTML5, CSS3
- Web & Backend: React.js, Tailwind CSS, Express.js, Node.js, REST APIs
- AI & Data: Generative AI, LLMs, AI Agents, Gemini API, PyTorch, RAG Architecture
- Developer Tools: Git, GitHub, VS Code, Figma, Google Cloud Platform

FEATURED PROJECTS:
1. Hire Me AI - AI-Powered Technical Interview & Resume Simulator
2. VISNU AI - Conversational Multimodal Voice & Command Assistant
3. Cyber Beats - Spotify-Style Streaming App with Audio Visualizer
4. Cyber Arcade 3D - HTML5 Canvas & WebGL Interactive Gaming Engine

VERIFIED CERTIFICATIONS:
${CERTIFICATIONS_DATA.map(c => `- ${c.title} (${c.issuer}, ${c.date})`).join('\n')}
===================================================================
    `;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shibam_Hait_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl glass-panel rounded-2xl border border-cyan-500/40 p-6 sm:p-10 max-h-[90vh] overflow-y-auto text-white space-y-6 shadow-[0_0_60px_rgba(0,240,255,0.3)]">
        {/* Close Button */}
        <button
          onClick={() => {
            soundEffects.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Top Actions Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block">Recruiter Document</span>
            <h2 className="text-2xl font-extrabold text-white">Shibam Hait - Resume Preview</h2>
          </div>

          <button
            onClick={handleDownloadPdf}
            className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs font-mono flex items-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Official Resume</span>
          </button>
        </div>

        {/* Resume Body Document */}
        <div className="bg-[#050814] p-6 sm:p-8 rounded-xl border border-white/10 space-y-6 font-sans">
          {/* Candidate Header */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 border-b border-white/10 pb-6 text-center sm:text-left">
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-cyan-400 shrink-0 shadow-[0_0_15px_rgba(0,240,255,0.3)]">
              <img
                src={PERSONAL_INFO.avatar || '/shibam_hait.svg'}
                alt={PERSONAL_INFO.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-1">
              <h1 className="text-3xl font-bold tracking-tight text-white">{PERSONAL_INFO.name}</h1>
              <p className="text-sm font-mono text-cyan-400 font-semibold">{PERSONAL_INFO.title}</p>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-4 text-xs font-mono text-gray-400 pt-1">
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-cyan-400" /> {PERSONAL_INFO.email}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-cyan-400" /> {PERSONAL_INFO.location}</span>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-wider font-bold flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> Education
            </h3>
            <div className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-1">
              <div className="flex justify-between items-center text-sm font-bold text-white">
                <span>B.Tech in Computer Science & Engineering</span>
                <span className="text-xs font-mono text-cyan-300">2025 - 2029</span>
              </div>
              <p className="text-xs text-gray-400 font-mono">Undergraduate Program • West Bengal, India</p>
              <p className="text-xs text-gray-300 pt-1">
                Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Computer Networks, DBMS, Software Engineering, AI/ML.
              </p>
            </div>
          </div>

          {/* Core Technical Skills */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-wider font-bold flex items-center gap-2">
              <Code className="w-4 h-4" /> Technical Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <span className="text-gray-400 block font-bold mb-1">Programming Languages:</span>
                <span className="text-cyan-200">C, C++, Java, Python, JavaScript, TypeScript</span>
              </div>
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <span className="text-gray-400 block font-bold mb-1">Web Development:</span>
                <span className="text-cyan-200">React.js, Tailwind CSS, Express.js, Node.js, REST APIs</span>
              </div>
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <span className="text-gray-400 block font-bold mb-1">AI / ML & Agents:</span>
                <span className="text-cyan-200">Generative AI, Gemini API, PyTorch, Autonomous Agents, RAG</span>
              </div>
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <span className="text-gray-400 block font-bold mb-1">Tools & Cloud:</span>
                <span className="text-cyan-200">Git, GitHub, VS Code, Figma, Google Cloud Platform</span>
              </div>
            </div>
          </div>

          {/* Key Projects */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-wider font-bold flex items-center gap-2">
              <Briefcase className="w-4 h-4" /> Key Projects
            </h3>
            <div className="space-y-3 text-xs">
              {PROJECTS_DATA.slice(0, 3).map((p) => (
                <div key={p.id} className="bg-white/5 p-4 rounded-xl border border-white/5 space-y-1">
                  <div className="flex justify-between items-center text-sm font-bold text-white">
                    <span>{p.title}</span>
                    <span className="font-mono text-[10px] text-cyan-400">{p.tags.slice(0, 3).join(', ')}</span>
                  </div>
                  <p className="text-gray-300 leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-3">
            <h3 className="text-sm font-mono text-cyan-400 uppercase tracking-wider font-bold flex items-center gap-2">
              <Award className="w-4 h-4" /> Verified Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              {CERTIFICATIONS_DATA.map((c) => (
                <div key={c.id} className="bg-white/5 p-2.5 rounded-lg border border-white/5 flex items-center justify-between text-gray-200">
                  <span className="font-semibold">{c.title}</span>
                  <span className="text-cyan-400 text-[10px]">{c.issuer}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl glass-panel border border-white/10 text-gray-300 hover:text-white text-xs font-mono cursor-pointer"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
