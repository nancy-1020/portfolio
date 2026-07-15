import React, { useEffect, useState } from 'react';
import { useThemeStore } from './store/themeStore';

// Layout Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Blog from './components/Blog';
import InteractiveResume from './components/InteractiveResume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';

// Dialog / Overlay Components
import CommandPalette from './components/CommandPalette';
import TerminalCLI from './components/TerminalCLI';
import AIAssistant from './components/AIAssistant';

export default function App() {
  const { initTheme, setActiveSection } = useThemeStore();
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorHovering, setCursorHovering] = useState(false);

  // Initialize theme from storage
  useEffect(() => {
    initTheme();
  }, [initTheme]);

  // Custom cursor position tracker
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e) => {
      // Scale cursor when hovering clickable items
      const target = e.target;
      const isClickable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer');
      
      setCursorHovering(!!isClickable);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Section scroll-spy observer
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'experience', 'blog', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the focal center
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, [setActiveSection]);

  return (
    <div className="relative min-h-screen">
      {/* Custom Cursor Elements (hidden on touch devices) */}
      <div 
        className={`custom-cursor hidden md:block`}
        style={{ 
          left: `${mousePosition.x}px`, 
          top: `${mousePosition.y}px`,
          transform: `translate(-50%, -50%) scale(${cursorHovering ? 1.8 : 1})`,
          backgroundColor: cursorHovering ? 'var(--color-accent)' : 'transparent',
          opacity: cursorHovering ? 0.25 : 1
        }}
      />
      <div 
        className="custom-cursor-dot hidden md:block"
        style={{ 
          left: `${mousePosition.x}px`, 
          top: `${mousePosition.y}px`
        }}
      />

      {/* Core Layout */}
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Blog />
        <InteractiveResume />
        <Contact />
      </main>
      
      <Footer />

      {/* Overlays / Modals */}
      <CommandPalette />
      <TerminalCLI />
      <AIAssistant />

      {/* Loading Boot Screen */}
      {loading && <Loader onComplete={() => setLoading(false)} />}
    </div>
  );
}
