import React from 'react';
import { RECRUITER_METRICS } from '../data/resumeData';
import { GraduationCap, Award, Languages, Calendar, TrendingUp } from 'lucide-react';

export const MetricsBar: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return <GraduationCap className="w-6 h-6" />;
      case 'Award':
        return <Award className="w-6 h-6" />;
      case 'Languages':
        return <Languages className="w-6 h-6" />;
      case 'Calendar':
        return <Calendar className="w-6 h-6" />;
      default:
        return <TrendingUp className="w-6 h-6" />;
    }
  };

  return (
    <section className="px-4 sm:px-8 py-8 relative z-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {RECRUITER_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 backdrop-blur-md hover:translate-y-[-2px] group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-mono uppercase tracking-widest text-blue-200/60 font-semibold">
                  {metric.label}
                </span>
                <div className={`p-2 rounded-xl bg-white/5 border border-white/10 ${metric.highlightColor} group-hover:scale-110 transition-transform`}>
                  {getIcon(metric.icon)}
                </div>
              </div>

              <div className={`text-3xl sm:text-4xl font-extrabold font-['Outfit'] ${metric.highlightColor} tracking-tight mb-1`}>
                {metric.value}
              </div>

              <div className="text-xs text-blue-200/70 font-medium">
                {metric.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
