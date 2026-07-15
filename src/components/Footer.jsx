import React, { useEffect, useState } from 'react';
import { Mail, Sparkles, Terminal } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { useThemeStore } from '../store/themeStore';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 
  'ArrowDown', 'ArrowDown', 
  'ArrowLeft', 'ArrowRight', 
  'ArrowLeft', 'ArrowRight', 
  'b', 'a'
];

export default function Footer() {
  const { toggleTerminal } = useThemeStore();
  const [konamiProgress, setKonamiProgress] = useState(0);
  const [easterEggUnlocked, setEasterEggUnlocked] = useState(false);

  // Keyboard Easter Egg: Konami Code
  useEffect(() => {
    const handleKeyDown = (e) => {
      const targetKey = KONAMI_CODE[konamiProgress];
      
      if (e.key === targetKey) {
        const nextProgress = konamiProgress + 1;
        setKonamiProgress(nextProgress);
        
        if (nextProgress === KONAMI_CODE.length) {
          setEasterEggUnlocked(true);
          setKonamiProgress(0);
          // Auto trigger terminal
          toggleTerminal();
          setTimeout(() => setEasterEggUnlocked(false), 5000);
        }
      } else {
        // Reset progress on wrong key, except if pressing the first key again
        setKonamiProgress(e.key === KONAMI_CODE[0] ? 1 : 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiProgress, toggleTerminal]);

  // Console Easter Egg
  useEffect(() => {
    console.log(
      "%cHey curious developer! 🚀", 
      "color: #00ff41; font-size: 20px; font-weight: bold; font-family: monospace; text-shadow: 0 0 10px rgba(0,255,65,0.4)"
    );
    console.log(
      "%cType the classic Konami Code (↑ ↑ ↓ ↓ ← → ← → B A) on your keyboard to trigger the hidden CLI shell!", 
      "color: #cbd5e1; font-size: 12px; font-family: sans-serif;"
    );
  }, []);

  return (
    <footer className="relative bg-primary border-t border-border py-12 px-4 no-print overflow-hidden">
      
      {/* Easter Egg Overlay Alert */}
      {easterEggUnlocked && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[1000] p-4 rounded-xl border border-accent bg-[#050705] text-[#00ff41] font-mono text-xs shadow-glow animate-bounce">
          <span className="font-bold flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-accent animate-spin" />
            <span>CHEAT CODE UNLOCKED! Launching developer OS shell...</span>
          </span>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left copyright details */}
        <div className="text-center md:text-left space-y-1.5 font-sans">
          <p className="text-sm font-semibold text-text">
            © 2026 Nancy. All rights reserved.
          </p>
          <p className="text-xs text-text-muted">
            Designed and engineered from scratch. Static host distribution optimized.
          </p>
        </div>

        {/* Center Tech Credit */}
        <div className="text-center text-[10px] font-mono text-text-muted py-2 px-4 bg-primary-card/50 border border-border rounded-lg flex items-center space-x-2 max-w-sm">
          <Terminal className="w-3.5 h-3.5 text-accent" />
          <span>Built with React + Vite + Tailwind + Zustand + Motion</span>
        </div>

        {/* Right social indicators */}
        <div className="flex items-center space-x-4 text-text-secondary">
          <a
            href="https://github.com/nancy-1020"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:text-accent hover:bg-primary-card transition-all"
            title="GitHub"
          >
            <Github className="w-4.5 h-4.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/nancyparmar10/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:text-accent hover:bg-primary-card transition-all"
            title="LinkedIn"
          >
            <Linkedin className="w-4.5 h-4.5" />
          </a>
          <a
            href="mailto:nancyparmar1006@gmail.com"
            className="p-2 rounded-lg hover:text-accent hover:bg-primary-card transition-all"
            title="Email Nancy"
          >
            <Mail className="w-4.5 h-4.5" />
          </a>
        </div>

      </div>
    </footer>
  );
}
