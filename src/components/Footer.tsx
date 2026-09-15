import React from 'react';
import { CheckCircle2, ShieldCheck, Lock, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-[#1E232B] bg-[#07080A] py-10 px-4 sm:px-12 text-slate-400 text-xs font-sans pointer-events-auto z-20">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Logo & Tagline */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <img
            src="/logo-transparent.png?v=10"
            alt="TRESLE8 Logo"
            className="h-[38px] w-auto object-contain filter drop-shadow-[0_2px_12px_rgba(255,255,255,0.2)]"
          />
          <span className="hidden sm:inline-block text-[#22262D]">|</span>
          <span className="text-[11px] font-mono text-slate-400">
            Intelligent Enterprise OS & Agentic Workforce
          </span>
        </div>

        {/* Legal & Compliance Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-300 font-normal">
          <a
            href="#privacy"
            onClick={(e) => { e.preventDefault(); alert('TRESLE8 Privacy Policy: All client tenant data is cryptographically isolated and POPIA compliant.'); }}
            className="hover:text-white transition-colors"
          >
            Privacy Policy
          </a>
          <span className="text-[#22262D]">•</span>
          <a
            href="#terms"
            onClick={(e) => { e.preventDefault(); alert('TRESLE8 Terms of Service: ISO 27001 governed enterprise SLA.'); }}
            className="hover:text-white transition-colors"
          >
            Terms of Service
          </a>
          <span className="text-[#22262D]">•</span>
          <a
            href="#compliance"
            onClick={(e) => { e.preventDefault(); alert('TRESLE8 Compliance: Certified POPIA & ISO 27001 continuous verification.'); }}
            className="hover:text-[#00F2FE] transition-colors flex items-center gap-1.5"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#00F2FE]" />
            Security & POPIA
          </a>
        </div>

        {/* Clearance Badge & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#101316] border border-[#22262D] text-[#10B981] text-[11px]">
            <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
            <span>Clearance: Level 4 Active</span>
          </div>

          <div className="text-[#64748B] text-[11px]">
            © {new Date().getFullYear()} TRESLE8 ENTERPRISE OS
          </div>
        </div>

      </div>
    </footer>
  );
};

