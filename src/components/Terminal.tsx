import React, { useState, useRef, useEffect } from 'react';
import { CANDIDATE } from '../data/resumeData';
import { Terminal as TerminalIcon, Play, CornerDownLeft, Sparkles, Check, Trash2 } from 'lucide-react';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

export const Terminal: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'welcome',
      output: (
        <div className="space-y-1 text-cyan-200">
          <p className="font-bold">RAKSHANA-OS v2.4 [ECE Systems Shell Activated]</p>
          <p className="text-blue-200/70">Type <span className="text-cyan-300 font-bold">'help'</span> or click the buttons below to query candidate dossier.</p>
        </div>
      ),
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleRunCommand = (cmdStr: string) => {
    const cleanCmd = cmdStr.trim().toLowerCase();
    if (!cleanCmd) return;

    let outputNode: React.ReactNode = null;

    switch (cleanCmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1 text-xs font-mono text-blue-200">
            <p className="text-cyan-300 font-bold">AVAILABLE COMMANDS:</p>
            <p>• <span className="text-amber-300">summary</span> — Candidate profile & overview</p>
            <p>• <span className="text-amber-300">cgpa</span> — B.Tech CGPA & 12th Board Distinction breakdown</p>
            <p>• <span className="text-amber-300">skills</span> — Hardware, software & language skills</p>
            <p>• <span className="text-amber-300">projects</span> — Key practical ECE & C/Python projects</p>
            <p>• <span className="text-amber-300">contact</span> — Email & phone number for hiring</p>
            <p>• <span className="text-amber-300">hire</span> — Instant internship quick briefing</p>
            <p>• <span className="text-amber-300">clear</span> — Clear terminal screen</p>
          </div>
        );
        break;

      case 'summary':
        outputNode = (
          <div className="text-xs font-mono text-cyan-200 leading-relaxed">
            <p><strong className="text-white">NAME:</strong> {CANDIDATE.name}</p>
            <p><strong className="text-white">ROLE:</strong> {CANDIDATE.title}</p>
            <p><strong className="text-white">INSTITUTION:</strong> {CANDIDATE.institution}</p>
            <p><strong className="text-white">SUMMARY:</strong> {CANDIDATE.summary}</p>
          </div>
        );
        break;

      case 'cgpa':
      case 'score':
        outputNode = (
          <div className="text-xs font-mono text-emerald-300 space-y-1">
            <p>🎓 Current B.Tech CGPA: <strong className="text-white">9.23 / 10.0</strong> (LBSITW Poojapura)</p>
            <p>🏆 12th Board Score: <strong className="text-white">98.4% Distinction</strong> (St. Mary's HSS)</p>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="text-xs font-mono text-cyan-200 space-y-1">
            <p className="text-cyan-300 font-bold">CORE SKILL MATRIX:</p>
            <p>• Software: Python 3, C Programming, Logic Algorithms</p>
            <p>• Electronics: Digital Electronics, Circuit Analysis, K-Maps, ADC Filters</p>
            <p>• Languages: English (Fluent), Malayalam (Native), Tamil (Fluent), Hindi (Proficient)</p>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="text-xs font-mono text-blue-200 space-y-1">
            <p className="text-cyan-300 font-bold">FEATURED PROJECTS:</p>
            <p>1. Microcontroller ADC Noise Filter (C Language)</p>
            <p>2. Logic Gate Truth Table & K-Map Reducer (Python)</p>
            <p>3. Circuit Analysis Impedance Matrix Solver (Python)</p>
          </div>
        );
        break;

      case 'contact':
      case 'hire':
        outputNode = (
          <div className="text-xs font-mono text-emerald-300 space-y-1">
            <p className="font-bold">📩 RECRUITER CONTACT BRIEFING:</p>
            <p>Email: <a href={`mailto:${CANDIDATE.email}`} className="underline text-cyan-300">{CANDIDATE.email}</a></p>
            <p>Phone: {CANDIDATE.phone}</p>
            <p>Status: Seeking Summer / Fall 2025 ECE Internships</p>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      default:
        outputNode = (
          <p className="text-xs font-mono text-rose-400">
            Command not recognized: '{cleanCmd}'. Type <span className="underline">help</span> for commands list.
          </p>
        );
        break;
    }

    setHistory((prev) => [...prev, { command: cmdStr, output: outputNode }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleRunCommand(inputVal);
    }
  };

  return (
    <section id="terminal" className="py-20 px-4 sm:px-8 relative z-20 bg-black/50">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-3">
            <TerminalIcon className="w-3.5 h-3.5" />
            <span>Candidate CLI Console</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
            Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">Terminal Shell</span>
          </h2>
          <p className="text-blue-100/70 text-xs sm:text-sm mt-1">
            Query Rakshana's dossier, grades, and code specs directly via terminal command line.
          </p>
        </div>

        {/* Terminal Window Box */}
        <div className="rounded-3xl bg-slate-950 border border-cyan-400/30 shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden font-mono">
          {/* Window Top Bar */}
          <div className="px-5 py-3 bg-slate-900 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs text-blue-200/60 ml-2">rakshana@lbsitw-ece:~$</span>
            </div>

            <button
              onClick={() => handleRunCommand('clear')}
              className="text-[10px] text-blue-200/60 hover:text-white flex items-center gap-1"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>

          {/* Terminal Screen Body */}
          <div className="p-6 h-80 overflow-y-auto space-y-4 text-xs">
            {history.map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center gap-2 text-cyan-400 font-bold">
                  <span>rakshana@lbsitw-ece:~$</span>
                  <span className="text-white">{item.command}</span>
                </div>
                <div className="pl-4">{item.output}</div>
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Quick Command Buttons */}
          <div className="px-6 py-3 bg-slate-900/80 border-t border-white/5 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[10px] text-blue-200/50 uppercase font-bold">Quick Run:</span>
            {['help', 'summary', 'cgpa', 'skills', 'projects', 'contact'].map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleRunCommand(cmd)}
                className="px-2.5 py-1 rounded bg-white/5 hover:bg-cyan-400/20 hover:text-cyan-300 text-blue-200 border border-white/10 text-[11px] transition-colors"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Command Input Field */}
          <div className="px-6 py-4 bg-slate-950 border-t border-white/10 flex items-center gap-3">
            <span className="text-cyan-400 font-bold">$</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type command here (e.g. 'summary', 'skills', 'contact')..."
              className="w-full bg-transparent text-cyan-200 placeholder-blue-200/40 focus:outline-none text-xs"
            />
            <button
              onClick={() => handleRunCommand(inputVal)}
              className="p-2 rounded-lg bg-cyan-400 text-black hover:bg-cyan-300 transition-colors"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
