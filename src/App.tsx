import React, { useState, Suspense } from 'react';
import { BackgroundParticles } from './components/3d/BackgroundParticles';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';

// Lazy loaded major sections for faster initial page load time
const About = React.lazy(() => import('./components/About').then(m => ({ default: m.About })));
const Skills = React.lazy(() => import('./components/Skills').then(m => ({ default: m.Skills })));
const Projects = React.lazy(() => import('./components/Projects').then(m => ({ default: m.Projects })));
const Experience = React.lazy(() => import('./components/Experience').then(m => ({ default: m.Experience })));
const Certifications = React.lazy(() => import('./components/Certifications').then(m => ({ default: m.Certifications })));
const GitHubSection = React.lazy(() => import('./components/GitHubSection').then(m => ({ default: m.GitHubSection })));
const Achievements = React.lazy(() => import('./components/Achievements').then(m => ({ default: m.Achievements })));
const Contact = React.lazy(() => import('./components/Contact').then(m => ({ default: m.Contact })));
const Footer = React.lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const ResumeModal = React.lazy(() => import('./components/ResumeModal').then(m => ({ default: m.ResumeModal })));

const SectionLoader: React.FC = () => (
  <div className="w-full py-16 flex items-center justify-center">
    <div className="flex flex-col items-center gap-2">
      <div className="w-6 h-6 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
      <span className="text-[10px] font-mono text-cyan-400/80 tracking-widest uppercase">Loading Module...</span>
    </div>
  </div>
);

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#030308] text-gray-100 font-sans selection:bg-cyan-500 selection:text-black">
      {/* 3D Interactive Background Matrix */}
      <BackgroundParticles />

      {/* Main Content Wrapper */}
      <div className="relative z-10">
        <Navbar onOpenResumeModal={() => setIsResumeModalOpen(true)} />

        <main>
          <Hero onOpenResumeModal={() => setIsResumeModalOpen(true)} />

          <Suspense fallback={<SectionLoader />}>
            <About />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Skills />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Projects />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Experience />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Certifications />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <GitHubSection />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Achievements />
          </Suspense>

          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>
        </main>

        <Suspense fallback={<SectionLoader />}>
          <Footer />
        </Suspense>
      </div>

      {/* Resume Document Modal */}
      <Suspense fallback={null}>
        {isResumeModalOpen && (
          <ResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}
