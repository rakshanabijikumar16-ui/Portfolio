import React from 'react';
import { CANDIDATE } from '../data/resumeData';
import { Cpu, Mail, Phone, MapPin, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-4 sm:px-8 border-t border-white/10 bg-[#060810] text-white relative z-20 font-mono text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand & Location */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-white tracking-wider font-['Outfit'] block text-sm">
              B. RAKSHANA • ECE & SYSTEMS ENGINEER
            </span>
            <span className="text-[10px] text-blue-200/60 block">
              LBSITW Poojapura • Elappara, Kerala, India
            </span>
          </div>
        </div>

        {/* Contact Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-blue-200/80">
          <a href={`mailto:${CANDIDATE.email}`} className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
            <Mail className="w-3.5 h-3.5 text-cyan-400" />
            <span>{CANDIDATE.email}</span>
          </a>
          <a href={`tel:${CANDIDATE.phone}`} className="hover:text-cyan-300 transition-colors flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>+91 8078795267</span>
          </a>
        </div>

        {/* Back to Top */}
        <button
          onClick={scrollToTop}
          className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-400/40 text-blue-200 hover:text-cyan-300 transition-all flex items-center gap-2"
          title="Scroll to top"
        >
          <span>TOP</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-white/5 text-center text-[10px] text-blue-200/40 flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>PROTOCOL // RAKSHANA_ECE_DOSSIER_v2.4</span>
        <span>Designed & Optimized for Summer/Fall 2025 Engineering Internships</span>
        <span>© {new Date().getFullYear()} B. Rakshana. All rights reserved.</span>
      </div>
    </footer>
  );
};
