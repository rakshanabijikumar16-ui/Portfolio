import React, { useState } from 'react';
import { CANDIDATE } from '../data/resumeData';
import { Cpu, Mail, FileText, Terminal, Menu, X, Sparkles, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
  onOpenContact: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume, onOpenContact, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CANDIDATE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const navLinks = [
    { name: 'Profile', href: '#profile' },
    { name: 'Circuit Lab', href: '#circuit-lab' },
    { name: 'Projects', href: '#projects' },
    { name: 'Tech Stack', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'CLI Shell', href: '#terminal' },
    { name: 'Recruiter Hub', href: '#recruiter-hub' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full px-4 sm:px-8 py-4 backdrop-blur-xl bg-[#080b14]/70 border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand Logo */}
        <a href="#profile" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/30 border border-cyan-400/40 flex items-center justify-center group-hover:border-cyan-300 transition-all shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            <Cpu className="w-5 h-5 text-cyan-300 group-hover:rotate-12 transition-transform duration-300" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold tracking-wider text-lg sm:text-xl text-white font-['Outfit']">
              B.RAKSHANA<span className="font-light text-cyan-300">//ECE</span>
            </span>
            <span className="text-[10px] text-cyan-200/70 font-mono -mt-1 hidden sm:block">
              LBSITW Poojapura • 9.23 CGPA
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-blue-100/80 bg-white/5 px-6 py-2 rounded-full border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                className={`transition-all duration-200 hover:text-cyan-300 ${
                  isActive ? 'text-cyan-300 font-semibold drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]' : ''
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={onOpenResume}
            className="px-4 py-2 rounded-full text-xs font-semibold tracking-wide bg-white/10 hover:bg-white/20 text-blue-100 border border-white/15 backdrop-blur-md flex items-center gap-2 transition-all hover:border-cyan-400/40"
            title="View Full Resume Summary"
          >
            <FileText className="w-3.5 h-3.5 text-cyan-300" />
            <span>Resume PDF</span>
          </button>

          <button
            onClick={onOpenContact}
            className="px-5 py-2 rounded-full text-xs font-bold tracking-wide bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all flex items-center gap-2 hover:scale-[1.02]"
          >
            <Sparkles className="w-3.5 h-3.5 fill-black" />
            <span>HIRE RAKSHANA</span>
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenContact}
            className="px-3 py-1.5 rounded-full text-xs font-bold bg-cyan-400 text-black sm:hidden"
          >
            Hire
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-3 animate-fadeIn">
          <div className="grid grid-cols-2 gap-2 mb-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 rounded-lg bg-white/5 text-xs text-blue-100 hover:text-cyan-300 border border-white/5"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="flex-1 py-2.5 rounded-xl bg-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 border border-white/10"
            >
              <FileText className="w-4 h-4 text-cyan-300" />
              <span>View Resume</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black text-xs font-bold flex items-center justify-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              <span>Hire Me</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
