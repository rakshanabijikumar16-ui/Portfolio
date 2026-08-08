import React, { useState } from 'react';
import { CANDIDATE } from '../data/resumeData';
import { Mail, Phone, MapPin, Send, CheckCircle2, Copy, Check, X, Sparkles, GraduationCap } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [recruiterName, setRecruiterName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [roleType, setRoleType] = useState('ECE Internship 2025');
  const [msg, setMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CANDIDATE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(CANDIDATE.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      const subject = `Internship Offer / Discussion from ${company || 'Recruiter'} (${recruiterName || 'Hiring Lead'})`;
      const body = `Hi Rakshana,\n\nName: ${recruiterName}\nCompany: ${company}\nEmail: ${email}\nRole: ${roleType}\n\nMessage:\n${msg}`;
      window.location.href = `mailto:${CANDIDATE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0c101d] border border-cyan-400/40 rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl text-white">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Fast-Track Recruiter Contact</span>
        </div>

        <h3 className="text-2xl font-bold font-['Outfit'] mb-2">Connect with B. Rakshana</h3>
        <p className="text-xs text-blue-200/80 mb-6">
          Currently seeking Summer / Fall 2025 ECE, Embedded Systems, or Firmware Engineering Internships.
        </p>

        {submitted ? (
          <div className="p-6 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 text-center space-y-3 animate-fadeIn">
            <CheckCircle2 className="w-12 h-12 text-cyan-300 mx-auto" />
            <h4 className="text-lg font-bold font-['Outfit'] text-white">Opening Email Client...</h4>
            <p className="text-xs text-blue-100/80">
              Your default email app is launching with the pre-filled interview invitation to <span className="text-cyan-300 font-mono font-bold">{CANDIDATE.email}</span>.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2 rounded-xl bg-cyan-400 text-black font-bold text-xs font-mono"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            {/* Quick Copy Contact Chips */}
            <div className="grid grid-cols-2 gap-3 mb-6 font-mono text-xs">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 flex items-center justify-between text-left transition-colors"
              >
                <div>
                  <span className="text-[10px] text-blue-200/60 block">EMAIL ADDRESS</span>
                  <span className="text-cyan-300 font-bold truncate block max-w-[140px]">{CANDIDATE.email}</span>
                </div>
                {copiedEmail ? <Check className="w-4 h-4 text-emerald-400 shrink-0" /> : <Copy className="w-4 h-4 text-blue-200/60 shrink-0" />}
              </button>

              <button
                type="button"
                onClick={handleCopyPhone}
                className="p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 flex items-center justify-between text-left transition-colors"
              >
                <div>
                  <span className="text-[10px] text-blue-200/60 block">PHONE / WHATSAPP</span>
                  <span className="text-cyan-300 font-bold block">{CANDIDATE.phone}</span>
                </div>
                {copiedPhone ? <Check className="w-4 h-4 text-emerald-400 shrink-0" /> : <Copy className="w-4 h-4 text-blue-200/60 shrink-0" />}
              </button>
            </div>

            {/* Direct Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-blue-200/80 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jane Doe"
                    value={recruiterName}
                    onChange={(e) => setRecruiterName(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-200/40 focus:border-cyan-400/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-blue-200/80 mb-1">Company / Organization</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Texas Instruments / Intel"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-200/40 focus:border-cyan-400/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-blue-200/80 mb-1">Your Email</label>
                  <input
                    type="email"
                    required
                    placeholder="recruiter@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-200/40 focus:border-cyan-400/50 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-blue-200/80 mb-1">Opportunity Type</label>
                  <select
                    value={roleType}
                    onChange={(e) => setRoleType(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-900 border border-white/10 text-cyan-300 focus:border-cyan-400/50 focus:outline-none cursor-pointer"
                  >
                    <option value="ECE Summer Internship 2025">ECE Summer Internship 2025</option>
                    <option value="Embedded Systems / Firmware Role">Embedded Systems / Firmware Role</option>
                    <option value="Software Systems Engineering Intern">Software Systems Engineering Intern</option>
                    <option value="General Technical Interview">General Technical Interview</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-blue-200/80 mb-1">Message / Role Details</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell Rakshana about your team and internship role..."
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-blue-200/40 focus:border-cyan-400/50 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-black font-bold text-xs font-mono flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Hiring Invitation</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
