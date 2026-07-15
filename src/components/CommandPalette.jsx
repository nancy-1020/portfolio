import React, { useState, useEffect, useRef } from 'react';
import { useThemeStore } from '../store/themeStore';
import { Search, Hash, Sparkles, Terminal, BookOpen, User, Phone, Check } from 'lucide-react';

const PALETTE_ITEMS = [
  // Sections
  { id: 'sec-about', name: 'Go to About Me', type: 'section', action: 'about', icon: User },
  { id: 'sec-projects', name: 'Go to Projects', type: 'section', action: 'projects', icon: Sparkles },
  { id: 'sec-experience', name: 'Go to Experience Timeline', type: 'section', action: 'experience', icon: Hash },
  { id: 'sec-skills', name: 'Go to Skills & Tech Stack', type: 'section', action: 'skills', icon: Terminal },
  { id: 'sec-blog', name: 'Go to Engineering Blog', type: 'section', action: 'blog', icon: BookOpen },
  { id: 'sec-contact', name: 'Go to Contact Details', type: 'section', action: 'contact', icon: Phone },
  
  // Themes
  { id: 'theme-minimal', name: 'Switch Theme to: Slate Minimal Dark', type: 'theme', action: 'minimal-dark', icon: Check },
  { id: 'theme-cyber', name: 'Switch Theme to: Cyberpunk Neon', type: 'theme', action: 'cyberpunk', icon: Check },
  { id: 'theme-matrix', name: 'Switch Theme to: Terminal Matrix', type: 'theme', action: 'terminal-matrix', icon: Check },
  { id: 'theme-nord', name: 'Switch Theme to: Nord Light', type: 'theme', action: 'nord-light', icon: Check },
];

export default function CommandPalette() {
  const { isPaletteOpen, setPaletteOpen, setTheme, theme } = useThemeStore();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const paletteRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen(!isPaletteOpen);
      }
      if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaletteOpen, setPaletteOpen]);

  useEffect(() => {
    if (isPaletteOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isPaletteOpen]);

  const filteredItems = PALETTE_ITEMS.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAction = (item) => {
    if (item.type === 'section') {
      const el = document.getElementById(item.action);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else if (item.type === 'theme') {
      setTheme(item.action);
    }
    setPaletteOpen(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleAction(filteredItems[selectedIndex]);
      }
    }
  };

  if (!isPaletteOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[999] flex items-start justify-center pt-24 px-4">
      <div 
        ref={paletteRef}
        onKeyDown={handleKeyDown}
        className="w-full max-w-xl glass-panel bg-primary-secondary border-border rounded-xl overflow-hidden shadow-2xl animate-fade-in"
      >
        <div className="flex items-center px-4 border-b border-border py-3">
          <Search className="w-5 h-5 text-text-muted mr-3" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a command or search..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
            className="w-full bg-transparent text-text border-none outline-none placeholder-text-muted text-lg font-sans"
          />
          <kbd className="px-2 py-0.5 text-xs bg-primary-card border border-border text-text-muted rounded shadow font-mono">
            ESC
          </kbd>
        </div>
        
        <div className="max-h-[300px] overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <div className="text-center py-6 text-text-muted text-sm font-sans">
              No results found for "{search}"
            </div>
          ) : (
            filteredItems.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === selectedIndex;
              const isActiveTheme = item.type === 'theme' && theme === item.action;
              return (
                <button
                  key={item.id}
                  onClick={() => handleAction(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-sm transition-all duration-150 ${
                    isSelected 
                      ? 'bg-accent text-white shadow-glow' 
                      : 'text-text-secondary hover:bg-primary-card'
                  }`}
                >
                  <div className="flex items-center">
                    <Icon className={`w-4 h-4 mr-3 ${isSelected ? 'text-white' : 'text-text-muted'}`} />
                    <span className="font-sans font-medium">{item.name}</span>
                  </div>
                  {item.type === 'theme' ? (
                    <span className={`text-xs px-2 py-0.5 rounded font-mono ${
                      isActiveTheme 
                        ? 'bg-accent-secondary/20 text-accent border border-accent/30' 
                        : 'text-text-muted'
                    }`}>
                      {isActiveTheme ? 'Active' : item.action}
                    </span>
                  ) : (
                    <span className="text-xs text-text-muted uppercase tracking-wider font-mono">
                      {item.type}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
        <div className="flex justify-between items-center px-4 py-2 border-t border-border bg-primary-card/50 text-xs text-text-muted font-sans">
          <span>Navigate with <kbd>↑</kbd> <kbd>↓</kbd> and <kbd>↵</kbd></span>
          <span>Close with ESC</span>
        </div>
      </div>
    </div>
  );
}
