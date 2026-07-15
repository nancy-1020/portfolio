import React, { useState, useEffect } from 'react';
import { User, Clock, Award, BookOpen, GraduationCap, MapPin } from 'lucide-react';

export default function About() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      // Nancy is in India (GMT+5:30)
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-primary/40 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="mb-16">
          <div className="flex items-center space-x-2 text-accent font-mono text-sm mb-2">
            <User className="w-4 h-4" />
            <span>01 / ABOUT_ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight">
            Background &amp; Philosophy
          </h2>
          <div className="w-12 h-1 bg-accent mt-3 rounded-full"></div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Main Biography Card */}
          <div className="md:col-span-2 glass-panel p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-display font-bold text-accent mb-4">The Narrative</h3>
              <p className="text-text-secondary text-base leading-relaxed mb-6 font-sans">
                I am a final-year Computer Science undergraduate with a strong foundation in backend engineering. My technical journey centers around building highly secure and performant web services. I specialize in Java environments using <span className="text-text font-medium">Spring Boot</span> and <span className="text-text font-medium">Spring Security</span>, and Python ecosystems using <span className="text-text font-medium">Django / Django REST Framework</span>.
              </p>
              <p className="text-text-secondary text-base leading-relaxed font-sans">
                I love breaking down complex business requirements into modular REST APIs, designing clean relational database schemas, and orchestrating deployment layers. I'm highly active in the tech community and look forward to contributing to challenging engineering problems in collaborative environments.
              </p>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-border/60">
              <div>
                <span className="block text-2xl font-display font-extrabold text-text">CGPA</span>
                <span className="text-xs font-mono text-text-muted">7.7 / 10.0</span>
              </div>
              <div>
                <span className="block text-2xl font-display font-extrabold text-text">LeetCode</span>
                <span className="text-xs font-mono text-text-muted">250+ Solved</span>
              </div>
              <div>
                <span className="block text-2xl font-display font-extrabold text-text">Internships</span>
                <span className="text-xs font-mono text-text-muted">SDE Intern</span>
              </div>
              <div>
                <span className="block text-2xl font-display font-extrabold text-text">Hackathons</span>
                <span className="text-xs font-mono text-text-muted">Multiple Wins</span>
              </div>
            </div>
          </div>

          {/* Local Clock Widget Card */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between items-start">
            <div className="w-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-mono text-text-muted uppercase tracking-wider">Telemetry</h3>
                <Clock className="w-4 h-4 text-accent" />
              </div>
              <span className="text-xs font-mono text-text-muted flex items-center space-x-1 mb-2">
                <MapPin className="w-3.5 h-3.5 text-accent" />
                <span>Gurugram, India (GMT+5:30)</span>
              </span>
              <div className="text-3xl font-mono font-bold tracking-tight text-accent select-all py-3">
                {time || 'Loading...'}
              </div>
            </div>
            
            <div className="w-full mt-6 bg-accent/5 border border-accent/20 rounded-xl p-4">
              <div className="flex items-center space-x-2.5 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent animate-ping"></span>
                <span className="text-xs font-mono font-bold text-accent uppercase tracking-wider">Status: Available</span>
              </div>
              <p className="text-xs text-text-secondary font-sans leading-normal">
                Currently looking for 2026/2027 SDE backend roles, open-source projects, and collaborative research opportunities.
              </p>
            </div>
          </div>

          {/* Currently Card */}
          <div className="glass-panel p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-mono text-text-muted uppercase tracking-wider">Active Focus</h3>
                <BookOpen className="w-4 h-4 text-accent" />
              </div>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2"></span>
                  <div>
                    <span className="block text-sm font-bold text-text">Learning</span>
                    <span className="text-xs text-text-secondary">Distributed Systems, System Design, React frameworks</span>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2"></span>
                  <div>
                    <span className="block text-sm font-bold text-text">Building</span>
                    <span className="text-xs text-text-secondary">Razorpay integrations &amp; Spring Security boilerplates</span>
                  </div>
                </li>
              </ul>
            </div>
            
            <div className="mt-8 pt-4 border-t border-border/50 text-xs font-sans text-text-muted">
              Updated live from local telemetry context.
            </div>
          </div>

          {/* Education Summary Card */}
          <div className="md:col-span-2 glass-panel p-8 rounded-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-mono text-text-muted uppercase tracking-wider">Academic Timeline</h3>
                <GraduationCap className="w-5 h-5 text-accent" />
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-text">B.Tech in Computer Science Engineering</h4>
                    <span className="text-xs font-mono text-accent">2023 - 2027</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">Dronacharya College of Engineering | CGPA: 7.7</p>
                </div>
                <div className="h-px bg-border/40"></div>
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-text">Class XII (Science)</h4>
                    <span className="text-xs font-mono text-text-muted">2023</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">Senior Secondary Certificate Schooling | Score: 75%</p>
                </div>
                <div className="h-px bg-border/40"></div>
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-sm font-bold text-text">Class X</h4>
                    <span className="text-xs font-mono text-text-muted">2021</span>
                  </div>
                  <p className="text-xs text-text-secondary mt-0.5">High Schooling | Score: 100%</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
