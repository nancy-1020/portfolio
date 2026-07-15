import React, { useState, useEffect } from 'react';
import { useThemeStore } from '../store/themeStore';
import { Terminal, Command, Palette, Menu, X, Download } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#blog', label: 'Journal' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const { theme, setTheme, toggleTerminal, togglePalette, activeSection } = useThemeStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-[90] transition-all duration-300 ${
        scrolled 
          ? 'bg-primary/80 backdrop-blur-md border-b border-border shadow-premium py-3' 
          : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center space-x-2 group">
            <span className="font-mono text-xl font-bold tracking-tight text-accent flex items-center">
              &lt;
              <span className="text-text group-hover:text-accent transition-colors duration-200">Nancy</span>
              &nbsp;/&gt;
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-sm font-sans font-medium transition-colors duration-200 hover:text-accent ${
                    activeSection === link.href.substring(1) 
                      ? 'text-accent border-b-2 border-accent pb-1' 
                      : 'text-text-secondary'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Utility buttons */}
            <div className="flex items-center space-x-3 border-l border-border pl-6">
              {/* Command Palette Trigger */}
              <button
                onClick={togglePalette}
                title="Command Palette (Ctrl+K)"
                className="p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-primary-card transition-all"
                aria-label="Open Command Palette"
              >
                <Command className="w-4.5 h-4.5" />
              </button>

              {/* Terminal Trigger */}
              <button
                onClick={toggleTerminal}
                title="Open Interactive CLI"
                className="p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-primary-card transition-all"
                aria-label="Open CLI Terminal"
              >
                <Terminal className="w-4.5 h-4.5" />
              </button>

              {/* Theme Dropdown Selector */}
              <div className="relative group">
                <button
                  title="Switch Theme"
                  className="p-2 rounded-lg text-text-secondary hover:text-accent hover:bg-primary-card transition-all flex items-center"
                  aria-label="Change Theme"
                >
                  <Palette className="w-4.5 h-4.5" />
                </button>
                
                {/* Themes Dropdown */}
                <div className="absolute right-0 mt-2 w-48 rounded-xl glass-panel bg-primary border-border shadow-xl opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-200 p-2">
                  <div className="text-[10px] text-text-muted font-mono uppercase tracking-wider px-2 py-1">
                    Select Palette
                  </div>
                  {[
                    { id: 'minimal-dark', label: 'Slate Dark (Core)' },
                    { id: 'cyberpunk', label: 'Cyberpunk Neon' },
                    { id: 'terminal-matrix', label: 'Terminal Matrix' },
                    { id: 'nord-light', label: 'Nord Light' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-sans font-medium flex items-center justify-between ${
                        theme === t.id 
                          ? 'bg-accent/15 text-accent border border-accent/20' 
                          : 'text-text-secondary hover:bg-primary-card hover:text-text'
                      }`}
                    >
                      {t.label}
                      {theme === t.id && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Print / Download Resume */}
              <a
                href="https://nancy-1020.github.io/download/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-mono font-semibold rounded-lg bg-accent text-white hover:opacity-90 shadow-glow transition-all"
                title="Download / Print interactive Resume"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={togglePalette}
              className="p-1.5 rounded-lg text-text-secondary hover:text-accent hover:bg-primary-card"
              aria-label="Open Command Palette"
            >
              <Command className="w-4 h-4" />
            </button>
            <button
              onClick={toggleTerminal}
              className="p-1.5 rounded-lg text-text-secondary hover:text-accent hover:bg-primary-card"
              aria-label="Open CLI Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-text hover:text-accent"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`fixed inset-0 top-[60px] w-full bg-primary z-80 md:hidden transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="px-6 py-8 flex flex-col space-y-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`text-lg font-sans font-semibold transition-colors ${
                  activeSection === link.href.substring(1) ? 'text-accent' : 'text-text-secondary'
                }`}
              >
                {link.label}
              </a>
            ))}

            <div className="h-px bg-border my-2"></div>
            
            {/* Theme selector in mobile */}
            <div className="flex flex-col space-y-2">
              <span className="text-xs font-mono text-text-muted uppercase tracking-wider">Themes</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'minimal-dark', label: 'Slate Dark' },
                  { id: 'cyberpunk', label: 'Cyberpunk' },
                  { id: 'terminal-matrix', label: 'Matrix' },
                  { id: 'nord-light', label: 'Nord Light' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border text-center transition-all ${
                      theme === t.id 
                        ? 'border-accent text-accent bg-accent/10' 
                        : 'border-border text-text-secondary hover:border-text'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Resume button mobile */}
            <a
              href="https://nancy-1020.github.io/download/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-lg bg-accent text-white font-mono font-semibold shadow-glow"
            >
              <Download className="w-4 h-4" />
              <span>Download A4 Resume</span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
