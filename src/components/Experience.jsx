import React, { useState, useEffect, useRef } from 'react';
import { Briefcase, Calendar, Award, ChevronDown, ChevronUp } from 'lucide-react';

const TIMELINE_DATA = [
  {
    id: 'exp-1',
    type: 'experience',
    title: 'Software Development Engineer (SDE) Intern',
    organization: 'Phoenix TechConsulting Pvt. Ltd.',
    duration: 'Jun 2025 - Jul 2025',
    details: [
      'Developed and tested robust RESTful APIs using Java / Spring Boot and Python / Django framework environments.',
      'Integrated enterprise backend micro-services with MySQL databases and implemented authentication architectures (JWT and session filters).',
      'Contributed directly to API bug resolution and feature additions in a collaborative Git-driven developer environment.'
    ]
  },
  {
    id: 'ach-1',
    type: 'achievement',
    title: '1st Place – DevOlympus@DCE Hackathon',
    organization: 'DevOlympus Hackathon Team',
    duration: '2025',
    details: [
      'Pitched and implemented a custom tech solution addressing immediate local needs under 36 hours.',
      'Designed the backend services workflow and database relationships using Django REST Framework and Python.'
    ]
  },
  {
    id: 'ach-2',
    type: 'achievement',
    title: 'Top 10 – MIH 3.0 Hackathon',
    duration: '2025',
    organization: 'Hackathon Board',
    details: [
      'Qualified for final round presentations amongst hundreds of competitive team submissions.',
      'Built a Java REST service prototype integrating external location mapping and routing APIs.'
    ]
  },
  {
    id: 'ach-3',
    type: 'achievement',
    title: 'Shortlisted – Yukti Innovation Challenge',
    duration: '2025',
    organization: 'Yukti Committee',
    details: [
      'Recognized for innovative engineering design and structural deployment model proposals.'
    ]
  },
  {
    id: 'ach-4',
    type: 'community',
    title: 'PR & Graphic Team Member – GDG DCE',
    duration: '2024 - 2025',
    organization: 'Google Developer Groups DCE Chapter',
    details: [
      'Designed marketing visuals and coordinated public relations campaigns for GDG community tech talks.',
      'Collaborated with student developers to manage tech event registrations and promote code learning initiatives.'
    ]
  }
];

export default function Experience() {
  const [expanded, setExpanded] = useState({});
  const [lineHeight, setLineHeight] = useState(0);
  const containerRef = useRef(null);

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate how much of the timeline container has entered the screen
      const totalHeight = rect.height;
      const visibleTop = Math.max(0, windowHeight / 2 - rect.top);
      const percentage = Math.min(100, Math.max(0, (visibleTop / totalHeight) * 100));
      
      setLineHeight(percentage);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-primary/20 border-t border-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 text-accent font-mono text-sm mb-2">
            <Briefcase className="w-4 h-4" />
            <span>04 / CAREER_MILESTONES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Work Experience &amp; Achievements
          </h2>
          <div className="w-12 h-1 bg-accent mt-3 rounded-full"></div>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative pl-6 sm:pl-10 space-y-12">
          
          {/* Scroll Drawing Vertical Line */}
          <div className="absolute left-3.5 sm:left-[38px] top-4 bottom-4 w-[2px] bg-border/50">
            <div 
              className="w-full bg-accent transition-all duration-300 origin-top shadow-glow"
              style={{ height: `${lineHeight}%` }}
            ></div>
          </div>

          {TIMELINE_DATA.map((item) => {
            const isExpanded = !!expanded[item.id];
            const isWork = item.type === 'experience';
            return (
              <div 
                key={item.id}
                className="relative group transition-all duration-200"
              >
                {/* Connector Dot */}
                <div className={`absolute -left-[31px] sm:-left-[45px] top-1.5 w-4 h-4 rounded-full border-2 bg-primary z-10 transition-colors duration-300 ${
                  isWork 
                    ? 'border-accent group-hover:bg-accent' 
                    : 'border-accent-secondary group-hover:bg-accent-secondary'
                }`}></div>

                {/* Card Container */}
                <div 
                  className={`glass-panel p-6 rounded-xl cursor-pointer ${
                    isExpanded ? 'border-accent/40 shadow-glow' : ''
                  }`}
                  onClick={() => toggleExpand(item.id)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                        isWork ? 'bg-accent/15 text-accent border border-accent/25' : 'bg-accent-secondary/15 text-accent-secondary border border-accent-secondary/25'
                      }`}>
                        {item.type}
                      </span>
                      <h3 className="text-base sm:text-lg font-display font-bold text-text mt-2">
                        {item.title}
                      </h3>
                      <p className="text-xs text-text-secondary font-medium font-sans">
                        {item.organization}
                      </p>
                    </div>
                    
                    <span className="text-xs font-mono text-text-muted flex items-center shrink-0">
                      <Calendar className="w-3.5 h-3.5 mr-1 text-accent" />
                      {item.duration}
                    </span>
                  </div>

                  {/* Expandable Bullet points details */}
                  <div className={`transition-all duration-300 overflow-hidden ${
                    isExpanded ? 'max-h-[300px] mt-4 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <ul className="space-y-2 border-t border-border/40 pt-4">
                      {item.details.map((detail, idx) => (
                        <li key={idx} className="flex items-start text-xs text-text-secondary font-sans leading-relaxed">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent mr-3 mt-1.5 shrink-0"></span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[10px] font-mono text-text-muted">
                    <span>Click to {isExpanded ? 'collapse' : 'expand details'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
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
