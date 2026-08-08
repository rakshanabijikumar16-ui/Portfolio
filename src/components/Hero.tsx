import React from 'react';
import { CANDIDATE } from '../data/resumeData';
import { ArrowRight, MapPin, Cpu, Award, GraduationCap, Code2, Sparkles, Download, CheckCircle, Mail, Phone } from 'lucide-react';

interface HeroProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume, onOpenContact }) => {
  return (
    <section id="profile" className="relative pt-8 pb-16 md:pt-16 md:pb-24 px-4 sm:px-8 overflow-hidden">
      {/* Background Radial Glow Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-cyan-500/15 via-blue-600/10 to-transparent blur-[120px] rounded-full pointer-events-none -z-10" />
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline & Value Proposition */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-cyan-400/30 mb-6 backdrop-blur-md shadow-[0_0_15px_rgba(34,211,238,0.15)]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
            </span>
            <span className="text-xs font-semibold tracking-wider uppercase text-cyan-200 font-mono">
              {CANDIDATE.status}
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-6 font-['Outfit']">
            Bridging <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-cyan-300 to-blue-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.3)]">
              Core Hardware
            </span>{' '}
            <br className="hidden sm:inline" />
            & Software Logic.
          </h1>

          {/* Candidate Bio summary */}
          <p className="text-base sm:text-lg text-blue-100/80 max-w-2xl font-normal leading-relaxed mb-8">
            <strong className="text-white font-semibold">{CANDIDATE.name}</strong> • 2nd Year B.Tech ECE Student at{' '}
            <span className="text-cyan-300 font-medium">LBSITW Poojapura</span>. Combining top-tier academic discipline
            (<strong className="text-cyan-300">9.23 CGPA</strong> & <strong className="text-blue-300">98.4% 12th Score</strong>)
            with practical programming in <span className="text-white font-medium">Python & C</span> for embedded systems.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 w-full sm:w-auto">
            <button
              onClick={onOpenContact}
              className="px-7 py-4 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold text-sm flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all hover:scale-[1.02] active:scale-[0.98] group"
            >
              <span>Schedule Internship Call</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              href="#circuit-lab"
              className="px-6 py-4 rounded-xl border border-cyan-400/30 bg-white/5 hover:bg-white/10 text-white font-medium text-sm flex items-center justify-center gap-2.5 backdrop-blur-md transition-all hover:border-cyan-300"
            >
              <Cpu className="w-4 h-4 text-cyan-300" />
              <span>Try Live Circuit Simulator</span>
            </a>

            <button
              onClick={onOpenResume}
              className="px-5 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-blue-200 font-medium text-sm flex items-center justify-center gap-2 backdrop-blur-md transition-all"
            >
              <Download className="w-4 h-4 text-cyan-300" />
              <span>Full Resume</span>
            </button>
          </div>

          {/* Quick Location & Institution Tags */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-blue-200/70 font-mono">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Elappara, Kerala, India</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>LBSITW Poojapura (2025–2029)</span>
            </div>
          </div>
        </div>

        {/* Right Column: Holographic Candidate Card */}
        <div className="lg:col-span-5 relative">
          <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-black/40 border border-white/15 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden group">
            {/* Corner Decorative Chip */}
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <Cpu className="w-32 h-32 text-cyan-300" />
            </div>

            {/* Profile Header Tag */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-300 font-semibold block mb-1">
                  Candidate Dossier
                </span>
                <h3 className="text-2xl font-bold text-white font-['Outfit']">{CANDIDATE.name}</h3>
                <p className="text-xs text-blue-200/80">B.Tech Electronics & Communication</p>
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-bold">
                RANK // TOP 2%
              </div>
            </div>

            {/* Academic Highlights Box */}
            <div className="space-y-4 mb-6">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-blue-200/70 block">Current B.Tech CGPA</span>
                  <span className="text-2xl font-extrabold text-cyan-300 font-['Outfit']">9.23 / 10.0</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-cyan-400/20 border border-cyan-400/40 flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-cyan-300" />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-xs text-blue-200/70 block">12th Board Examination</span>
                  <span className="text-2xl font-extrabold text-blue-300 font-['Outfit']">98.4% Distinction</span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center">
                  <Award className="w-6 h-6 text-blue-300" />
                </div>
              </div>
            </div>

            {/* Core Tech Stack Badges */}
            <div className="mb-6">
              <span className="text-[11px] uppercase tracking-wider text-blue-200/60 font-mono font-bold mb-2 block">
                Primary Core Competencies
              </span>
              <div className="flex flex-wrap gap-2">
                {['Python 3', 'C Language', 'Digital Electronics', 'Circuit Analysis', '4 Languages'].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-cyan-200 hover:border-cyan-400/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Candidate Contact Quick Action */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
              <a
                href={`mailto:${CANDIDATE.email}`}
                className="flex items-center gap-2 text-blue-200 hover:text-cyan-300 transition-colors truncate"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span className="truncate">{CANDIDATE.email}</span>
              </a>
              <a
                href={`tel:${CANDIDATE.phone}`}
                className="flex items-center gap-2 text-blue-200 hover:text-cyan-300 transition-colors shrink-0 font-mono"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>+91 8078795267</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
