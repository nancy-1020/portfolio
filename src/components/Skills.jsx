import React from 'react';
import { Terminal, Code, Database, Server, Settings, Cpu } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    title: 'Languages',
    icon: Code,
    skills: [
      { name: 'Python', level: 'Advanced' },
      { name: 'Java', level: 'Advanced' },
      { name: 'C++', level: 'Intermediate' },
      { name: 'C', level: 'Intermediate' },
      { name: 'JavaScript', level: 'Intermediate' },
    ]
  },
  {
    title: 'Frameworks & Web Services',
    icon: Server,
    skills: [
      { name: 'Spring Boot', level: 'Advanced' },
      { name: 'Spring Security', level: 'Advanced' },
      { name: 'Hibernate', level: 'Advanced' },
      { name: 'JPA', level: 'Advanced' },
      { name: 'Django', level: 'Intermediate' },
      { name: 'Django REST Framework', level: 'Advanced' },
      { name: 'React', level: 'Intermediate' },
      { name: 'REST APIs', level: 'Advanced' },
      { name: 'Gemini API', level: 'Intermediate' }
    ]
  },
  {
    title: 'Databases',
    icon: Database,
    skills: [
      { name: 'MySQL', level: 'Advanced' },
      { name: 'SQL', level: 'Advanced' },
      { name: 'SQLite', level: 'Intermediate' }
    ]
  },
  {
    title: 'Cloud & Infrastructure',
    icon: Cpu,
    skills: [
      { name: 'AWS (EC2, S3)', level: 'Intermediate' },
      { name: 'Docker', level: 'Intermediate' },
      { name: 'Railway', level: 'Intermediate' },
    ]
  },
  {
    title: 'Tools & Workflows',
    icon: Settings,
    skills: [
      { name: 'Git', level: 'Advanced' },
      { name: 'GitHub', level: 'Advanced' },
      { name: 'Maven', level: 'Advanced' },
      { name: 'Postman', level: 'Advanced' },
      { name: 'Chrome Extensions', level: 'Intermediate' },
      { name: 'Agile/Scrum', level: 'Intermediate' }
    ]
  },
  {
    title: 'Core Fundamentals',
    icon: Terminal,
    skills: [
      { name: 'Data Structures & Algorithms', level: 'Advanced' },
      { name: 'Object-Oriented Programming', level: 'Advanced' },
      { name: 'DBMS', level: 'Advanced' },
      { name: 'Operating Systems', level: 'Intermediate' },
      { name: 'Computer Networks', level: 'Intermediate' }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-primary/20 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 text-accent font-mono text-sm mb-2">
            <Terminal className="w-4 h-4" />
            <span>02 / SKILL_MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Technical Competencies
          </h2>
          <div className="w-12 h-1 bg-accent mt-3 rounded-full"></div>
        </div>

        {/* Categories Bento Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const Icon = category.icon;
            return (
              <div 
                key={category.title}
                className="glass-panel p-6 rounded-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-display font-bold text-text">{category.title}</h3>
                  </div>
                  
                  <div className="flex flex-wrap gap-2.5">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group relative px-3 py-1.5 rounded-lg border border-border bg-primary-card/45 hover:border-accent hover:bg-accent/5 transition-all duration-200 cursor-default"
                      >
                        <span className="text-xs font-mono text-text-secondary group-hover:text-accent font-semibold transition-colors">
                          {skill.name}
                        </span>
                        
                        {/* Tooltip containing skill level */}
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 text-[10px] font-mono text-white bg-slate-900 border border-slate-800 rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-150 shadow z-20 whitespace-nowrap">
                          {skill.level} Proficiency
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
