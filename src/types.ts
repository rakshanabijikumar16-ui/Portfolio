export interface Project {
  id: string;
  title: string;
  category: 'Embedded C' | 'Python Systems' | 'Digital Hardware' | 'Academic';
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  codeSnippet?: string;
  metrics?: string;
  status: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    category: string;
    description: string;
    tags: string[];
  }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  duration: string;
  status: string;
  score: string;
  scoreType: 'CGPA' | 'Percentage';
  location: string;
  highlights: string[];
  coursework: string[];
}

export interface LanguageSkill {
  language: string;
  proficiency: 'Native' | 'Fluent' | 'Proficient' | 'Intermediate';
  flagCode: string;
  description: string;
}

export interface RecruiterMetric {
  label: string;
  value: string;
  subtext: string;
  icon: string;
  highlightColor: string;
}
