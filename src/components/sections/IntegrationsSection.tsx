import React from 'react';
import { INTEGRATIONS_LIST } from '../../data/mockData';

export const IntegrationsSection: React.FC = () => {
  return (
    <section id="integrations" className="relative py-32 px-6 sm:px-12 pointer-events-none font-mono">
      <div className="max-w-6xl mx-auto pointer-events-auto space-y-16">
        
        {/* Title */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            ////// 03 Connectors
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
            Google Native <br />
            <span className="text-gradient-cyan">& Open Cloud Mesh</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal pt-2">
            Integrations export clean hooks and providers without touching the core shell (`src/integrations/[slug]/`).
          </p>
        </div>

        {/* Integration Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INTEGRATIONS_LIST.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs text-cyan-400 font-bold">/// {item.category}</div>
                  <h3 className="font-heading font-bold text-xl text-white mt-1">{item.name}</h3>
                </div>
                <span className="text-[11px] px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                  {item.status}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-normal">
                {item.description}
              </p>

              <div className="flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-800">
                <span>Protocol:</span>
                <span className="text-slate-200">[{item.protocol}]</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
