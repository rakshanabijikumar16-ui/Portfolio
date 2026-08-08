import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/resumeData';
import { Project } from '../types';
import { Code2, ExternalLink, Filter, Search, Terminal, ChevronDown, ChevronUp, Cpu, Sparkles, CheckCircle, Copy, Check } from 'lucide-react';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedCodeId, setExpandedCodeId] = useState<string | null>('proj-1');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const categories = ['All', 'Embedded C', 'Python Systems', 'Digital Hardware', 'Academic'];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <span>Applied Systems & Firmware</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Outfit']">
              Featured Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">Projects</span>
            </h2>
            <p className="text-blue-100/70 text-sm sm:text-base max-w-2xl mt-2">
              Practical implementations combining C firmware algorithms, Python mathematical circuit solvers, and digital electronics logic.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-blue-200/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search Python, C, ADC..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-blue-200/50 focus:outline-none focus:border-cyan-400/50 transition-colors font-mono"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-white/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-cyan-400 text-black shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                  : 'bg-white/5 text-blue-200 border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const isCodeExpanded = expandedCodeId === project.id;
            return (
              <div
                key={project.id}
                className="rounded-3xl bg-gradient-to-b from-white/10 via-white/5 to-black/40 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 backdrop-blur-2xl p-6 sm:p-8 flex flex-col justify-between group shadow-lg"
              >
                <div>
                  {/* Category & Status */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-mono text-blue-200/60 bg-white/5 px-2.5 py-1 rounded-md border border-white/5">
                      {project.status}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 font-['Outfit'] group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-blue-100/80 text-xs sm:text-sm leading-relaxed mb-6">
                    {project.shortDesc}
                  </p>

                  {/* Metrics Callout */}
                  {project.metrics && (
                    <div className="p-3 rounded-xl bg-cyan-400/5 border border-cyan-400/20 text-cyan-300 text-xs font-mono font-semibold mb-6 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>{project.metrics}</span>
                    </div>
                  )}

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-blue-200/80">
                        <CheckCircle className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-blue-200/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Bar */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => setActiveModalProject(project)}
                    className="text-xs font-bold font-mono text-cyan-300 hover:text-white flex items-center gap-1.5 transition-colors"
                  >
                    <span>Full Specification</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  {project.codeSnippet && (
                    <button
                      onClick={() => setExpandedCodeId(isCodeExpanded ? null : project.id)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/40 text-xs font-mono text-blue-200 hover:text-white flex items-center gap-1.5 transition-all"
                    >
                      <Code2 className="w-3.5 h-3.5 text-cyan-300" />
                      <span>{isCodeExpanded ? 'Hide Code' : 'Source Snippet'}</span>
                      {isCodeExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                  )}
                </div>

                {/* Expandable Source Code Preview */}
                {project.codeSnippet && isCodeExpanded && (
                  <div className="mt-4 pt-4 border-t border-white/10 animate-fadeIn">
                    <div className="p-4 rounded-2xl bg-black/80 border border-white/10 font-mono text-xs relative">
                      <div className="flex justify-between items-center mb-2 pb-2 border-b border-white/10 text-blue-200/70">
                        <span className="text-[10px] text-cyan-300 font-bold uppercase">
                          Source Code • {project.category}
                        </span>
                        <button
                          onClick={() => handleCopyCode(project.codeSnippet!, project.id)}
                          className="flex items-center gap-1 text-[10px] text-blue-200 hover:text-cyan-300"
                        >
                          {copiedCodeId === project.id ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="text-cyan-200/90 leading-relaxed overflow-x-auto p-2 bg-white/5 rounded-lg max-h-56">
                        {project.codeSnippet}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal for Project Specification */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0c101d] border border-cyan-400/30 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative text-white shadow-2xl">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              ✕
            </button>

            <span className="px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-3 inline-block">
              {activeModalProject.category}
            </span>

            <h3 className="text-2xl font-bold font-['Outfit'] mb-3">{activeModalProject.title}</h3>
            <p className="text-sm text-blue-100/80 leading-relaxed mb-6">{activeModalProject.fullDesc}</p>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-6 space-y-2">
              <span className="text-xs font-mono text-cyan-300 uppercase block font-bold">Key Project Achievements</span>
              {activeModalProject.highlights.map((h, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-blue-200">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {activeModalProject.codeSnippet && (
              <div className="mb-6">
                <span className="text-xs font-mono text-cyan-300 uppercase block font-bold mb-2">Code Implementation</span>
                <pre className="p-4 rounded-2xl bg-black/90 border border-white/10 text-xs font-mono text-cyan-200 overflow-x-auto">
                  {activeModalProject.codeSnippet}
                </pre>
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-bold text-xs"
              >
                Close Specification
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
