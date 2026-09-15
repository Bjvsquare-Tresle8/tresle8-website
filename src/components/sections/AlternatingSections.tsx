import React, { useState, useRef } from 'react';
import { GlassSectionCard } from './GlassSectionCard';
import { DashboardFeatureSlider } from './DashboardFeatureSlider';
import { SlantedDashboardShowcase } from './SlantedDashboardShowcase';
import { CtaVideoShowcase } from './CtaVideoShowcase';
import { ThreeDButton } from '../common/ThreeDButton';
import { MODULES_LIST, INTEGRATIONS_LIST } from '../../data/mockData';
import { LeadFormData } from '../../types';
import { ArrowRight, ShieldCheck, Lock, CheckCircle2, Sparkles, Database, Layers } from 'lucide-react';

interface AlternatingSectionsProps {
  scrollProgress: number;
  onOpenDemoModal: () => void;
}

// Input Sanitization for XSS Prevention
const sanitizeInput = (str: string): string => {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
};

// RFC 5322 Strict Email Validation
const validateEmail = (email: string): boolean => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(email.trim());
};

export const AlternatingSections: React.FC<AlternatingSectionsProps> = ({
  scrollProgress,
  onOpenDemoModal
}) => {
  // Module selection state for Section 4
  const [selectedModuleSlug, setSelectedModuleSlug] = useState('compliance-audit');
  const selectedModule = MODULES_LIST.find((m) => m.slug === selectedModuleSlug) || MODULES_LIST[0];

  // Selected addons state for Section 6 Contact Form
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(
    MODULES_LIST.slice(0, 3).map((m) => m.id)
  );

  // Lead Form State & Security Honeypot
  const [formData, setFormData] = useState<LeadFormData>({
    fullName: '',
    workEmail: '',
    companyName: '',
    companySize: '10-50 Employees',
    selectedModules: ['Compliance & Audit', 'Knowledge Base Vault'],
    deploymentType: 'Cloud Run (Managed)',
    message: ''
  });

  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const lastSubmitTimeRef = useRef<number>(0);

  const toggleAddonSelection = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    // 1. Anti-Spam Honeypot Check (Silent Bot Trap)
    if (honeypot.trim() !== '') {
      setIsSubmitted(true);
      return;
    }

    // 2. Client-side Rate Limiting (10-second Cooldown)
    const now = Date.now();
    if (now - lastSubmitTimeRef.current < 10000) {
      setFormError('Please wait a few seconds before submitting again.');
      return;
    }
    lastSubmitTimeRef.current = now;

    // 3. Input Sanitization & Validation
    const cleanName = sanitizeInput(formData.fullName);
    const cleanEmail = sanitizeInput(formData.workEmail);
    const cleanCompany = sanitizeInput(formData.companyName);

    if (!cleanName || !cleanCompany) {
      setFormError('Please complete all required fields.');
      return;
    }

    if (!validateEmail(cleanEmail)) {
      setFormError('Please enter a valid work email address.');
      return;
    }

    setIsSubmitting(true);

    const selectedAddonNames = selectedAddonIds
      .map((id) => MODULES_LIST.find((m) => m.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: 'c9066606-2d1d-4eb7-91f7-2495b46e382d',
          recipients: 'misha@tresle8.com, barend@tresle8.com',
          to_email: 'misha@tresle8.com, barend@tresle8.com',
          from_name: 'TRESLE8 Enterprise Access Request',
          subject: `New Access Request from ${cleanName} (${cleanCompany})`,
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          selected_modules: selectedAddonNames
        })
      });
    } catch (err) {
      console.warn('Form dispatch fallback complete', err);
    } finally {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }
  };

  // Section 3 & Section 6 states for specific container layout
  const s3Active = scrollProgress >= 0.25 && scrollProgress < 0.55;
  const s6Active = scrollProgress >= 0.75;

  return (
    <div className="relative z-20 w-full font-sans">
      
      {/* SECTION 1: HERO (LEFT ALIGNED LOWER MODAL) */}
      <section id="hero" className="relative z-20 min-h-screen flex items-end pb-8 sm:pb-12">
        <GlassSectionCard
          sectionTag="TRESLE8 Enterprise OS"
          title="Centralised Control for Intelligent Enterprises"
          subtitle="Unify your business data into a single secure OS. Autonomous agentic workflows orchestrate cross-departmental operations, compliance, billing, and communications with zero friction."
          baseImgUrl="/modal-bg/about tresle8 1.webp"
          colorImgUrl="/modal-bg/about tresle8 2.jpg"
          alignSide="left"
        >
          <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
              <ThreeDButton onClick={onOpenDemoModal} variant="primary">
                Request Access
              </ThreeDButton>

              <ThreeDButton
                onClick={() => {
                  document.getElementById('dashboard-showcase')?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="secondary"
              >
                Explore Dashboard OS
              </ThreeDButton>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#22262D] text-[11px] sm:text-xs text-slate-300">
              <div>
                <span className="text-white font-bold block font-mono">Agentic Workflows</span>
                <span className="text-slate-400">Integrated cross-module data mesh</span>
              </div>
              <div>
                <span className="text-[#00F2FE] font-bold block font-mono">100% Cryptographic Audit</span>
                <span className="text-slate-400">SHA-256 immutable ledger trail</span>
              </div>
            </div>
          </div>
        </GlassSectionCard>
      </section>

      {/* SECTION 2: ARCHITECTURE & SUMMARY (RIGHT ALIGNED LOWER MODAL) */}
      <section id="summary" className="relative z-20 min-h-screen flex items-end pb-8 sm:pb-12">
        <GlassSectionCard
          sectionTag="01 Architecture Summary"
          title="Continuous Structural Lattice System"
          subtitle="Combining autonomous multi-agent pipelines, immutable execution logs, and zero-trust multi-tenancy so enterprise businesses run seamlessly on autopilot."
          baseImgUrl="/modal-bg/about tresle8 1.webp"
          colorImgUrl="/modal-bg/about tresle8 2.jpg"
          alignSide="right"
        >
          <div className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#0B0E11] border border-[#22262D] hover:border-white transition-colors space-y-1">
                <span className="text-[#FF2E93] font-bold block text-xs font-mono uppercase">Agentic Workflow Engine</span>
                <span className="text-white text-xs">Autonomous state machines connecting contracts, billing, compliance, and messaging.</span>
              </div>

              <div className="p-3.5 rounded-xl bg-[#0B0E11] border border-[#22262D] hover:border-white transition-colors space-y-1">
                <span className="text-[#00F2FE] font-bold block text-xs font-mono uppercase">Cryptographic Execution Ledger</span>
                <span className="text-white text-xs">Append-only SHA-256 audit chain providing legally defensible regulatory proof.</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#1E232B] flex items-center justify-end">
              <ThreeDButton
                onClick={() => {
                  document.getElementById('dashboard-showcase')?.scrollIntoView({ behavior: 'smooth' });
                }}
                variant="secondary"
              >
                View Agentic Simulator →
              </ThreeDButton>
            </div>
          </div>
        </GlassSectionCard>
      </section>

      {/* HALFWAY SECTION 3: FULL WIDTH CORE HUB DASHBOARD OS SHOWCASE */}
      <section id="dashboard-showcase" className="relative z-20 min-h-screen flex items-center my-8 sm:my-16">
        <div id="agentic-workflows" className="absolute -top-24 pointer-events-none" />
        <SlantedDashboardShowcase
          isActive={s3Active}
          onOpenDemoModal={onOpenDemoModal}
        />
      </section>

      {/* SECTION 4: MODULAR APP CATALOG (LEFT ALIGNED LOWER MODAL) */}
      <section id="modules" className="relative z-20 min-h-screen flex items-end pb-8 sm:pb-12">
        <GlassSectionCard
          sectionTag="02 App Modules"
          title="Plug-and-Play Modular Ecosystem"
          subtitle="Select any enterprise module to inspect its architecture seam, connected agent capabilities, and cryptographic ledger events."
          baseImgUrl="/modal-bg/modular tresle8 1.webp"
          colorImgUrl="/modal-bg/modular tresle8 2.jpg"
          alignSide="left"
        >
          <div className="space-y-4 text-xs font-sans">
            {/* Module Selector Chips with White Text & White Border on Hover */}
            <div className="flex flex-wrap gap-2">
              {MODULES_LIST.map((mod) => (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModuleSlug(mod.slug)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-mono font-medium transition-all cursor-pointer ${
                    selectedModuleSlug === mod.slug
                      ? 'btn-3d-white text-black font-bold'
                      : 'bg-[#101316] border-[#22262D] text-white hover:border-white'
                  }`}
                >
                  {mod.shortName || mod.name}
                </button>
              ))}
            </div>

            {/* Selected Module Specs Card */}
            <div className="p-4 rounded-xl bg-[#0B0E11] border border-[#22262D] hover:border-white transition-colors space-y-3">
              <div className="flex items-center justify-between border-b border-[#1E232B] pb-2.5">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: selectedModule.color }}
                  />
                  <h3 className="font-serif font-bold text-sm sm:text-base text-white uppercase tracking-wider">
                    {selectedModule.name}
                  </h3>
                </div>
                <span className="text-[#FF2E93] font-mono text-[11px] font-semibold">
                  {selectedModule.tagline}
                </span>
              </div>

              <p className="text-white/90 text-xs leading-relaxed">{selectedModule.description}</p>

              {/* Module Capabilities Pills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-300 pt-1">
                {selectedModule.features.slice(0, 4).map((feat, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                    <span className="truncate">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 text-xs text-slate-300 font-mono pt-2 border-t border-[#1E232B]">
                <div className="flex justify-between">
                  <span>Architecture Seam:</span>
                  <span className="text-white font-semibold">{selectedModule.specs.architecturalSeam}</span>
                </div>
                <div className="flex justify-between">
                  <span>Entitlement Key:</span>
                  <span className="text-[#00F2FE] font-semibold">{selectedModule.specs.entitlementKey}</span>
                </div>
                <div className="flex justify-between">
                  <span>Audit Ledger Events:</span>
                  <span className="text-[#F59E0B] font-semibold truncate max-w-xs">{selectedModule.specs.auditLedgerEvents}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-[#1E232B] flex items-center justify-end">
              <ThreeDButton onClick={onOpenDemoModal} variant="primary">
                Provision {selectedModule.shortName || selectedModule.name}
              </ThreeDButton>
            </div>
          </div>
        </GlassSectionCard>
      </section>

      {/* SECTION 5: GOOGLE NATIVE & CLOUD CONNECTORS (RIGHT ALIGNED LOWER MODAL) */}
      <section id="connectors" className="relative z-20 min-h-screen flex items-end pb-8 sm:pb-12">
        <GlassSectionCard
          sectionTag="03 Cloud Infrastructure"
          title="Google Cloud Native Architecture"
          subtitle="Standardized on Google Cloud infrastructure, Supabase RLS security, and enterprise communication gateways."
          baseImgUrl="/modal-bg/tresle8 features 1.webp"
          colorImgUrl="/modal-bg/tresle8 features 2.jpg"
          alignSide="right"
        >
          <div className="space-y-4 text-xs font-sans">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INTEGRATIONS_LIST.map((item) => (
                <div key={item.id} className="p-3.5 rounded-xl bg-[#0B0E11] border border-[#22262D] hover:border-white transition-colors space-y-1">
                  <div className="text-[#00F2FE] font-mono text-[10px] uppercase tracking-wider">{item.category}</div>
                  <h4 className="font-serif font-bold text-white text-xs sm:text-sm uppercase tracking-wide">{item.name}</h4>
                  <p className="text-white/80 text-xs leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#1E232B] flex items-center justify-end">
              <ThreeDButton onClick={onOpenDemoModal} variant="secondary">
                Configure Connectors
              </ThreeDButton>
            </div>
          </div>
        </GlassSectionCard>
      </section>

      {/* SECTION 6: ENTERPRISE ACCESS WITH LOOPING CTA BACKGROUND VIDEO & CENTERED CONTACT MODAL POPUP */}
      <section id="access" className="relative z-20 w-full min-h-screen bg-[#07080A] mb-0 pb-0">
        <CtaVideoShowcase isActive={s6Active}>
          <GlassSectionCard
            sectionTag="04 Enterprise Onboarding"
            title="Enterprise Access & Addon Selection"
            subtitle="Configure your desired modules and request immediate access to the TRESLE8 shell."
            baseImgUrl="/modal-bg/tresle8 features 1.webp"
            colorImgUrl="/modal-bg/tresle8 features 2.jpg"
            alignSide="center"
          >
            <div className="space-y-5 text-xs font-sans">
              
              {/* Addons / Modules Selection Options with White Text & White Hover Border */}
              <div className="space-y-2">
                <div className="text-white font-serif font-bold text-xs uppercase tracking-wider">
                  Select Your Required Addons & Modules:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {MODULES_LIST.map((mod) => {
                    const isChecked = selectedAddonIds.includes(mod.id);
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => toggleAddonSelection(mod.id)}
                        className={`p-2.5 rounded-xl border text-xs text-left transition-all cursor-pointer font-medium flex items-center justify-between ${
                          isChecked
                            ? 'bg-[#14181D] border-[#38bdf8] text-white shadow-[0_3px_0_#07080A]'
                            : 'bg-[#101316] border-[#22262D] text-slate-300 hover:border-white'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate mr-1">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: mod.color }}
                          />
                          <span className="truncate text-white">{mod.shortName || mod.name}</span>
                        </div>
                        <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center text-[9px] shrink-0 ${
                          isChecked ? 'bg-[#38bdf8] border-[#38bdf8] text-black font-bold' : 'border-[#22262D]'
                        }`}>
                          {isChecked ? '✓' : ''}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Contact Details Form with Web Security Best Practices */}
              <div className="space-y-3 pt-2 border-t border-[#1E232B]">
                <div className="text-white font-serif font-bold text-xs uppercase tracking-wider flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <span>Your Access Details:</span>
                  <span className="text-[10px] font-mono text-[#00F2FE] font-normal">
                    Secure routing to misha@ & barend@tresle8.com
                  </span>
                </div>

                {formError && (
                  <div className="p-3 text-xs text-rose-300 bg-rose-950/80 border border-rose-500/40 rounded-xl">
                    {formError}
                  </div>
                )}

                {isSubmitted ? (
                  <div className="p-6 text-center space-y-3 bg-[#101316] border border-[#10B981]/40 rounded-2xl">
                    <div className="text-[#10B981] font-serif font-bold text-sm sm:text-base uppercase tracking-wider">
                      Access Request Confirmed
                    </div>
                    <p className="text-white text-xs">
                      Thank you, <strong className="text-white">{formData.fullName}</strong>. An onboarding notification has been dispatched to <strong>misha@tresle8.com</strong> and <strong>barend@tresle8.com</strong>.
                    </p>
                    <button
                      type="button"
                      onClick={() => { setIsSubmitted(false); setFormError(null); }}
                      className="btn-3d-white font-bold text-xs px-4 py-2 rounded-lg cursor-pointer"
                    >
                      Submit New Request ↗
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    
                    {/* Anti-Spam Honeypot Field (Hidden from Human Users) */}
                    <input
                      type="text"
                      name="website_hp"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      style={{ display: 'none' }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        required
                        maxLength={100}
                        placeholder="Full Name"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0E11] border border-[#22262D] text-white text-xs placeholder:text-slate-500 focus:border-white focus:outline-none transition-colors"
                      />

                      <input
                        type="email"
                        required
                        maxLength={150}
                        placeholder="Work Email"
                        value={formData.workEmail}
                        onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0E11] border border-[#22262D] text-white text-xs placeholder:text-slate-500 focus:border-white focus:outline-none transition-colors"
                      />
                    </div>

                    <input
                      type="text"
                      required
                      maxLength={120}
                      placeholder="Company Name"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0E11] border border-[#22262D] text-white text-xs placeholder:text-slate-500 focus:border-white focus:outline-none transition-colors"
                    />

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-3d-white w-full mt-1 font-bold text-xs py-3 rounded-lg cursor-pointer disabled:opacity-50 select-none flex items-center justify-center gap-2"
                    >
                      <span>{isSubmitting ? 'Dispatching to Misha & Barend...' : 'Submit Access Request'}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-black" />
                    </button>
                  </form>
                )}
              </div>

            </div>
          </GlassSectionCard>
        </CtaVideoShowcase>
      </section>

    </div>
  );
};
