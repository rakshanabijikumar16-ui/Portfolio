import { EducationItem, LanguageSkill, Project, RecruiterMetric, SkillCategory } from '../types';

export const CANDIDATE = {
  name: "B. Rakshana",
  title: "ECE & Systems Engineer Candidate",
  tagline: "Bridging Core Hardware Logic & Software Architecture",
  email: "rakshanabijikumar16@gmail.com",
  phone: "+91 8078795267",
  location: "Elappara, Idukki, Kerala, India",
  institution: "LBS Institute of Technology for Women (LBSITW), Poojapura",
  degree: "B.Tech in Electronics & Communication Engineering",
  currentYear: "2nd Year (Batch 2025 - 2029)",
  expectedGraduation: "2029",
  status: "Available for Summer / Fall 2025 Internships",
  cgpa: "9.23",
  boardScore: "98.4%",
  summary: "High-achieving 2nd Year ECE undergraduate at LBSITW Poojapura with a 9.23 CGPA and 98.4% 12th Board score. Demonstrates strong analytical rigor in Digital Electronics, Circuit Analysis, and algorithmic coding in Python and C. Multilingual communicator across 4 languages with an intense work ethic suited for hardware-software integration roles.",
};

export const RECRUITER_METRICS: RecruiterMetric[] = [
  {
    label: "Current B.Tech CGPA",
    value: "9.23",
    subtext: "LBSITW Poojapura • Top Tier",
    icon: "GraduationCap",
    highlightColor: "text-cyan-300",
  },
  {
    label: "12th Board Score",
    value: "98.4%",
    subtext: "St. Mary's HSS • State Distinction",
    icon: "Award",
    highlightColor: "text-blue-400",
  },
  {
    label: "Multilingual Edge",
    value: "4",
    subtext: "English, Malayalam, Tamil, Hindi",
    icon: "Languages",
    highlightColor: "text-emerald-400",
  },
  {
    label: "Exp. Graduation",
    value: "2029",
    subtext: "B.Tech ECE (4-Year Degree)",
    icon: "Calendar",
    highlightColor: "text-purple-400",
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: "LBS Institute of Technology for Women (LBSITW), Poojapura",
    degree: "B.Tech in Electronics & Communication Engineering",
    duration: "2025 — PRESENT (2nd Year)",
    status: "In Progress (Exp. June 2029)",
    score: "9.23 CGPA",
    scoreType: "CGPA",
    location: "Poojapura, Thiruvananthapuram, Kerala",
    highlights: [
      "Consistent Academic Excellence with 9.23 CGPA across foundational ECE courses.",
      "Active participant in technical workshops on Embedded Systems, Microcontrollers, and C programming.",
      "Developing practical competence in circuit diagnostics, logic synthesis, and digital system design."
    ],
    coursework: [
      "Digital Electronics & Logic Design",
      "Network & Circuit Analysis",
      "Signals & Systems Fundamentals",
      "Object Oriented Programming in Python",
      "Procedural C Programming & Data Structures",
      "Engineering Mathematics & Fourier Analysis"
    ]
  },
  {
    institution: "St. Mary's Higher Secondary School",
    degree: "Higher Secondary Education (12th Grade - Bio/Maths Stream)",
    duration: "COMPLETED 2023",
    status: "Graduated with High Distinction",
    score: "98.4%",
    scoreType: "Percentage",
    location: "Marykulam, Kerala",
    highlights: [
      "Achieved stellar 98.4% distinction score in Kerala State Higher Secondary Board Examinations.",
      "Ranked among top percentage percentile in Physics, Chemistry, and Mathematics.",
      "Awarded academic distinction for outstanding performance and problem-solving dedication."
    ],
    coursework: [
      "Advanced Physics (Electromagnetism & Semiconductor Physics)",
      "Mathematics (Calculus, Linear Algebra, Statistics)",
      "Chemistry (Electrochemistry & Physical Chemistry)",
      "English Literature & Composition"
    ]
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "proj-1",
    title: "Microcontroller ADC Noise Filter & Signal Conditioner",
    category: "Embedded C",
    shortDesc: "A lightweight C implementation of moving-average and exponential smoothing filters for noisy sensor inputs on 8/32-bit microcontrollers.",
    fullDesc: "Engineered a memory-efficient digital signal conditioning pipeline in C designed for resource-constrained microcontrollers. Filters analog potentiometer and temperature sensor noise in real-time with zero dynamic allocation.",
    highlights: [
      "Implemented integer-only fixed-point arithmetic for ultra-fast execution on low-cost MCUs.",
      "Reduced sensor jitter by 84% in simulated noisy environments.",
      "Written in compliance with ANSI C with low RAM footprint (<128 bytes)."
    ],
    techStack: ["C Language", "Embedded Systems", "ADC Filtering", "Signal Conditioning", "Bitwise Math"],
    status: "Completed Prototype",
    metrics: "84% Jitter Reduction • 128 Byte RAM Footprint",
    codeSnippet: `// Fixed-point Exponential Moving Average Filter in C
#include <stdint.h>

#define ALPHA_SHIFT 3 // Alpha = 1 / (2^3) = 0.125

uint16_t filter_adc_sample(uint16_t new_sample, uint16_t *filtered_state) {
    // New_State = State + Alpha * (New_Sample - State)
    int32_t diff = (int32_t)new_sample - (int32_t)(*filtered_state);
    *filtered_state = (uint16_t)((int32_t)(*filtered_state) + (diff >> ALPHA_SHIFT));
    return *filtered_state;
}`
  },
  {
    id: "proj-2",
    title: "Logic Gate Truth Table & Karnaugh Map Reducer",
    category: "Python Systems",
    shortDesc: "Python tool that accepts boolean logic equations, generates complete truth tables, and reduces boolean functions into minimized SOP forms.",
    fullDesc: "Created an interactive Python script that parses boolean algebra expressions, automatically builds truth tables for up to 4 variables, and provides step-by-step simplification using logical theorems.",
    highlights: [
      "Supports AND, OR, NOT, XOR, NAND, and NOR operations.",
      "Generates clean terminal and markdown truth tables.",
      "Designed as an educational tool for first and second year ECE peers."
    ],
    techStack: ["Python 3", "Boolean Algebra", "Digital Electronics", "CLI Tooling"],
    status: "Functional V1.2",
    metrics: "4-Var Reduction • Instantly Solves Truth Tables",
    codeSnippet: `# Python Boolean Logic Synthesizer
def generate_truth_table(variables, logic_fn):
    print(f"{' | '.join(variables)} | OUTPUT")
    print("-" * (len(variables) * 4 + 10))
    
    num_rows = 2 ** len(variables)
    for i in range(num_rows):
        inputs = [(i >> (len(variables) - 1 - j)) & 1 for j in range(len(variables))]
        env = dict(zip(variables, inputs))
        output = int(logic_fn(**env))
        print(f"{' | '.join(map(str, inputs))} |    {output}")

# Example: F(A, B, C) = (A AND B) OR NOT C
generate_truth_table(['A', 'B', 'C'], lambda A, B, C: (A and B) or (not C))`
  },
  {
    id: "proj-3",
    title: "Circuit Analysis Impedance & Mesh Currents Solver",
    category: "Digital Hardware",
    shortDesc: "An algorithmic numerical solver for AC/DC linear circuit mesh equations, computing node voltages and branch currents.",
    fullDesc: "Built a Python-assisted linear system solver for Kirchhoff's Voltage Law (KVL) matrix equations. Assists ECE students in rapidly checking complex AC impedance calculations.",
    highlights: [
      "Handles complex phasor calculations (Magnitude & Phase angle) for AC steady-state analysis.",
      "Solves 3x3 and 4x4 matrix equations using Cramer's rule / Gaussian elimination.",
      "Verifies circuit equilibrium and power conservation."
    ],
    techStack: ["Python", "Circuit Analysis", "KVL / KCL", "Complex Numbers", "Linear Algebra"],
    status: "Active Research Tool",
    metrics: "Accurate Phasor Matrix Solving",
    codeSnippet: `# AC Circuit Phasor Impedance Calculator
import cmath

def parallel_impedance(z1, z2):
    return (z1 * z2) / (z1 + z2)

# Resistor 50 ohms in series with Capacitor (10uF at 1kHz)
r = 50.0
xc = 1.0 / (2 * 3.14159 * 1000 * 10e-6)
z_total = complex(r, -xc)

mag, phase_rad = cmath.polar(z_total)
print(f"Total Impedance: {z_total.real:.2f} + {z_total.imag:.2f}j ohms")
print(f"Phasor Magnitude: {mag:.2f} ohms, Phase: {phase_rad * (180/3.14159):.2f}°")`
  },
  {
    id: "proj-4",
    title: "Multilingual ECE Technical Glossary & Flashcards Engine",
    category: "Academic",
    shortDesc: "A study engine translating complex ECE semiconductor & circuit terminology across English, Malayalam, Tamil, and Hindi.",
    fullDesc: "Leveraged multilingual fluency to curate a structured technical vocabulary bridge for ECE subjects. Helps bilingual engineering students grasp core hardware terms efficiently.",
    highlights: [
      "Curated 150+ core ECE engineering definitions.",
      "Mapped terminology across 4 regional and global languages.",
      "Demonstrates cross-lingual communication skills crucial for diverse engineering teams."
    ],
    techStack: ["React", "TypeScript", "Multilingual Data", "Education Tech"],
    status: "Integrated in Portfolio",
    metrics: "4 Languages Supported • 150+ Technical Terms"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & Software",
    iconName: "Code2",
    skills: [
      {
        name: "Python 3",
        level: 88,
        category: "Software",
        description: "Scripting, algorithm design, data manipulation, and circuit computation tools.",
        tags: ["Data Structures", "Math Tools", "OOP", "Automation"]
      },
      {
        name: "C Programming",
        level: 85,
        category: "Software",
        description: "Pointers, memory management, bitwise registers, structs, and embedded algorithms.",
        tags: ["Bit Manipulation", "Pointers", "Embedded Systems", "Memory Efficiency"]
      },
      {
        name: "Data Structures & Logic",
        level: 80,
        category: "Software",
        description: "Arrays, linked lists, stacks, queues, and logic search algorithms.",
        tags: ["Problem Solving", "Time Complexity", "Search & Sort"]
      }
    ]
  },
  {
    title: "Hardware & Electronics",
    iconName: "Cpu",
    skills: [
      {
        name: "Digital Electronics",
        level: 92,
        category: "Hardware",
        description: "Logic gates, flip-flops, multiplexers, counters, shift registers, K-Maps, and Boolean logic.",
        tags: ["Logic Minimization", "Combinational Circuits", "Sequential Circuits"]
      },
      {
        name: "Circuit Analysis",
        level: 90,
        category: "Hardware",
        description: "Kirchhoff's Laws (KVL/KCL), Thevenin/Norton theorems, AC steady state, node voltages.",
        tags: ["Network Theorems", "AC Phasors", "DC Circuit Solvers"]
      },
      {
        name: "Embedded Systems Fundamentals",
        level: 78,
        category: "Hardware",
        description: "Microcontroller basics, GPIO control, ADC conversion, interrupts, UART concepts.",
        tags: ["GPIO", "Timers", "Sensors", "Serial Protocols"]
      }
    ]
  },
  {
    title: "Communication & Soft Skills",
    iconName: "MessageSquare",
    skills: [
      {
        name: "Multilingual Communication",
        level: 95,
        category: "Soft Skills",
        description: "Proficient across 4 major languages, enabling seamless coordination in cross-functional teams.",
        tags: ["English", "Malayalam", "Tamil", "Hindi"]
      },
      {
        name: "Analytical Problem Solving",
        level: 94,
        category: "Soft Skills",
        description: "Top-tier academic discipline (98.4% 12th board score, 9.23 CGPA) applying rigorous logic to engineering.",
        tags: ["High Discipline", "Detailed Focused", "Rapid Learner"]
      },
      {
        name: "Technical Documentation",
        level: 85,
        category: "Soft Skills",
        description: "Clear presentation of circuit diagrams, state machine tables, and clean code documentation.",
        tags: ["Reports", "Diagramming", "Team Presentations"]
      }
    ]
  }
];

