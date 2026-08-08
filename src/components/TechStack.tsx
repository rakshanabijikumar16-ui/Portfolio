import React, { useState } from 'react';
import { LANGUAGES_DATA, SKILL_CATEGORIES } from '../data/resumeData';
import { Code2, Cpu, MessageSquare, Languages, Award, CheckCircle2, Globe, Sparkles } from 'lucide-react';

export const TechStack: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('All');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-cyan-300" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-cyan-300" />;
      default:
        return <MessageSquare className="w-5 h-5 text-cyan-300" />;
    }
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-8 relative z-20 bg-black/40">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-3">
              <Code2 className="w-3.5 h-3.5" />
              <span>Technical & Communication Competencies</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Outfit']">
              Skills & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">Technical Stack</span>
            </h2>
            <p className="text-blue-100/70 text-sm sm:text-base max-w-2xl mt-2">
              Combining core hardware logic, C/Python code proficiency, and multilingual adaptability.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-md">
            {['All', 'Software', 'Hardware', 'Soft Skills'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold font-mono transition-all ${
                  activeTab === tab
                    ? 'bg-cyan-400 text-black shadow-lg'
                    : 'text-blue-200 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {SKILL_CATEGORIES.map((cat) => {
            const filteredSkills = cat.skills.filter((s) => {
              if (activeTab === 'All') return true;
              return s.category === activeTab;
            });

            if (filteredSkills.length === 0) return null;

            return (
              <div
                key={cat.title}
                className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className="p-3 rounded-2xl bg-cyan-400/10 border border-cyan-400/30">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white font-['Outfit']">{cat.title}</h3>
                      <span className="text-[11px] font-mono text-cyan-300">{filteredSkills.length} Core Skills</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {filteredSkills.map((skill) => (
                      <div key={skill.name} className="group">
                        <div className="flex justify-between items-center mb-1.5 text-xs font-mono">
                          <span className="font-bold text-white group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </span>
                          <span className="text-cyan-300 font-bold">{skill.level}%</span>
                        </div>

                        {/* Progress Bar */}
                        <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden p-0.5 mb-2 border border-white/5">
                          <div
                            className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-cyan-300 rounded-full transition-all duration-1000 shadow-[0_0_12px_rgba(34,211,238,0.5)]"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>

                        <p className="text-[11px] text-blue-200/70 mb-2 leading-relaxed">
                          {skill.description}
                        </p>

                        <div className="flex flex-wrap gap-1">
                          {skill.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded bg-white/5 text-[10px] font-mono text-cyan-200/80 border border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Multilingual Edge Spotlight Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-slate-900 to-blue-950/40 border border-cyan-400/30 backdrop-blur-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-2">
                <Globe className="w-3.5 h-3.5" />
                <span>Recruiter Differentiator</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
                Multilingual Communication Capabilities
              </h3>
              <p className="text-blue-100/70 text-xs sm:text-sm mt-1 max-w-xl">
                Fluency in 4 languages allows seamless communication with cross-functional and multi-region engineering teams across India and globally.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 text-center font-mono">
              <span className="text-3xl font-extrabold text-cyan-300 block font-['Outfit']">4 Languages</span>
              <span className="text-[10px] text-blue-200 uppercase tracking-wider font-semibold">100% Team Alignment</span>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LANGUAGES_DATA.map((lang) => (
              <div
                key={lang.language}
                className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/40 transition-all"
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-2xl">{lang.flagCode}</span>
                  <span className="px-2.5 py-0.5 rounded-md bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-[10px] font-mono font-bold">
                    {lang.proficiency}
                  </span>
                </div>
                <h4 className="text-lg font-bold text-white font-['Outfit'] mb-1">{lang.language}</h4>
                <p className="text-xs text-blue-200/70 leading-relaxed">{lang.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
