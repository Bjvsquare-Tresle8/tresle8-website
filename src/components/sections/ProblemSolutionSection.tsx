import React from 'react';

export const ProblemSolutionSection: React.FC = () => {
  return (
    <section id="truss-concept" className="relative py-32 px-6 sm:px-12 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto space-y-16">
        
        {/* Title */}
        <div className="max-w-3xl space-y-3 font-mono">
          <div className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            ////// 01 Summary
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
            Continuous Structural <br />
            <span className="text-gradient-cyan">DNA Architecture</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal pt-2">
            Through a combination of continuous AI task loops, an immutable execution ledger, cutting-edge multi-tenant isolation, and dedicated module support, TRESLE8 allows enterprise applications to scale and flourish with zero shell rebuilds.
          </p>
        </div>

        {/* Editorial Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-mono">
          
          <div className="p-6 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-4">
            <div className="text-cyan-400 font-bold text-xs">/// Foundation</div>
            <h3 className="font-heading font-bold text-xl text-white">Load-Bearing Strands</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Triangular double-helix base pairs represent the secure, unshakeable data foundation of the TRESLE8 CMS shell.
            </p>
            <div className="pt-2 text-[11px] text-slate-500">[security_level: HIGH]</div>
          </div>

          <div className="p-6 rounded-xl bg-slate-900/80 border border-cyan-500/40 space-y-4 shadow-[0_0_25px_rgba(56,189,248,0.15)]">
            <div className="text-cyan-400 font-bold text-xs">/// Execution</div>
            <h3 className="font-heading font-bold text-xl text-white">Continuous AI Loops</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Automated AI marketing and operational agents passing tasks back and forth continuously without breaking the chain.
            </p>
            <div className="pt-2 text-[11px] text-cyan-400">[status: UNBROKEN]</div>
          </div>

          <div className="p-6 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-4">
            <div className="text-cyan-400 font-bold text-xs">/// Compliance</div>
            <h3 className="font-heading font-bold text-xl text-white">Immutable Ledger</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Append-only execution ledger capturing every governed action for real-time continuous POPIA and ISO 27001 proof.
            </p>
            <div className="pt-2 text-[11px] text-slate-500">[verification: AUTOMATED]</div>
          </div>

        </div>

      </div>
    </section>
  );
};
