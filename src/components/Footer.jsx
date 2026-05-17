import React from 'react';

export const Footer = () => {
  // Smooth scroll helper to return to the absolute top of the screen safely
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white border-t border-zinc-900 font-mono relative overflow-hidden">
      
      {/* Decorative Top Glow Line */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-green-500/50 to-transparent"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          {/* Column 1: Core System Information */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <h3 className="text-sm font-black tracking-widest text-zinc-100 uppercase">
                N1NJA-404 // SYS
              </h3>
            </div>
            <p className="text-xs text-zinc-500 max-w-xs leading-normal">
              Ultimate fair-play terminal for authentic survival competitors. Designed for pristine mechanical execution.
            </p>
          </div>

          {/* Column 2: Quick Operations / Workable Links */}
          <div className="flex flex-col items-center gap-3">
            <h4 className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase">
              // Matrix.Nav
            </h4>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
              <button 
                onClick={scrollToTop}
                className="hover:text-green-400 transition-colors duration-200"
              >
                Top^
              </button>
              <a 
                href="#projects" 
                className="hover:text-emerald-400 transition-colors duration-200"
              >
                Squad.Reg
              </a>
              <a 
                href="#contact" 
                className="hover:text-lime-400 transition-colors duration-200"
              >
                Contact.sys
              </a>
            </div>
          </div>

          {/* Column 3: Terminal Security Integrity Status */}
          <div className="flex flex-col items-center md:items-end gap-2">
            <span className="text-[10px] font-bold text-red-500/80 bg-red-950/20 border border-red-900/30 px-2 py-0.5 rounded uppercase tracking-widest">
              Anti-Cheat Active
            </span>
            <p className="text-[11px] text-zinc-600 text-center md:text-right">
              Ping Status: <span className="text-green-500 font-bold">Stable</span> // Latency: 14ms
            </p>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Declarations */}
        <div className="mt-12 pt-6 border-t border-zinc-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-zinc-600 uppercase tracking-widest">
          <p>
            &copy; {new Date().getFullYear()} N1NJA-404. All rights secured.
          </p>
          <p className="text-zinc-700">
            Engine Version: v2.0.26 // Pure Skill Only
          </p>
        </div>

      </div>
    </footer>
  );
};