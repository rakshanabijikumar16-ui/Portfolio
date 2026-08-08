import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MetricsBar } from './components/MetricsBar';
import { CircuitLab } from './components/CircuitLab';
import { Projects } from './components/Projects';
import { TechStack } from './components/TechStack';
import { Education } from './components/Education';
import { Terminal } from './components/Terminal';
import { RecruiterHub } from './components/RecruiterHub';
import { ResumeModal } from './components/ResumeModal';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('profile');

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['profile', 'circuit-lab', 'projects', 'skills', 'education', 'terminal', 'recruiter-hub'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen w-full flex flex-col text-white font-sans overflow-x-hidden relative"
      style={{
        background: `
          radial-gradient(at 0% 0%, hsla(222,64%,18%,1) 0, transparent 50%),
          radial-gradient(at 50% 0%, hsla(242,58%,15%,1) 0, transparent 50%),
          radial-gradient(at 100% 0%, hsla(222,67%,18%,1) 0, transparent 50%),
          radial-gradient(at 0% 100%, hsla(242,58%,12%,1) 0, transparent 50%),
          radial-gradient(at 100% 100%, hsla(195,80%,20%,1) 0, transparent 50%),
          radial-gradient(at 50% 50%, hsla(242,100%,20%,1) 0, transparent 50%),
          #080b14
        `,
      }}
    >
      {/* Navigation Bar */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        activeSection={activeSection}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
        />

        {/* Academic Key Metrics Bar */}
        <MetricsBar />

        {/* Interactive Circuit & Signal Lab */}
        <CircuitLab />

        {/* Engineering Projects Showcase */}
        <Projects />

        {/* Technical Skills & Multilingual Matrix */}
        <TechStack />

        {/* Education & Academic Pipeline */}
        <Education />

        {/* Interactive CLI Terminal Shell */}
        <Terminal />

        {/* Recruiter Fast-Track Hub */}
        <RecruiterHub
          onOpenContact={() => setIsContactOpen(true)}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ResumeModal isOpen={isResumeOpen} onClose={() => setIsResumeOpen(false)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
