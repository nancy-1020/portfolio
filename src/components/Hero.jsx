import React, { useEffect, useRef } from 'react';
import { useThemeStore } from '../store/themeStore';
import { Mail, Play, Terminal, ArrowDown } from 'lucide-react';
import { Github, Linkedin } from './Icons';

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

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center sm:px-6 lg:px-8">
        {/* Badge Ticker */}
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-border bg-primary-card/50 backdrop-blur-md mb-6 animate-pulse-slow">
          <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
          <span className="text-xs font-mono font-medium text-text-secondary">
            Open for 2026 SDE Internships / Roles
          </span>
        </div>

        {/* Title */}
        <h1 className="text-5xl sm:text-7xl font-display font-extrabold tracking-tight mb-4">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-secondary drop-shadow">{`Nancy`}</span>
        </h1>

        {/* Role Headline */}
        <h2 className="text-lg sm:text-2xl font-mono text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed font-semibold">
          Software Engineer
          <span className="mx-2 text-accent">/</span>
          Backend Developer
          <span className="mx-2 text-accent">/</span>
          Python Developer
          <span className="mx-2 text-accent">/</span>
          Java Developer
        </h2>

        {/* Professional brief */}
        <p className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto mb-10 font-sans leading-relaxed">
          I build high-performance, secure backend services using <span className="text-text">Spring Boot</span> and <span className="text-text">Django</span>. Specializing in relational databases, REST APIs, and scalable AWS/Docker deployments.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-accent text-white font-sans font-bold hover:opacity-90 transition-all flex items-center justify-center space-x-2 shadow-glow group"
          >
            <span>Explore My Work</span>
            <Play className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-border bg-primary-card/50 backdrop-blur text-text-secondary hover:text-text hover:border-text transition-all font-sans font-bold flex items-center justify-center space-x-2"
          >
            <span>Get in Touch</span>
          </button>

          <button
            onClick={toggleTerminal}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl border border-border/80 bg-primary-card/25 backdrop-blur font-mono text-xs text-text-secondary hover:text-accent hover:border-accent transition-all flex items-center justify-center space-x-2"
          >
            <Terminal className="w-4 h-4 text-accent" />
            <span>Launch CLI shell</span>
          </button>
        </div>

        {/* Social Badges */}
        <div className="flex items-center justify-center space-x-6 text-text-secondary">
          <a
            href="https://github.com/nancy-1020"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
            title="GitHub"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/nancyparmar10/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="mailto:nancyparmar1006@gmail.com"
            className="hover:text-accent transition-colors"
            title="Email Nancy"
          >
            <Mail className="w-6 h-6" />
          </a>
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
