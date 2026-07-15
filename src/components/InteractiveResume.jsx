import React, { useState } from 'react';
import { Award, Briefcase, GraduationCap, Code2, Printer, MapPin, Mail, Phone, ExternalLink } from 'lucide-react';

const FILTERS = [
  { id: 'all', label: 'Show All' },
  { id: 'backend', label: 'Backend (Core)' },
  { id: 'cloud', label: 'DevOps & Cloud' },
  { id: 'lang', label: 'Languages' },
  { id: 'wins', label: 'Hackathons & Awards' },
];

export default function InteractiveResume() {
  const [filter, setFilter] = useState('all');

  const matches = (categories) => {
    if (filter === 'all') return true;
    return categories.includes(filter);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="interactive-resume" className="py-24 relative overflow-hidden bg-primary/40 border-t border-border no-print">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center space-x-2 text-accent font-mono text-sm mb-2">
              <Award className="w-4 h-4" />
              <span>06 / INTERACTIVE_RESUME</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
              Interactive Curriculum Vitae
            </h2>
            <div className="w-12 h-1 bg-accent mt-3 rounded-full"></div>
          </div>

          <a
            href="https://nancy-1020.github.io/download/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 px-5 py-2.5 text-xs font-mono font-bold uppercase rounded-xl bg-accent text-white shadow-glow hover:opacity-90 transition-all shrink-0"
          >
            <Printer className="w-4 h-4" />
            <span>Print / PDF Download</span>
          </a>
        </div>

        {/* Competence filtering chips */}
        <div className="flex flex-wrap gap-2 mb-10">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                filter === f.id
                  ? 'bg-accent border-accent text-white shadow-glow'
                  : 'bg-primary-card/50 border-border text-text-secondary hover:border-text hover:text-text'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Resume body */}
        <div className="glass-panel p-8 sm:p-12 rounded-2xl space-y-10 select-text">
          
          {/* Header block */}
          <div className="border-b border-border/60 pb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div>
              <h3 className="text-3xl font-display font-black text-text">Nancy</h3>
              <p className="text-sm font-mono text-accent font-bold mt-1">
                Software Engineer / Backend Developer
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-text-muted">
                <span className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1 text-accent" />India</span>
                <span>•</span>
                <span className="flex items-center"><Mail className="w-3.5 h-3.5 mr-1 text-accent" />nancyparmar1006@gmail.com</span>
                <span>•</span>
                <span className="flex items-center"><Phone className="w-3.5 h-3.5 mr-1 text-accent" />+91 83073 89802</span>
              </div>
            </div>
          </div>

          {/* Profile Overview */}
          <div className={`transition-all duration-300 ${matches(['backend']) ? 'opacity-100 scale-[1.01]' : 'opacity-40'}`}>
            <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-bold mb-3 flex items-center">
              <Code2 className="w-4 h-4 mr-2 text-accent" />
              <span>Professional Summary</span>
            </h4>
            <p className="text-sm text-text-secondary leading-relaxed font-sans">
              Computer Science undergraduate with experience in Java backend development using Spring Boot, Spring Security, Hibernate/JPA, MySQL, and RESTful APIs. Strong analytical and problem-solving skills with working knowledge of SQL, Python, and data analysis. Experienced in building scalable applications, extracting insights from data, and leveraging AI tools to improve productivity and decision-making.
            </p>
          </div>

          {/* Work History */}
          <div className={`transition-all duration-300 ${matches(['backend', 'cloud']) ? 'opacity-100 scale-[1.01]' : 'opacity-40'}`}>
            <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-bold mb-4 flex items-center">
              <Briefcase className="w-4 h-4 mr-2 text-accent" />
              <span>Professional Experience</span>
            </h4>
            <div className="border-l border-border pl-5 py-1">
              <div>
                <div className="flex justify-between items-start flex-col sm:flex-row gap-1">
                  <h5 className="text-sm font-bold text-text">Software Development Engineer (SDE) Intern</h5>
                  <span className="text-xs font-mono text-accent font-semibold">Jun 2025 – Jul 2025</span>
                </div>
                <p className="text-xs text-text-muted font-mono mt-0.5">Phoenix TechConsulting Pvt. Ltd.</p>
                <ul className="mt-3 space-y-1.5 text-xs text-text-secondary leading-relaxed list-disc pl-4 font-sans">
                  <li>Developed and tested REST APIs using Spring Boot and Django.</li>
                  <li>Integrated backend services with MySQL databases and implemented authentication mechanisms.</li>
                  <li>Contributed to backend feature development and debugging in a collaborative development environment.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Key Engineering Projects */}
          <div className={`transition-all duration-300 ${matches(['backend', 'cloud']) ? 'opacity-100 scale-[1.01]' : 'opacity-40'}`}>
            <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-bold mb-4 flex items-center">
              <Code2 className="w-4 h-4 mr-2 text-accent" />
              <span>Key Engineering Projects</span>
            </h4>
            <div className="space-y-6 border-l border-border pl-5 py-1">
              <div>
                <div className="flex justify-between items-start flex-col sm:flex-row gap-1">
                  <h5 className="text-sm font-bold text-text">AI Email Writing Assistant</h5>
                  <span className="text-xs font-mono text-accent font-semibold">Chrome Extension &amp; Spring Boot</span>
                </div>
                <p className="text-xs text-text-muted font-mono mt-0.5">Gemini API, REST APIs, JavaScript, Chrome Extension</p>
                <ul className="mt-3 space-y-1.5 text-xs text-text-secondary leading-relaxed list-disc pl-4 font-sans">
                  <li>Developed an AI-powered email writing assistant integrated with Gmail through a Chrome extension, enabling one-click generation of context-aware replies.</li>
                  <li>Built a Spring Boot backend exposing REST APIs to process email content and generate responses using the Gemini API.</li>
                  <li>Implemented multiple reply tones (Professional, Friendly, Casual) to generate personalized email drafts based on user preference.</li>
                  <li>Designed seamless browser-extension integration to inject AI-generated responses directly into Gmail's compose window, reducing manual drafting effort.</li>
                  <li>Implemented robust exception handling and API response validation to ensure reliable communication with external AI services.</li>
                </ul>
              </div>
              <div className="h-px bg-border/40 my-3"></div>
              <div>
                <div className="flex justify-between items-start flex-col sm:flex-row gap-1">
                  <h5 className="text-sm font-bold text-text">Food Delivery Platform Backend</h5>
                  <span className="text-xs font-mono text-accent font-semibold">Spring Boot &amp; AWS EC2/S3</span>
                </div>
                <p className="text-xs text-text-muted font-mono mt-0.5">Spring Security, Hibernate/JPA, MySQL, Razorpay Gateway</p>
                <ul className="mt-3 space-y-1.5 text-xs text-text-secondary leading-relaxed list-disc pl-4 font-sans">
                  <li>Developed 15+ backend REST services for cart operations, user profiles, and order lifecycle states.</li>
                  <li>Built secure role-based JWT authentication layers and designed relational database schemas.</li>
                  <li>Integrated Razorpay payment systems and deployed static configurations on AWS EC2/S3.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div className={`transition-all duration-300 ${matches(['all']) ? 'opacity-100' : 'opacity-40'}`}>
            <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-bold mb-4 flex items-center">
              <GraduationCap className="w-4 h-4 mr-2 text-accent" />
              <span>Education</span>
            </h4>
            <div className="space-y-4 border-l border-border pl-5">
              <div>
                <div className="flex justify-between items-start flex-col sm:flex-row gap-1">
                  <h5 className="text-sm font-bold text-text">B.Tech Computer Science Engineering</h5>
                  <span className="text-xs font-mono text-text-muted">2023 – 2027</span>
                </div>
                <p className="text-xs text-text-muted font-mono mt-0.5">Dronacharya College of Engineering | CGPA: 7.7</p>
              </div>
              <div>
                <div className="flex justify-between items-start flex-col sm:flex-row gap-1">
                  <h5 className="text-sm font-bold text-text">Class XII (Science)</h5>
                  <span className="text-xs font-mono text-text-muted">2023</span>
                </div>
                <p className="text-xs text-text-muted font-mono mt-0.5">Senior Schooling Certificate | Score: 75%</p>
              </div>
              <div>
                <div className="flex justify-between items-start flex-col sm:flex-row gap-1">
                  <h5 className="text-sm font-bold text-text">Class X</h5>
                  <span className="text-xs font-mono text-text-muted">2021</span>
                </div>
                <p className="text-xs text-text-muted font-mono mt-0.5">Secondary Schooling Certificate | Score: 100%</p>
              </div>
            </div>
          </div>

          {/* Key Competencies & Technologies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Tech Languages */}
            <div className={`transition-all duration-300 ${matches(['lang']) ? 'opacity-100 scale-[1.01]' : 'opacity-40'}`}>
              <h5 className="text-xs font-mono text-text-muted uppercase tracking-wider font-bold mb-3">Languages</h5>
              <div className="flex flex-wrap gap-1.5">
                {['Python', 'Java', 'C++', 'C', 'JavaScript'].map((l) => (
                  <span key={l} className="text-xs font-mono text-text bg-primary-card border border-border px-2 py-1 rounded">
                    {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Frameworks & databases */}
            <div className={`transition-all duration-300 ${matches(['backend']) ? 'opacity-100 scale-[1.01]' : 'opacity-40'}`}>
              <h5 className="text-xs font-mono text-text-muted uppercase tracking-wider font-bold mb-3">Frameworks &amp; DBs</h5>
              <div className="flex flex-wrap gap-1.5">
                {['Spring Boot', 'Spring Security', 'Hibernate', 'JPA', 'Django', 'Django REST Framework', 'React', 'MySQL', 'SQL', 'Gemini API', 'Chrome Ext.'].map((f) => (
                  <span key={f} className="text-xs font-mono text-text bg-primary-card border border-border px-2 py-1 rounded">
                    {f}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Achievements wins list */}
          <div className={`transition-all duration-300 ${matches(['wins']) ? 'opacity-100 scale-[1.01]' : 'opacity-40'}`}>
            <h4 className="text-xs font-mono text-text-muted uppercase tracking-wider font-bold mb-4 flex items-center">
              <Award className="w-4 h-4 mr-2 text-accent" />
              <span>Achievements &amp; Hackathons</span>
            </h4>
            <ul className="space-y-3.5 border-l border-border pl-5 list-disc pl-4 text-xs text-text-secondary leading-relaxed font-sans">
              <li>Solved 250+ LeetCode problems demonstrating algorithm logic.</li>
              <li><strong>1st Place</strong> – DevOlympus@DCE Hackathon (2025).</li>
              <li><strong>Top 10</strong> – MIH 3.0 Hackathon (2025).</li>
              <li>Shortlisted – Yukti Innovation Challenge (2025).</li>
              <li>Google Developer Groups DCE (GDG DCE) – Public Relations &amp; Graphics Team Member (2024-2025).</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
