import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenDemoModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenDemoModal }) => {
  return (
    <header className="fixed top-2 sm:top-4 left-0 right-0 z-50 px-2 sm:px-6 flex justify-center pointer-events-none">
      <div className="pointer-events-auto w-full max-w-6xl rounded-full bg-[#0B0D10]/90 backdrop-blur-2xl border border-[#22262D] px-3 sm:px-6 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex items-center justify-between gap-2 sm:gap-6 transition-all hover:border-[#38bdf8]/30">
        
        {/* Left: 3D Chrome Metallic TRESLE8 Logo */}
        <a href="#hero" className="flex items-center gap-2 group shrink-0 select-none">
          <img
            src="/logo-transparent.png?v=10"
            alt="TRESLE8 Enterprise"
            className="h-[36px] sm:h-[40px] w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_2px_10px_rgba(255,255,255,0.22)]"
          />
        </a>

        {/* Center: Sleek Menu Items */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-[11px] lg:text-xs font-semibold tracking-wide text-slate-300 uppercase whitespace-nowrap">
          <a
            href="#summary"
            className="hover:text-white transition-colors"
          >
            Architecture
          </a>
          <a
            href="#dashboard-showcase"
            className="hover:text-[#00F2FE] transition-colors flex items-center gap-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E93] animate-pulse"></span>
            Dashboard OS
          </a>
          <a
            href="#agentic-workflows"
            className="hover:text-[#38bdf8] transition-colors flex items-center gap-1.5 text-slate-200"
          >
            <Sparkles className="w-3 h-3 text-[#38bdf8]" />
            Agentic Workflows
          </a>
          <a
            href="#modules"
            className="hover:text-white transition-colors"
          >
            Modules
          </a>
          <a
            href="#connectors"
            className="hover:text-white transition-colors"
          >
            Connectors
          </a>
          <a
            href="#access"
            className="hover:text-white transition-colors"
          >
            Access
          </a>
        </nav>

        {/* Right: Tactile 3D Action Button */}
        <div className="shrink-0">
          <button
            onClick={onOpenDemoModal}
            className="btn-3d-white text-[11px] sm:text-xs font-bold px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <span>Request Access</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-black" />
          </button>
        </div>

      </div>
    </header>
  );
};

