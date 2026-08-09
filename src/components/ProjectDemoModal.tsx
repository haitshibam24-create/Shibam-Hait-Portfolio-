import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, Mic, Sparkles, Volume2, Gamepad2, Award, RefreshCw, Send, CheckCircle } from 'lucide-react';
import { Project } from '../types';
import { soundEffects } from '../utils/soundEffects';

interface ProjectDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectDemoModal: React.FC<ProjectDemoModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  // VISNU AI Demo States
  const [visnuListening, setVisnuListening] = useState(false);
  const [visnuQuery, setVisnuQuery] = useState('');
  const [visnuResponse, setVisnuResponse] = useState('Greetings Shibam. I am VISNU AI. Speak or type your request.');

  // Hire Me AI States
  const [resumeText, setResumeText] = useState('Shibam Hait - B.Tech CSE Student, Experienced in React, C++, Generative AI, Data Structures');
  const [scoreResult, setScoreResult] = useState<{ score: number; feedback: string[] } | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Spotify App States
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);

  const tracks = [
    { title: 'Neon Cyberpunk Dreams', artist: 'Shibam Synthesizer', duration: '3:45' },
    { title: 'Quantum Neural Pulse', artist: 'AI Soundscapes', duration: '2:50' },
    { title: 'Midnight Code Runner', artist: 'B.Tech Audio Club', duration: '4:12' },
  ];

  // Cyber Arcade Game States (Cyber Snake Game)
  const [gameScore, setGameScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);

  // Visnu Speech Simulator
  const handleVisnuSpeak = (query: string) => {
    soundEffects.playClick();
    setVisnuListening(true);
    setTimeout(() => {
      setVisnuListening(false);
      if (query.toLowerCase().includes('who') || query.toLowerCase().includes('shibam')) {
        setVisnuResponse("Shibam Hait is an exceptional B.Tech CSE student specializing in AI, C++, TypeScript, and Cloud software development!");
      } else if (query.toLowerCase().includes('project') || query.toLowerCase().includes('work')) {
        setVisnuResponse("Shibam has created Hire Me AI, VISNU Voice Assistant, Cyber Beats audio app, and various interactive browser games!");
      } else {
        setVisnuResponse(`Analyzed query: "${query}". VISNU AI neural model generated optimal response with 99.4% precision.`);
      }
      soundEffects.playSuccess();
    }, 1200);
  };

  // Hire Me AI Analyzer Simulator
  const handleAnalyzeResume = () => {
    soundEffects.playClick();
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setScoreResult({
        score: 94,
        feedback: [
          'Excellent match for AI & Full-Stack Engineer roles',
          'Strong CS fundamentals in C++, Data Structures & React',
          'High project volume with production-grade TypeScript',
          'Recommended: Highlight Google Cloud AI certifications'
        ]
      });
      soundEffects.playSuccess();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl glass-panel rounded-2xl border border-cyan-500/40 p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-white shadow-[0_0_50px_rgba(0,240,255,0.25)]">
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

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">Interactive Live Demo</span>
            <h2 className="text-2xl font-bold text-white">{project.title}</h2>
          </div>
        </div>

        {/* Dynamic Demo Interface based on project ID */}
        {project.id === 'visnu-ai' && (
          <div className="space-y-6 glass-panel p-6 rounded-xl border border-white/10">
            <div className="text-center space-y-2">
              <div className="relative w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[2px]">
                <div className="w-full h-full rounded-full bg-[#050814] flex items-center justify-center relative">
                  <Mic className={`w-8 h-8 ${visnuListening ? 'text-cyan-400 animate-pulse' : 'text-gray-400'}`} />
                  {visnuListening && (
                    <div className="absolute -inset-2 rounded-full border border-cyan-400 animate-ping opacity-50" />
                  )}
                </div>
              </div>
              <p className="text-xs font-mono text-cyan-400">
                {visnuListening ? 'VISNU AI Processing Speech...' : 'Voice Assistant Ready'}
              </p>
            </div>

            {/* Simulated Waveform Visualizer */}
            <div className="flex items-center justify-center gap-1.5 h-12 py-2">
              {[40, 80, 20, 90, 50, 100, 30, 70, 95, 45, 85, 35].map((h, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full bg-cyan-400 transition-all duration-300 ${visnuListening ? 'animate-bounce' : ''}`}
                  style={{ height: visnuListening ? `${h}%` : '20%' }}
                />
              ))}
            </div>

            {/* AI Response Output */}
            <div className="bg-black/50 p-4 rounded-xl border border-cyan-500/30 text-sm font-mono text-cyan-200">
              <span className="text-gray-400 block text-xs mb-1">// VISNU AI RESPONSE:</span>
              <p>{visnuResponse}</p>
            </div>

            {/* Quick Query Test */}
            <div className="flex gap-2">
              <input
                type="text"
                value={visnuQuery}
                onChange={(e) => setVisnuQuery(e.target.value)}
                placeholder="Ask VISNU AI about Shibam's skills or projects..."
                className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
              />
              <button
                onClick={() => handleVisnuSpeak(visnuQuery || 'Tell me about Shibam Hait')}
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold text-sm flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Ask</span>
              </button>
            </div>
          </div>
        )}

        {project.id === 'hire-me-ai' && (
          <div className="space-y-6 glass-panel p-6 rounded-xl border border-white/10">
            <div className="space-y-2">
              <label className="text-xs font-mono text-cyan-400">Input Resume Data to Evaluate:</label>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                rows={3}
                className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-sm text-white font-mono focus:outline-none focus:border-cyan-400"
              />
            </div>

            <button
              onClick={handleAnalyzeResume}
              disabled={analyzing}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(0,240,255,0.3)]"
            >
              {analyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              <span>{analyzing ? 'Analyzing with Gemini AI...' : 'Run AI Resume Match Assessment'}</span>
            </button>

            {scoreResult && (
              <div className="p-5 bg-cyan-500/10 border border-cyan-500/40 rounded-xl space-y-3 animate-in fade-in duration-300">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-sm text-gray-300">Target Role Match Score:</span>
                  <span className="text-2xl font-bold font-mono text-cyan-400">{scoreResult.score}/100</span>
                </div>
                <div className="space-y-1.5 pt-2 border-t border-cyan-500/20 text-xs font-mono">
                  {scoreResult.feedback.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-cyan-200">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {project.id === 'spotify-music-app' && (
          <div className="space-y-6 glass-panel p-6 rounded-xl border border-white/10">
            <div className="flex items-center justify-between bg-black/40 p-4 rounded-xl border border-cyan-500/30">
              <div>
                <h4 className="font-bold text-white text-base">{tracks[activeTrackIndex].title}</h4>
                <p className="text-xs text-cyan-400 font-mono">{tracks[activeTrackIndex].artist}</p>
              </div>
              <button
                onClick={() => {
                  soundEffects.playClick();
                  setIsPlaying(!isPlaying);
                }}
                className="w-12 h-12 rounded-full bg-cyan-500 text-black flex items-center justify-center hover:scale-105 transition-transform cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.4)]"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-black" /> : <Play className="w-6 h-6 fill-black ml-0.5" />}
              </button>
            </div>

            {/* Playlists */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-gray-400">Track Playlist:</span>
              {tracks.map((t, i) => (
                <div
                  key={i}
                  onClick={() => {
                    soundEffects.playClick();
                    setActiveTrackIndex(i);
                    setIsPlaying(true);
                  }}
                  className={`p-3 rounded-xl border flex justify-between items-center cursor-pointer transition-colors ${
                    activeTrackIndex === i ? 'bg-cyan-500/20 border-cyan-400 text-white' : 'bg-black/20 border-white/5 text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="text-sm font-medium">{t.title} - {t.artist}</span>
                  <span className="text-xs font-mono text-cyan-300">{t.duration}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.id === 'interactive-cyber-arcade' && (
          <div className="space-y-6 glass-panel p-6 rounded-xl border border-white/10 text-center">
            <div className="p-4 bg-black/60 rounded-xl border border-cyan-500/30 font-mono space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-cyan-400 flex items-center gap-1">
                  <Gamepad2 className="w-4 h-4" /> CYBER ARCADE ENGINE
                </span>
                <span className="text-emerald-400">SCORE: {gameScore}</span>
              </div>

              <div className="w-full h-48 bg-[#030612] rounded-lg border border-cyan-500/20 flex flex-col items-center justify-center relative overflow-hidden">
                {!gameStarted ? (
                  <button
                    onClick={() => {
                      soundEffects.playSuccess();
                      setGameStarted(true);
                      setGameScore(10);
                    }}
                    className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-bold text-sm cursor-pointer shadow-[0_0_20px_rgba(0,240,255,0.4)]"
                  >
                    START PLAYABLE GAME
                  </button>
                ) : (
                  <div className="space-y-3">
                    <p className="text-cyan-300 text-sm">Game Active! Click below to collect Cyber Orbs!</p>
                    <button
                      onClick={() => {
                        soundEffects.playSuccess();
                        setGameScore(prev => prev + 15);
                      }}
                      className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                    >
                      + COLLECT ORB (+15 PTS)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Project Technical Details */}
        <div className="mt-6 pt-6 border-t border-white/10 space-y-4">
          <h4 className="font-semibold text-sm text-gray-300">Key Architectural Features:</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
            {project.features.map((feat, idx) => (
              <div key={idx} className="flex items-center gap-2 text-cyan-200 bg-white/5 p-2 rounded-lg border border-white/5">
                <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-2.5 rounded-xl glass-panel border border-white/10 hover:border-cyan-400 text-gray-300 hover:text-white text-xs font-mono"
            >
              View GitHub Repo
            </a>
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-cyan-500 text-black font-semibold text-xs font-mono hover:bg-cyan-400 cursor-pointer"
            >
              Close Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
