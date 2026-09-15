import React from 'react';
import { MODULES_LIST } from '../../data/mockData';

interface AppStoreShowcaseProps {
  activeModuleSlug: string;
  onSelectModule: (slug: string) => void;
  onOpenDemoModalWithModule: (moduleName: string) => void;
}

export const AppStoreShowcase: React.FC<AppStoreShowcaseProps> = ({
  activeModuleSlug,
  onSelectModule,
  onOpenDemoModalWithModule
}) => {
  const selectedModule = MODULES_LIST.find((m) => m.slug === activeModuleSlug) || MODULES_LIST[0];

  return (
    <section id="modules-reveal" className="relative py-32 px-6 sm:px-12 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto space-y-16">
        
        {/* Title */}
        <div className="max-w-3xl space-y-3 font-mono">
          <div className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            ////// 02 Modules
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
            Modular Enterprise <br />
            <span className="text-gradient-cyan">App Catalog</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal pt-2">
            Every sellable module ships as an isolated folder chunk discovered automatically by registry manifests.
          </p>
        </div>

        {/* Modular Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start font-mono">
          
          {/* Module Selector (Left - 5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            {MODULES_LIST.map((mod, idx) => {
              const isSelected = mod.slug === selectedModule.slug;

              return (
                <div
                  key={mod.id}
                  onClick={() => onSelectModule(mod.slug)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-300 border ${
                    isSelected
                      ? 'bg-slate-900/90 border-cyan-400 text-white shadow-[0_0_20px_rgba(56,189,248,0.15)] translate-x-1'
                      : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-cyan-400">/// 0{idx + 1}</span>
                      <span className="font-heading font-bold text-base text-white">{mod.name}</span>
                    </div>
                    <span className="text-xs text-cyan-300">${mod.priceMonthly}/mo</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Module Specs Card (Right - 7 Cols, Image 2 style) */}
          <div className="lg:col-span-7 bg-slate-950/90 p-8 rounded-2xl border border-cyan-500/40 space-y-6 sticky top-28 shadow-2xl">
            
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="text-xs text-cyan-400 font-bold mb-1">
                  ////// SPECIFICATIONS · {selectedModule.slug.toUpperCase()}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">{selectedModule.name}</h3>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-cyan-400">${selectedModule.priceMonthly}</div>
                <div className="text-[11px] text-slate-500">per tenant / mo</div>
              </div>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal">
              {selectedModule.description}
            </p>

            <div className="space-y-2">
              <div className="text-xs text-slate-400 font-bold uppercase">/// Core Capabilities:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                {selectedModule.features.map((feat, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800">
                    • {feat}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1.5 text-xs text-slate-400">
              <div className="flex justify-between">
                <span>Code Seam:</span>
                <span className="text-slate-200">{selectedModule.specs.architecturalSeam}</span>
              </div>
              <div className="flex justify-between">
                <span>Entitlement:</span>
                <span className="text-cyan-300">{selectedModule.specs.entitlementKey}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => onOpenDemoModalWithModule(selectedModule.name)}
                className="px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-all cursor-pointer shadow-[0_0_20px_rgba(56,189,248,0.3)]"
              >
                [Add {selectedModule.name}] ↗
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
