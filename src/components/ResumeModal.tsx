import React, { useState } from 'react';
import { CANDIDATE, EDUCATION_DATA, PROJECTS_DATA, SKILL_CATEGORIES, LANGUAGES_DATA } from '../data/resumeData';
import { FileText, Printer, Copy, Check, X, Download, Mail, Phone, MapPin, Award, GraduationCap } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyPlainText = () => {
    const text = `
====================================================
RESUME: B. RAKSHANA
Degree: B.Tech Electronics & Communication Engineering (2nd Year)
Institution: LBS Institute of Technology for Women (LBSITW), Poojapura
CGPA: 9.23 / 10.0 | 12th Board Score: 98.4% Distinction
Contact: ${CANDIDATE.email} | ${CANDIDATE.phone}
Location: ${CANDIDATE.location}
====================================================

ACADEMIC PROFILE & OVERVIEW:
${CANDIDATE.summary}

EDUCATION:
- B.Tech Electronics & Communication Engineering
  LBSITW Poojapura (2025 - Present) | Current CGPA: 9.23 / 10.0
- Higher Secondary Education (12th Grade)
  St. Mary's Higher Secondary School (Graduated 2023) | Score: 98.4% Distinction

TECHNICAL SKILLS:
- Programming: Python 3, C Language, Data Structures & Algorithms
- Hardware: Digital Electronics, Circuit Analysis, Embedded Systems, Microcontrollers
- Soft Skills: Technical Writing, Analytical Problem Solving, Team Coordination

LANGUAGES:
- English (Fluent), Malayalam (Native), Tamil (Fluent), Hindi (Proficient)

FEATURED PROJECTS:
1. Microcontroller ADC Noise Filter (C Language)
2. Logic Gate Truth Table & K-Map Reducer (Python)
3. Circuit Analysis Impedance & Mesh Currents Solver (Python)
`.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0b0f19] border border-cyan-400/40 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-hidden flex flex-col shadow-2xl text-white">
        {/* Modal Top Bar */}
        <div className="px-6 py-4 border-b border-white/10 flex justify-between items-center bg-white/5">
          <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold">
            <FileText className="w-4 h-4" />
            <span>Candidate Resume Spec // B. Rakshana</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyPlainText}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-mono flex items-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-cyan-400 text-black font-bold text-xs font-mono flex items-center gap-1.5 hover:bg-cyan-300 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Content */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 font-sans">
          {/* Header */}
          <div className="border-b border-white/10 pb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-3xl font-extrabold text-white font-['Outfit']">{CANDIDATE.name}</h1>
                <p className="text-sm text-cyan-300 font-mono font-medium">{CANDIDATE.title}</p>
                <p className="text-xs text-blue-200/70 mt-1">{CANDIDATE.institution}</p>
              </div>

              <div className="p-3 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 text-right font-mono">
                <span className="text-2xl font-bold text-cyan-300 block font-['Outfit']">9.23 CGPA</span>
                <span className="text-[10px] text-blue-200 uppercase">12th Score: 98.4%</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-4 text-xs font-mono text-blue-200">
              <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-cyan-400" /> {CANDIDATE.email}</span>
              <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-cyan-400" /> {CANDIDATE.phone}</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-cyan-400" /> {CANDIDATE.location}</span>
            </div>
          </div>

          {/* Academic Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold mb-2">
              ACADEMIC SUMMARY
            </h2>
            <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5">
              {CANDIDATE.summary}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold mb-3">
              EDUCATION & ACADEMIC EXCELLENCE
            </h2>
            <div className="space-y-4">
              {EDUCATION_DATA.map((edu, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <h3 className="text-sm font-bold text-white font-['Outfit']">{edu.degree}</h3>
                    <span className="text-xs font-bold text-cyan-300 font-mono">{edu.score}</span>
                  </div>
                  <p className="text-xs text-blue-200 font-mono mb-2">{edu.institution} • {edu.duration}</p>
                  <ul className="space-y-1">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="text-xs text-blue-100/80">• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills Matrix */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold mb-3">
              TECHNICAL COMPETENCIES
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.title} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <h4 className="text-xs font-bold font-mono text-cyan-300 mb-2">{cat.title}</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((s) => (
                      <span key={s.name} className="px-2 py-0.5 rounded bg-white/10 text-[11px] font-mono text-blue-100">
                        {s.name} ({s.level}%)
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Projects */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold mb-3">
              KEY ENGINEERING PROJECTS
            </h2>
            <div className="space-y-3">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="text-sm font-bold text-white font-['Outfit']">{proj.title}</h4>
                    <span className="text-[10px] font-mono text-cyan-300 bg-cyan-400/10 px-2 py-0.5 rounded">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-xs text-blue-100/80 mb-2">{proj.shortDesc}</p>
                  <div className="flex flex-wrap gap-1">
                    {proj.techStack.map((tech) => (
                      <span key={tech} className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-blue-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-cyan-300 font-bold mb-2">
              LANGUAGES SPOKEN
            </h2>
            <div className="flex flex-wrap gap-3">
              {LANGUAGES_DATA.map((l) => (
                <span key={l.language} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-blue-200">
                  {l.flagCode} {l.language} ({l.proficiency})
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
