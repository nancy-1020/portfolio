import React, { useState, useEffect, useRef } from 'react';
import { useThemeStore } from '../store/themeStore';
import { X, Play, RefreshCw, Terminal as TermIcon } from 'lucide-react';

export default function TerminalCLI() {
  const { 
    isTerminalOpen, 
    setTerminalOpen, 
    cliHistory, 
    addCliHistory, 
    clearCliHistory, 
    setTheme 
  } = useThemeStore();

  const [input, setInput] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [typedCommands, setTypedCommands] = useState([]);
  
  const terminalEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isTerminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isTerminalOpen]);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [cliHistory]);

  if (!isTerminalOpen) return null;

  const handleCommandSubmit = (e) => {
    e.preventDefault();
    const cmd = input.trim();
    if (!cmd) return;

    // Log typed command
    addCliHistory({ text: `$ ${cmd}`, type: 'input' });
    setTypedCommands((prev) => [...prev, cmd]);
    setHistoryIndex(-1);
    setInput('');

    // Process Command
    const tokens = cmd.toLowerCase().split(' ');
    const primaryCmd = tokens[0];
    const arg = tokens[1];

    switch (primaryCmd) {
      case 'help':
        addCliHistory({
          text: `Available Commands:
  about       - Brief biographical overview
  skills      - Stack matrix & language proficiency
  projects    - Highlighted codebases and case studies
  experience  - Milestones and internships timeline
  contact     - Social profiles & contact channels
  theme <id>  - Swap theme (minimal-dark, cyberpunk, terminal-matrix, nord-light)
  clear       - Wipe CLI scroll history
  exit        - Close the CLI window`,
          type: 'info'
        });
        break;

      case 'about':
        addCliHistory({
          text: 'Nancy is a Software Engineer specializing in high-security Java Spring Boot backend service design and Python Django APIs. Current academic CGPA: 7.7.',
          type: 'info'
        });
        break;

      case 'skills':
        addCliHistory({
          text: 'Backend: Spring Boot, Spring Security, Hibernate, JPA, Django, DRF, Gemini API\nLanguages: Python, Java, C++, C, JavaScript\nDatabases: MySQL, SQL, SQLite\nTools: Docker, AWS (EC2/S3), Git, Postman, Maven, Chrome Extensions',
          type: 'info'
        });
        break;

      case 'projects':
        addCliHistory({
          text: '1. Food Delivery platform backend (Spring Boot, Security, Hibernate, Razorpay, AWS)\n2. AI Email Writing Assistant (Chrome Extension, Spring Boot, Gemini API, REST APIs)\n3. Real-time chat & room management (Django REST, Python, SQLite)',
          type: 'info'
        });
        break;

      case 'experience':
        addCliHistory({
          text: 'SDE Intern at Phoenix TechConsulting Pvt. Ltd. (Jun 2025 - Jul 2025)\n- Developed REST APIs using Spring Boot and Django.\n- Configured JWT Authentication systems.\n- Integrated MySQL relational databases.',
          type: 'info'
        });
        break;

      case 'contact':
        addCliHistory({
          text: 'Email: nancyparmar1006@gmail.com\nPhone: +91 83073 89802\nLinkedIn: linkedin.com/in/nancyparmar10/\nGitHub: github.com/nancy-1020\nLeetCode: leetcode.com/u/nanc1020/',
          type: 'info'
        });
        break;

      case 'theme':
        if (!arg) {
          addCliHistory({ text: 'Error: Please specify theme name. Available: minimal-dark, cyberpunk, terminal-matrix, nord-light', type: 'error' });
        } else if (['minimal-dark', 'cyberpunk', 'terminal-matrix', 'nord-light'].includes(arg)) {
          setTheme(arg);
          addCliHistory({ text: `Theme successfully switched to "${arg}".`, type: 'success' });
        } else {
          addCliHistory({ text: `Error: Unknown theme "${arg}".`, type: 'error' });
        }
        break;

      case 'clear':
        clearCliHistory();
        break;

      case 'exit':
        setTerminalOpen(false);
        break;

      default:
        addCliHistory({ text: `Error: Command "${primaryCmd}" not recognized. Type "help" to list valid options.`, type: 'error' });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (typedCommands.length === 0) return;
      const nextIdx = historyIndex === -1 ? typedCommands.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIdx);
      setInput(typedCommands[nextIdx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;
      if (historyIndex === typedCommands.length - 1) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        const nextIdx = historyIndex + 1;
        setHistoryIndex(nextIdx);
        setInput(typedCommands[nextIdx] || '');
      }
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
      <div className="w-full max-w-3xl h-[450px] bg-[#050705] border border-[#00ff41]/35 rounded-xl overflow-hidden shadow-2xl flex flex-col font-mono text-xs text-[#00ff41]">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-neutral-900 border-b border-[#00ff41]/20 select-none">
          <div className="flex items-center space-x-2">
            <TermIcon className="w-4 h-4 text-[#00ff41]" />
            <span className="font-semibold text-[11px] text-neutral-300">nancy@dev: ~</span>
          </div>
          <button 
            onClick={() => setTerminalOpen(false)}
            className="p-1 rounded hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 select-text">
          {cliHistory.map((line, idx) => {
            let textColor = 'text-[#00ff41]';
            if (line.type === 'error') textColor = 'text-red-400';
            if (line.type === 'success') textColor = 'text-emerald-400';
            if (line.type === 'input') textColor = 'text-white';
            if (line.type === 'system') textColor = 'text-[#00ff41]/60';

            return (
              <div key={idx} className={`${textColor} whitespace-pre-wrap leading-relaxed`}>
                {line.text}
              </div>
            );
          })}
          <div ref={terminalEndRef} />
        </div>

        {/* Terminal Input */}
        <form 
          onSubmit={handleCommandSubmit}
          className="flex items-center px-4 py-2.5 bg-neutral-950 border-t border-[#00ff41]/20"
        >
          <span className="mr-2 text-white font-bold select-none">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help' to see commands..."
            className="flex-1 bg-transparent border-none outline-none text-white font-mono caret-[#00ff41] placeholder-[#006611]"
          />
        </form>

      </div>
    </div>
  );
}