export const LANGUAGES_DATA: LanguageSkill[] = [
  {
    language: "English",
    proficiency: "Fluent",
    flagCode: "🇬🇧",
    description: "Primary medium of instruction in engineering coursework, technical writing, and professional discussions."
  },
  {
    language: "Malayalam",
    proficiency: "Native",
    flagCode: "🇮🇳",
    description: "Native tongue. Excellent verbal and written fluency for local team communication."
  },
  {
    language: "Tamil",
    proficiency: "Fluent",
    flagCode: "🇮🇳",
    description: "High conversational and professional fluency across southern regional interactions."
  },
  {
    language: "Hindi",
    proficiency: "Proficient",
    flagCode: "🇮🇳",
    description: "Strong working proficiency for pan-India cross-state collaboration."
  }
];

export const RECRUITER_FAQS = [
  {
    question: "Why should we hire B. Rakshana for a 2025/2026 ECE Internship?",
    answer: "B. Rakshana represents the top tier of student talent: 98.4% 12th Board Distinction and a 9.23 CGPA in B.Tech ECE. She combines hardware circuit intuition (Digital Electronics, KVL/KCL) with practical software skills in Python and C, backed by 4-language communication capability."
  },
  {
    question: "What specific roles is Rakshana looking for?",
    answer: "Embedded Systems Intern, Hardware/Firmware Engineering Intern, Digital Electronics Trainee, Systems Software Intern, or IoT Development Intern."
  },
  {
    question: "When is Rakshana available?",
    answer: "Available for Summer 2025, Fall 2025, or flexible internship blocks during her 2nd/3rd year B.Tech degree at LBSITW Poojapura."
  },
  {
    question: "Can Rakshana relocate or work remotely?",
    answer: "Yes! Open to remote, hybrid, or on-site internship opportunities across India."
  }
];
