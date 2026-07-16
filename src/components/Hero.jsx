import React, { useEffect, useRef } from 'react';
import { useThemeStore } from '../store/themeStore';
import { Mail, Play, Terminal, ArrowDown } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import nancyImg from '../assets/nancy.jpg';

export default function Hero() {
  const { toggleTerminal } = useThemeStore();
  const canvasRef = useRef(null);

  // Background Interactive Canvas System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(60, Math.floor(width / 20));

    // Get theme color
    const getAccentColor = () => {
      return getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#3b82f6';
    };

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = getAccentColor();
        ctx.globalAlpha = 0.35;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const mouse = { x: null, y: null, radius: 120 };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = getAccentColor();
            ctx.globalAlpha = (1 - dist / 100) * 0.15;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = getAccentColor();
            ctx.globalAlpha = (1 - dist / mouse.radius) * 0.2;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Canvas Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-bg z-0" />

      {/* CRT Scanline Overlay (visible in Terminal matrix theme only) */}
      <div className="crt-effects" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
          
          {/* Left Column: Bio & Info */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Badge Ticker */}
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-border bg-primary-card/50 backdrop-blur-md mb-6 animate-pulse-slow">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
              <span className="text-xs font-mono font-medium text-text-secondary">
                Open for 2026 SDE Internships / Roles
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight mb-4 text-text leading-none">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary drop-shadow">{`Nancy`}</span>
            </h1>

            {/* Role Headline */}
            <div className="text-sm sm:text-base font-mono text-text-secondary mb-6 leading-relaxed font-semibold flex flex-wrap gap-x-2 gap-y-1">
              <span>Software Engineer</span>
              <span className="text-accent">/</span>
              <span>Backend Developer</span>
              <span className="text-accent">/</span>
              <span>Python Developer</span>
              <span className="text-accent">/</span>
              <span>Java Developer</span>
            </div>

            {/* Professional brief */}
            <p className="text-sm sm:text-base text-text-muted mb-8 font-sans leading-relaxed max-w-xl">
              I build high-performance, secure backend services using <span className="text-text font-medium">Spring Boot</span> and <span className="text-text font-medium">Django</span>. Specializing in relational databases, REST APIs, and scalable AWS/Docker deployments.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8 w-full sm:w-auto">
              <button
                onClick={() => scrollToSection('projects')}
                className="px-6 py-3.5 rounded-xl bg-accent text-white font-sans font-bold hover:opacity-90 transition-all flex items-center justify-center space-x-2 shadow-glow group text-xs sm:text-sm shrink-0"
              >
                <span>Explore My Work</span>
                <Play className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
              
              <button
                onClick={() => scrollToSection('contact')}
                className="px-6 py-3.5 rounded-xl border border-border bg-primary-card/50 backdrop-blur text-text-secondary hover:text-text hover:border-text transition-all font-sans font-bold text-xs sm:text-sm shrink-0"
              >
                <span>Get in Touch</span>
              </button>

              <button
                onClick={toggleTerminal}
                className="px-5 py-3.5 rounded-xl border border-border/80 bg-primary-card/25 backdrop-blur font-mono text-[10px] sm:text-xs text-text-secondary hover:text-accent hover:border-accent transition-all flex items-center justify-center space-x-2 shrink-0"
              >
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>Launch CLI shell</span>
              </button>
            </div>

            {/* Social Badges */}
            <div className="flex items-center space-x-5 text-text-secondary">
              <a
                href="https://github.com/nancy-1020"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
                title="GitHub"
              >
                <Github className="w-5.5 h-5.5" />
              </a>
              <a
                href="https://www.linkedin.com/in/nancyparmar10/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-5.5 h-5.5" />
              </a>
              <a
                href="mailto:nancyparmar1006@gmail.com"
                className="hover:text-accent transition-colors"
                title="Email Nancy"
              >
                <Mail className="w-5.5 h-5.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Nancy's Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full mt-6 lg:mt-0">
            <div className="relative group max-w-[320px] w-full aspect-[4/5] rounded-3xl overflow-hidden glass-panel border border-border shadow-2xl p-3">
              
              {/* Background Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent-secondary rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
              
              {/* Cyberpunk corner brackets */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-accent/70 pointer-events-none" />
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-accent/70 pointer-events-none" />
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-accent/70 pointer-events-none" />
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-accent/70 pointer-events-none" />

              {/* Glowing Scanline overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/5 to-transparent -translate-y-full group-hover:translate-y-full transition-transform duration-[2.5s] ease-in-out pointer-events-none" />
              
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-primary-card">
                <img 
                  src={nancyImg}
                  alt="Nancy" 
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Asymmetric Overlay badge */}
                <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-lg bg-black/75 border border-[#00ff41]/20 font-mono text-[9px] text-[#00ff41] backdrop-blur-sm flex items-center space-x-1.5 select-none z-10">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-pulse"></span>
                  <span>STATUS: ACTIVE // GURUGRAM, IN</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Down arrow */}
      <div 
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer text-text-muted hover:text-accent animate-bounce z-10"
        title="Scroll Down"
      >
        <ArrowDown className="w-6 h-6" />
      </div>
    </section>
  );
}
