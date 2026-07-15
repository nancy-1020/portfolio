import React, { useState, useEffect } from 'react';

const BOOT_LOGS = [
  'Initializing SDE core compiler...',
  'Mounting Spring Boot microservices...',
  'Configuring JPA database schemas...',
  'Spawning Django websocket routers...',
  'Injecting Gemini API credentials...',
  'Establishing secure local shell gateway...',
  'Nancy OS v1.0.0 ready.'
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentLogIdx, setCurrentLogIdx] = useState(0);
  const [fade, setFade] = useState(false);

  useEffect(() => {
    // Progress increment timer
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setFade(true);
          setTimeout(onComplete, 500); // trigger close after fade-out transition
          return 100;
        }
        // Random incremental steps
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(100, prev + step);
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    // Log index shifts based on progress
    const idx = Math.floor((progress / 100) * BOOT_LOGS.length);
    setCurrentLogIdx(Math.min(BOOT_LOGS.length - 1, idx));
  }, [progress]);

  return (
    <div className={`fixed inset-0 z-[10000] bg-[#0a0f1d] flex flex-col items-center justify-center transition-opacity duration-500 ease-out select-none ${
      fade ? 'opacity-0 pointer-events-none' : 'opacity-100'
    }`}>
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 grid-bg opacity-[0.08]" />

      <div className="w-full max-w-sm px-6 relative z-10 flex flex-col items-center text-center">
        
        {/* Pulsing Glowing Logo */}
        <div className="font-mono text-2xl font-black text-accent tracking-widest mb-6 animate-pulse select-none">
          &lt;<span className="text-white">Nancy</span> /&gt;
        </div>

        {/* Outer progress shell */}
        <div className="w-full h-1 bg-slate-900 border border-slate-800 rounded-full overflow-hidden mb-4 relative shadow-inner">
          {/* Inner loading bar */}
          <div 
            className="h-full bg-gradient-to-r from-accent to-accent-secondary rounded-full transition-all duration-100 ease-out shadow-[0_0_12px_var(--color-accent)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Metrics Counter */}
        <div className="flex justify-between items-center w-full text-[10px] font-mono text-text-muted mb-8">
          <span>SYSTEM_INIT</span>
          <span className="text-accent font-bold">{progress}%</span>
        </div>

        {/* CLI status logs console */}
        <div className="w-full h-16 bg-slate-950/80 rounded-xl border border-slate-900/60 p-4 text-left font-mono text-[9px] text-[#00ff41]/85 shadow-lg select-text overflow-hidden">
          <div className="flex items-center space-x-1.5 mb-1 opacity-45">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41]"></span>
            <span>OS Console logs:</span>
          </div>
          <div className="animate-pulse">
            &gt; {BOOT_LOGS[currentLogIdx]}
          </div>
        </div>

      </div>

    </div>
  );
}
