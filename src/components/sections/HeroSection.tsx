import React from 'react';
import { ArrowDown } from 'lucide-react';

interface HeroSectionProps {
  onOpenDemoModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemoModal }) => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between px-6 sm:px-12 pt-36 pb-16 pointer-events-none">
      
      {/* Main Cypher Headline */}
      <div className="max-w-4xl z-10 pointer-events-auto space-y-6">
        
        <div className="text-xs font-mono tracking-widest text-cyan-400 font-bold uppercase">
          ////// TRESLE8 ENTERPRISE OS · V1.0
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-white leading-[1.02] font-heading">
          The Molecular <br />
          <span className="text-gradient-cyan">DNA Architecture</span>
        </h1>

        <p className="max-w-2xl text-slate-300 font-mono text-xs sm:text-sm leading-relaxed tracking-wide font-normal">
          Introducing TRESLE8, the modular business operating system for intelligent enterprises. We believe that continuous, load-bearing AI task loops and cryptographic multi-tenancy form the breakthrough foundation for autonomous enterprise operations.
        </p>

        {/* Editorial Action Triggers (Image 2 style) */}
        <div className="pt-4 flex flex-wrap items-center gap-6 font-mono text-xs font-bold">
          <button
            onClick={onOpenDemoModal}
            className="px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 transition-all cursor-pointer shadow-[0_0_25px_rgba(56,189,248,0.3)]"
          >
            [Request Enterprise Access] ↗
          </button>

          <a
            href="#modules-reveal"
            className="px-6 py-3 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-white hover:border-cyan-400 transition-all"
          >
            [Explore Modules] ↗
          </a>
        </div>

      </div>

      {/* Bottom Cypher Bar */}
      <div className="z-10 pointer-events-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-12 border-t border-slate-800/80 font-mono text-xs text-slate-400">
        
        <div className="space-y-1">
          <div className="text-white font-bold text-sm">/// Molecular DNA Double Helix</div>
          <div className="text-[11px] text-slate-500">Centered 3D Particle Rotation Engine</div>
        </div>

        <a
          href="#truss-concept"
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors uppercase tracking-widest"
        >
          <span>Scroll to Inspect Strand</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-cyan-400" />
        </a>

      </div>

    </section>
  );
};
