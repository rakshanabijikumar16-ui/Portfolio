import React, { useState } from 'react';
import { CANDIDATE, RECRUITER_FAQS } from '../data/resumeData';
import { Mail, Phone, Calendar, Sparkles, CheckCircle2, ChevronDown, ChevronUp, Copy, Check, Send, Award, ArrowRight } from 'lucide-react';

interface RecruiterHubProps {
  onOpenContact: () => void;
  onOpenResume: () => void;
}

export const RecruiterHub: React.FC<RecruiterHubProps> = ({ onOpenContact, onOpenResume }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [subject, setSubject] = useState('Internship Opportunity / Technical Interview — B. Rakshana');
  const [message, setMessage] = useState(
    `Hi Rakshana,\n\nWe came across your portfolio and were impressed by your 9.23 CGPA in B.Tech ECE, 98.4% Board score, and C/Python hardware skills. We would like to discuss a potential internship opportunity with our engineering team.`
  );
  const [copiedBriefing, setCopiedBriefing] = useState(false);

  const handleCopyBriefing = () => {
    const text = `CANDIDATE DOSSIER SUMMARY:
Name: ${CANDIDATE.name}
Role: B.Tech ECE (2nd Year, LBSITW Poojapura)
Academic Score: 9.23 CGPA | 98.4% 12th Board Distinction
Core Skills: Python, C, Digital Electronics, Circuit Analysis, 4 Languages
Email: ${CANDIDATE.email}
Phone: ${CANDIDATE.phone}
Location: Elappara, Kerala, India`;

    navigator.clipboard.writeText(text);
    setCopiedBriefing(true);
    setTimeout(() => setCopiedBriefing(false), 2500);
  };

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${CANDIDATE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="recruiter-hub" className="py-20 px-4 sm:px-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Fast-Track Hiring Portal</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Outfit']">
            Recruiter & Hiring Manager <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">Hub</span>
          </h2>
          <p className="text-blue-100/70 text-sm sm:text-base mt-3">
            Everything you need to evaluate, interview, and onboard B. Rakshana for Summer / Fall 2025 ECE & Systems Engineering Internships.
          </p>
        </div>

        {/* Why Hire Pillars */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-cyan-400/40 transition-all backdrop-blur-2xl">
            <div className="w-12 h-12 rounded-2xl bg-cyan-400/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 mb-4">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-['Outfit'] mb-2">Top 1.6% Academic Rigor</h3>
            <p className="text-xs text-blue-100/80 leading-relaxed">
              98.4% 12th Board Distinction + 9.23 B.Tech CGPA at LBSITW Poojapura proves consistent work ethic, rapid learning ability, and problem-solving discipline.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-cyan-400/40 transition-all backdrop-blur-2xl">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300 mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-['Outfit'] mb-2">Hardware-Software Bridge</h3>
            <p className="text-xs text-blue-100/80 leading-relaxed">
              Combines silicon circuit analysis (Digital Logic, KVL/KCL) with algorithmic programming in Python & C. Perfect fit for IoT, Embedded, and Firmware teams.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-cyan-400/40 transition-all backdrop-blur-2xl">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white font-['Outfit'] mb-2">4-Language Team Communicator</h3>
            <p className="text-xs text-blue-100/80 leading-relaxed">
              Fluent across English, Malayalam, Tamil, and Hindi. Essential for cross-regional logistics, inter-departmental collaboration, and engineering documentation.
            </p>
          </div>
        </div>

        {/* Two Column: Direct Email Dispatcher & Recruiter FAQ */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Quick Email Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-black/60 border border-cyan-400/30 backdrop-blur-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-semibold block">
                  Direct Outreach
                </span>
                <h3 className="text-xl font-bold text-white font-['Outfit']">Email Candidate Directly</h3>
              </div>
              <button
                type="button"
                onClick={handleCopyBriefing}
                className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-blue-200 flex items-center gap-1.5 transition-colors"
              >
                {copiedBriefing ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Dossier Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Quick Dossier</span>
                  </>
                )}
              </button>
            </div>

            <form onSubmit={handleSendMail} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-blue-200/80 mb-1">To Candidate Email:</label>
                <input
                  type="email"
                  readOnly
                  value={CANDIDATE.email}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-cyan-300 font-bold focus:outline-none cursor-default"
                />
              </div>

              <div>
                <label className="block text-blue-200/80 mb-1">Subject Line:</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400/50 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-blue-200/80 mb-1">Email Message Body:</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white focus:border-cyan-400/50 focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Launch Mail Client</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/10"
                >
                  Full Resume View
                </button>
              </div>
            </form>
          </div>

          {/* Recruiter FAQ Accordion */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-2xl">
            <h3 className="text-xl font-bold text-white font-['Outfit'] mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-cyan-300" />
              <span>Hiring FAQ</span>
            </h3>

            <div className="space-y-3">
              {RECRUITER_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-4 text-left text-xs font-bold font-['Outfit'] text-white flex justify-between items-center gap-2 hover:text-cyan-300 transition-colors"
                    >
                      <span>{faq.question}</span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-cyan-300 shrink-0" /> : <ChevronDown className="w-4 h-4 text-blue-200/60 shrink-0" />}
                    </button>

                    {isOpen && (
                      <div className="p-4 pt-0 text-xs text-blue-100/80 leading-relaxed border-t border-white/5 font-sans">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
