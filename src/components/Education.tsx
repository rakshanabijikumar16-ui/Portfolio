import React from 'react';
import { EDUCATION_DATA } from '../data/resumeData';
import { GraduationCap, Award, MapPin, Calendar, CheckCircle2, BookOpen, Star, Sparkles } from 'lucide-react';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-semibold mb-3">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic Track Record</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white font-['Outfit']">
              Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-400">Academic Distinction</span>
            </h2>
            <p className="text-blue-100/70 text-sm sm:text-base max-w-2xl mt-2">
              Consistent academic discipline at LBSITW Poojapura and St. Mary's Higher Secondary School.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/30 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-cyan-400/20 text-cyan-300">
              <Star className="w-6 h-6 fill-cyan-300" />
            </div>
            <div>
              <span className="text-xs text-blue-200/80 font-mono block">Top Percentile Record</span>
              <span className="text-xl font-bold font-['Outfit'] text-white">98.4% 12th • 9.23 CGPA</span>
            </div>
          </div>
        </div>

        {/* Timeline List */}
        <div className="relative pl-6 sm:pl-10 space-y-12 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-cyan-400 before:via-blue-500 before:to-gray-800">
          {EDUCATION_DATA.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-6 sm:-left-[35px] top-1 w-6 h-6 rounded-full bg-[#080b14] border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.8)] group-hover:scale-125 transition-transform">
                <div className="w-2 h-2 rounded-full bg-cyan-300" />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-cyan-400/40 transition-all backdrop-blur-2xl shadow-xl">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="px-3 py-1 rounded-md bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-bold">
                        {item.duration}
                      </span>
                      <span className="text-xs text-blue-200/60 font-mono flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-white font-['Outfit']">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-cyan-300 font-medium font-mono mt-1">
                      {item.institution}
                    </p>
                  </div>

                  {/* Score Callout Badge */}
                  <div className="p-4 rounded-2xl bg-cyan-400/10 border border-cyan-400/30 text-right shrink-0">
                    <span className="text-[10px] font-mono text-blue-200 uppercase tracking-widest block font-bold">
                      {item.scoreType === 'CGPA' ? 'Current B.Tech Score' : 'Board Exam Result'}
                    </span>
                    <span className="text-3xl font-extrabold text-cyan-300 font-['Outfit'] tracking-tight">
                      {item.score}
                    </span>
                  </div>
                </div>

                {/* Highlights Bullet List */}
                <div className="space-y-2 mb-6">
                  {item.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-blue-100/80">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Relevant Coursework Chips */}
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-blue-200/60 block font-bold mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    Key Subjects & Coursework
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {item.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-blue-200/90 font-mono"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
