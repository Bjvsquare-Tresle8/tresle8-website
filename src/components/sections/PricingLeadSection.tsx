import React, { useState } from 'react';
import { MODULES_LIST } from '../../data/mockData';
import { LeadFormData } from '../../types';

interface PricingLeadSectionProps {
  preselectedModuleName?: string;
}

export const PricingLeadSection: React.FC<PricingLeadSectionProps> = ({
  preselectedModuleName
}) => {
  const [selectedModuleIds, setSelectedModuleIds] = useState<string[]>(
    MODULES_LIST.slice(0, 3).map((m) => m.id)
  );
  const [deploymentType, setDeploymentType] = useState<'Cloud Run (Managed)' | 'On-Prem / Private GCP' | 'Hybrid Enterprise'>(
    'Cloud Run (Managed)'
  );

  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    workEmail: '',
    companyName: '',
    companySize: '10-50 Employees',
    selectedModules: preselectedModuleName ? [preselectedModuleName] : ['Compliance & Audit', 'Knowledge Base Vault'],
    deploymentType: 'Cloud Run (Managed)',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const baseShellFee = 499;
  const selectedModulesTotal = MODULES_LIST.filter((m) => selectedModuleIds.includes(m.id)).reduce(
    (sum, m) => sum + m.priceMonthly,
    0
  );
  const deploymentMultiplier = deploymentType === 'Hybrid Enterprise' ? 1.4 : deploymentType === 'On-Prem / Private GCP' ? 1.25 : 1.0;
  const estimatedMonthlyTotal = Math.round((baseShellFee + selectedModulesTotal) * deploymentMultiplier);

  const toggleModuleSelection = (id: string) => {
    setSelectedModuleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <section id="pricing-lead" className="relative py-32 px-6 sm:px-12 pointer-events-none font-mono">
      <div className="max-w-7xl mx-auto pointer-events-auto space-y-16">
        
        {/* Title */}
        <div className="max-w-3xl space-y-3">
          <div className="text-xs font-bold tracking-widest text-cyan-400 uppercase">
            ////// 04 Access
          </div>
          <h2 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight font-heading">
            Enterprise Tier <br />
            <span className="text-gradient-cyan">& Access Request</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal pt-2">
            Configure your monthly enterprise tier based on selected modules and deployment model, then request direct onboarding access.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Estimator (6 Cols) */}
          <div className="lg:col-span-6 bg-slate-950/90 p-8 rounded-2xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h3 className="font-heading font-bold text-xl text-white">/// Tier Estimator</h3>
              <span className="text-xs text-slate-500">[REAL-TIME]</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex justify-between items-center text-xs">
              <div>
                <span className="font-bold text-white">Platform Core Shell</span>
                <p className="text-[11px] text-slate-400">Auth, Entitlements & Execution Ledger</p>
              </div>
              <span className="text-cyan-400 font-bold">${baseShellFee}/mo</span>
            </div>

            <div className="space-y-2">
              <div className="text-xs text-slate-400 uppercase">/// Selected Add-On Modules:</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {MODULES_LIST.map((mod) => {
                  const isChecked = selectedModuleIds.includes(mod.id);
                  return (
                    <div
                      key={mod.id}
                      onClick={() => toggleModuleSelection(mod.id)}
                      className={`p-3 rounded-lg border cursor-pointer flex items-center justify-between transition-all ${
                        isChecked
                          ? 'bg-cyan-500/10 border-cyan-400 text-white'
                          : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <span className="truncate mr-2">{mod.name}</span>
                      <span className="text-cyan-400 shrink-0">+${mod.priceMonthly}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs text-slate-400 uppercase">/// Deployment Model:</div>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {(['Cloud Run (Managed)', 'On-Prem / Private GCP', 'Hybrid Enterprise'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setDeploymentType(type)}
                    className={`py-2 px-2 rounded-lg border text-center transition-all ${
                      deploymentType === type
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                        : 'bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {type.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-center space-y-1">
              <span className="text-xs text-cyan-400 uppercase">Estimated Monthly Investment</span>
              <div className="text-3xl font-bold text-white font-heading">${estimatedMonthlyTotal} <span className="text-xs text-slate-400 font-mono">/ mo</span></div>
              <div className="text-[11px] text-slate-500">[includes tenant walls & SLA]</div>
            </div>

          </div>

          {/* Right Column: Request Access Form (6 Cols, Image 2 style) */}
          <div className="lg:col-span-6 bg-slate-950/90 p-8 rounded-2xl border border-cyan-500/40 space-y-6 shadow-2xl">
            
            <div className="border-b border-slate-800 pb-4">
              <h3 className="font-heading font-bold text-xl text-white">////// Request Access</h3>
              <p className="text-xs text-slate-400 mt-1">Direct onboarding & architecture consultation.</p>
            </div>

            {isSubmitted ? (
              <div className="p-8 text-center space-y-4">
                <div className="text-emerald-400 text-sm font-bold">✓ ACCESS REQUEST CONFIRMED</div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  Thank you, <strong className="text-cyan-400">{formData.fullName}</strong>. An onboarding architect will contact <strong className="text-cyan-400">{formData.workEmail}</strong> shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-200 text-xs font-bold transition-all cursor-pointer"
                >
                  [New Request] ↗
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                
                <div className="space-y-1">
                  <label className="text-slate-400 uppercase">/// Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Sarah Jenkins"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900/90 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 uppercase">/// Work Email</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.workEmail}
                    onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900/90 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase">/// Company Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Acme Corp"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-slate-900/90 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 uppercase">/// Company Size</label>
                    <select
                      value={formData.companySize}
                      onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-slate-900/90 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none"
                    >
                      <option>1-10 Employees</option>
                      <option>10-50 Employees</option>
                      <option>50-250 Employees</option>
                      <option>250+ Enterprise</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-slate-400 uppercase">/// Primary Objectives</label>
                  <textarea
                    rows={3}
                    placeholder="Describe your compliance, knowledge base, or AI agent workflow requirements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-slate-900/90 border border-slate-800 text-white text-xs focus:border-cyan-400 focus:outline-none resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-lg font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-all cursor-pointer shadow-[0_0_20px_rgba(56,189,248,0.3)] disabled:opacity-50"
                >
                  {isSubmitting ? '[Encrypting Request...]' : '[Submit Access Request] ↗'}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
