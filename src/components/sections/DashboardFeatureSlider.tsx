import React, { useState } from 'react';
import { GlassSectionCard } from './GlassSectionCard';
import { ThreeDButton } from '../common/ThreeDButton';
import { ShieldCheck, Cpu, Bot, BarChart3 } from 'lucide-react';

interface DashboardFeatureSliderProps {
  isActive: boolean;
  onOpenDemoModal: () => void;
}

const DASHBOARD_FEATURES = [
  {
    id: 'command',
    icon: BarChart3,
    title: 'Centralised Enterprise Command',
    tag: 'System Telemetry',
    description: 'Real-time dashboard monitoring health metrics, CPU/memory quotas, active tenant sessions, and live audit event streams across all mounted enterprise modules.',
    metrics: [
      { label: 'Active Sessions', val: '1,420 Live' },
      { label: 'Uptime SLA', val: '99.99%' }
    ]
  },
  {
    id: 'compliance',
    icon: ShieldCheck,
    title: 'POPIA & ISO 27001 Compliance Audit',
    tag: 'Audit Vault',
    description: 'Cryptographically signed append-only logs for POPIA and ISO compliance. Export instant compliance verification reports with zero manual data assembly.',
    metrics: [
      { label: 'Audit Trail', val: 'Immutable Log' },
      { label: 'Data Security', val: 'Row-Level Isolation' }
    ]
  },
  {
    id: 'orchestration',
    icon: Cpu,
    title: 'Dynamic Module Orchestration',
    tag: 'Plug and Play',
    description: 'Mount or unmount sellable modules (Compliance, Knowledge Base, Financial Ledgers) with zero core shell rebuilds or service interruptions.',
    metrics: [
      { label: 'Module Architecture', val: 'Isolated Domain' },
      { label: 'Deployment Speed', val: '< 2.5s Mount' }
    ]
  },
  {
    id: 'agents',
    icon: Bot,
    title: 'Intelligent AI Agent Pipeline',
    tag: 'Autonomous Workers',
    description: 'Orchestrate autonomous AI marketing & operational agents running background task queues with automated webhook callbacks and human-in-the-loop approvals.',
    metrics: [
      { label: 'Task Throughput', val: '12.4k ops/min' },
      { label: 'Human Governance', val: 'Strict Gateways' }
    ]
  }
];

export const DashboardFeatureSlider: React.FC<DashboardFeatureSliderProps> = ({
  isActive,
  onOpenDemoModal
}) => {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const currentFeature = DASHBOARD_FEATURES[activeFeatureIndex];
  const IconComp = currentFeature.icon;

  return (
    <GlassSectionCard
      sectionTag="Dashboard Telemetry"
      title="TRESLE8 Management Console"
      subtitle="Experience unified enterprise governance with live telemetry, module management, and compliance controls."
      baseImgUrl="/modal-bg/tresle dashboard - compliance.png"
      colorImgUrl="/modal-bg/tresle dashboard - compliance.png"
      alignSide="right"
      isActive={isActive}
    >
      <div className="space-y-4 text-xs font-sans">
        
        {/* Feature Overview Slider / Tab Controls */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {DASHBOARD_FEATURES.map((feat, idx) => {
            const FeatIcon = feat.icon;
            const isSelected = idx === activeFeatureIndex;
            return (
              <button
                key={feat.id}
                onClick={() => setActiveFeatureIndex(idx)}
                className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between space-y-1.5 ${
                  isSelected
                    ? 'bg-[#14181D] border-[#FF2E93] text-white shadow-[0_0_15px_rgba(255,46,147,0.25)]'
                    : 'bg-[#0B0E11] border-[#22262D] text-slate-400 hover:text-white hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <FeatIcon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#FF2E93]' : 'text-slate-400'}`} />
                  <span className="text-[9px] font-mono opacity-70">0{idx + 1}</span>
                </div>
                <span className="text-[11px] font-semibold leading-tight line-clamp-2">{feat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Feature Detail Card */}
        <div className="p-4 rounded-xl bg-[#0B0E11] border border-[#22262D] space-y-3 shadow-inner">
          <div className="flex items-center space-x-2 border-b border-[#1E232B] pb-2.5">
            <IconComp className="w-4 h-4 text-[#00F2FE] shrink-0" />
            <h3 className="font-serif font-bold text-xs sm:text-sm text-white uppercase tracking-wider">
              {currentFeature.title}
            </h3>
          </div>

          <p className="text-slate-300 text-xs leading-relaxed font-normal">
            {currentFeature.description}
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {currentFeature.metrics.map((m, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-[#101316] border border-[#22262D] space-y-0.5">
                <span className="text-[9px] font-mono text-slate-400 block">{m.label}</span>
                <span className="text-xs font-mono font-bold text-[#00F2FE]">{m.val}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-[#1E232B] flex items-center justify-end">
          <ThreeDButton onClick={onOpenDemoModal} variant="primary">
            Launch Dashboard Demo
          </ThreeDButton>
        </div>

      </div>
    </GlassSectionCard>
  );
};
