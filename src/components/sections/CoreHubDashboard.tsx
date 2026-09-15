import React, { useState, useEffect } from 'react';
import {
  LayoutGrid,
  Bot,
  MessageSquareCode,
  Megaphone,
  Share2,
  Receipt,
  ShieldCheck,
  HardDrive,
  BookOpen,
  Activity,
  LayoutDashboard,
  Database,
  Users,
  Layers,
  ArrowRight,
  Sparkles,
  Lock,
  CheckCircle2,
  TrendingUp,
  Play,
  RefreshCw,
  Sliders,
  Send,
  Globe,
  Settings,
  Clock,
  Cpu,
  FileText
} from 'lucide-react';
import { MODULES_LIST, AGENTIC_WORKFLOWS_LIST } from '../../data/mockData';
import { ModuleItem, AgenticWorkflowItem } from '../../types';

interface CoreHubDashboardProps {
  onOpenDemoModal?: () => void;
}

type ActiveViewType = 'core-hub' | 'workflows' | 'marketing' | 'compliance';

export const CoreHubDashboard: React.FC<CoreHubDashboardProps> = ({ onOpenDemoModal }) => {
  const [activeView, setActiveView] = useState<ActiveViewType>('core-hub');
  const [showAllModules, setShowAllModules] = useState(false);
  const [selectedModule, setSelectedModule] = useState<ModuleItem | null>(null);

  // Agentic Workflows Simulator State
  const [selectedWorkflowSlug, setSelectedWorkflowSlug] = useState<string>('invoice-reconciliation');
  const [simulationRunning, setSimulationRunning] = useState<boolean>(false);
  const [simulatedStepIndex, setSimulatedStepIndex] = useState<number>(3); // 3 = fully completed by default
  const [simLogs, setSimLogs] = useState<string[]>([
    '[00:00.12] Trigger received: Milestone Completed (Project Enterprise-Alpha)',
    '[00:00.45] File Vault: MSA Rate sheet parsed via OCR & vector embeddings',
    '[00:01.02] Commerce Engine: Line items calculated (Total $48,500.00)',
    '[00:01.89] Agent Comms: Interactive card dispatched to Telegram @CFO',
    '[00:02.40] Executive Approval: Signed by Level-4 Key 0x92b...fa1',
    '[00:02.95] Ledger: Block #8194 sealed with SHA-256 (0x8f4c2e71...99a41b2)'
  ]);

  const activeWorkflow: AgenticWorkflowItem =
    AGENTIC_WORKFLOWS_LIST.find((w) => w.slug === selectedWorkflowSlug) || AGENTIC_WORKFLOWS_LIST[0];

  const handleStartSimulation = () => {
    if (simulationRunning) return;
    setSimulationRunning(true);
    setSimulatedStepIndex(0);
    setSimLogs([`[00:00.00] Initiating workflow: ${activeWorkflow.title}...`]);

    const stepDelays = [700, 1500, 2300, 3100];
    stepDelays.forEach((delay, idx) => {
      setTimeout(() => {
        setSimulatedStepIndex(idx);
        const step = activeWorkflow.steps[idx];
        setSimLogs((prev) => [
          ...prev,
          `[00:0${idx + 1}.${Math.floor(Math.random() * 80 + 10)}] Step ${idx + 1} (${step.moduleName}): ${step.description.slice(0, 65)}... [✓ OK]`
        ]);

        if (idx === activeWorkflow.steps.length - 1) {
          setTimeout(() => {
            setSimulationRunning(false);
            setSimLogs((prev) => [
              ...prev,
              `[SUCCESS] Workflow completed. Hash sealed to Ledger: ${activeWorkflow.verifiedLedgerHash}`
            ]);
          }, 600);
        }
      }, delay);
    });
  };

  const displayedModules = showAllModules ? MODULES_LIST : MODULES_LIST.slice(0, 6);

  // Helper for rendering module icon with pastel container
  const renderModuleIcon = (slug: string, className = "w-4 h-4") => {
    switch (slug) {
      case 'agents': return <Bot className={className} />;
      case 'agent-comms': return <MessageSquareCode className={className} />;
      case 'marketing-studio': return <Megaphone className={className} />;
      case 'workflow': return <Share2 className={className} />;
      case 'commerce-billing': return <Receipt className={className} />;
      case 'compliance-audit': return <ShieldCheck className={className} />;
      case 'file-vault': return <HardDrive className={className} />;
      case 'knowledge-base': return <BookOpen className={className} />;
      case 'operational-resilience': return <Activity className={className} />;
      case 'personal-ops': return <LayoutDashboard className={className} />;
      case 'ledger': return <Database className={className} />;
      case 'identity': return <Users className={className} />;
      default: return <Layers className={className} />;
    }
  };

  // Recent Governed Audit Activity
  const RECENT_ACTIVITIES = [
    {
      id: 1,
      title: 'Invoice PDF rendered & dispatched',
      actor: 'agent:commerce-billing',
      timestamp: '2026-09-08 17:42',
      tag: 'FINANCE'
    },
    {
      id: 2,
      title: 'Cross-tenant RLS isolation verified',
      actor: 'module:identity',
      timestamp: '2026-09-08 16:15',
      tag: 'SECURITY'
    },
    {
      id: 3,
      title: 'Campaign assets approved via Telegram',
      actor: 'role:executive-cfo',
      timestamp: '2026-09-08 14:08',
      tag: 'MARKETING'
    },
    {
      id: 4,
      title: 'Ledger block #8194 sealed (SHA-256)',
      actor: 'ledger:witness',
      timestamp: '2026-09-08 11:30',
      tag: 'LEDGER'
    }
  ];

  return (
    <div className="relative w-full rounded-xl sm:rounded-2xl bg-[#0B0D10] border border-[#22262D] shadow-[0_20px_60px_rgba(0,0,0,0.9)] overflow-hidden font-sans text-slate-100 max-w-full">
      
      {/* Top OS Window Header Bar */}
      <div className="px-3 sm:px-5 py-2.5 bg-[#101316] border-b border-[#22262D] flex flex-wrap items-center justify-between gap-2 select-none">
        
        {/* Left: Window Controls & Workspace Info */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FF2E93]/90"></span>
            <span className="w-2 h-2 rounded-full bg-[#00F2FE]/90"></span>
            <span className="w-2 h-2 rounded-full bg-[#10B981]/90"></span>
          </div>
          <span className="text-[#949E9E] font-mono text-[10px] sm:text-[11px] border-l border-[#22262D] pl-2.5">
            workspace.tresle8.io / v1.2-enterprise
          </span>
        </div>

        {/* View Switcher Tabs (Core Hub, Agentic Workflows, Marketing, Compliance) */}
        <div className="flex items-center gap-1 bg-[#07080A] p-0.5 sm:p-1 rounded-lg border border-[#22262D] overflow-x-auto">
          <button
            onClick={() => setActiveView('core-hub')}
            className={`px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeView === 'core-hub'
                ? 'btn-3d-white text-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            CORE HUB
          </button>

          <button
            onClick={() => setActiveView('workflows')}
            className={`px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1 ${
              activeView === 'workflows'
                ? 'btn-3d-white text-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3 h-3 text-[#38bdf8]" />
            AGENTIC WORKFLOWS
          </button>

          <button
            onClick={() => setActiveView('marketing')}
            className={`px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeView === 'marketing'
                ? 'btn-3d-white text-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            MARKETING
          </button>

          <button
            onClick={() => setActiveView('compliance')}
            className={`px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeView === 'compliance'
                ? 'btn-3d-white text-black shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            COMPLIANCE
          </button>
        </div>

        {/* Right: Quick Status */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 font-mono text-[10px] font-bold">
            ● 12 MODULES SYNCED
          </span>
        </div>
      </div>

      {/* Main OS Body Layout */}
      <div className="flex flex-col lg:flex-row min-h-[480px] max-w-full">
        
        {/* Left Vertical Icon Dock Sidebar */}
        <div className="hidden lg:flex flex-col items-center justify-between w-12 py-3.5 bg-[#0B0D10] border-r border-[#22262D] shrink-0 select-none">
          <div className="flex flex-col items-center gap-2.5">
            <button
              onClick={() => setActiveView('core-hub')}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                activeView === 'core-hub'
                  ? 'bg-[#14181D] border-[#FF2E93] text-white shadow-[0_0_10px_rgba(255,46,147,0.3)]'
                  : 'bg-[#101316] border-[#22262D] text-slate-400 hover:text-white hover:border-white'
              }`}
              title="Core Hub Dashboard"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setActiveView('workflows')}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                activeView === 'workflows'
                  ? 'bg-[#14181D] border-[#38bdf8] text-white shadow-[0_0_10px_rgba(56,189,248,0.3)]'
                  : 'bg-[#101316] border-[#22262D] text-slate-400 hover:text-white hover:border-white'
              }`}
              title="Agentic Workflows"
            >
              <Share2 className="w-3.5 h-3.5 text-[#38bdf8]" />
            </button>

            <button
              onClick={() => setActiveView('marketing')}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                activeView === 'marketing'
                  ? 'bg-[#14181D] border-[#FF2E93] text-white shadow-[0_0_10px_rgba(255,46,147,0.3)]'
                  : 'bg-[#101316] border-[#22262D] text-slate-400 hover:text-white hover:border-white'
              }`}
              title="Marketing Studio"
            >
              <Megaphone className="w-3.5 h-3.5 text-[#ec4899]" />
            </button>

            <button
              onClick={() => setActiveView('compliance')}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                activeView === 'compliance'
                  ? 'bg-[#14181D] border-[#00F2FE] text-white shadow-[0_0_10px_rgba(0,242,254,0.3)]'
                  : 'bg-[#101316] border-[#22262D] text-slate-400 hover:text-white hover:border-white'
              }`}
              title="Compliance & Audit"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#0ea5e9]" />
            </button>

            <button
              onClick={() => onOpenDemoModal?.()}
              className="p-2 rounded-lg bg-[#101316] border border-[#22262D] text-slate-400 hover:text-white hover:border-white transition-all cursor-pointer"
              title="Global Connectors"
            >
              <Globe className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={() => onOpenDemoModal?.()}
            className="p-2 rounded-lg bg-[#101316] border border-[#22262D] text-slate-400 hover:text-white hover:border-white transition-all cursor-pointer"
            title="System Settings"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center/Right Content Canvas */}
        <div className="flex-1 p-3 sm:p-5 space-y-4 overflow-x-hidden max-w-full">
          
          {/* ======================================================== */}
          {/* VIEW 1: CORE HUB DASHBOARD (Streamlined View)              */}
          {/* ======================================================== */}
          {activeView === 'core-hub' && (
            <div className="space-y-3.5 animate-fadeIn">
              
              {/* 4-Column Executive Metrics Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-2.5">
                
                {/* Metric 1 */}
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-all space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="h-2.5 w-1 bg-[#FF2E93] rounded-full mr-1.5 inline-block"></span>
                      <span className="text-[9px] sm:text-[10px] font-mono tracking-wider uppercase text-slate-300 font-semibold truncate">
                        Compliance Health
                      </span>
                    </div>
                  </div>
                  <div className="text-lg sm:text-2xl font-bold font-mono text-white tracking-tight">
                    99.4%
                  </div>
                  <div className="text-[9px] font-mono text-[#10B981] font-semibold">
                    POPIA & ISO 27001 ACTIVE
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-all space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="h-2.5 w-1 bg-[#00F2FE] rounded-full mr-1.5 inline-block"></span>
                      <span className="text-[9px] sm:text-[10px] font-mono tracking-wider uppercase text-slate-300 font-semibold truncate">
                        Active Agent Tasks
                      </span>
                    </div>
                  </div>
                  <div className="text-lg sm:text-2xl font-bold font-mono text-white tracking-tight">
                    18 RUNNING
                  </div>
                  <div className="text-[9px] font-mono text-[#00F2FE] font-semibold">
                    0 BOTTLENECK
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-all space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="h-2.5 w-1 bg-[#3B82F6] rounded-full mr-1.5 inline-block"></span>
                      <span className="text-[9px] sm:text-[10px] font-mono tracking-wider uppercase text-slate-300 font-semibold truncate">
                        Billing Telemetry
                      </span>
                    </div>
                  </div>
                  <div className="text-lg sm:text-2xl font-bold font-mono text-white tracking-tight">
                    $142,850
                  </div>
                  <div className="text-[9px] font-mono text-slate-400">
                    100% LEDGER RECONCILED
                  </div>
                </div>

                {/* Metric 4 */}
                <div className="p-2.5 sm:p-3 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-all space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="h-2.5 w-1 bg-[#10B981] rounded-full mr-1.5 inline-block"></span>
                      <span className="text-[9px] sm:text-[10px] font-mono tracking-wider uppercase text-slate-300 font-semibold truncate">
                        Ledger Integrity
                      </span>
                    </div>
                  </div>
                  <div className="text-lg sm:text-2xl font-bold font-mono text-white tracking-tight">
                    8,194 EVENTS
                  </div>
                  <div className="text-[9px] font-mono text-[#10B981] font-semibold">
                    100% CRYPTO VALIDATED
                  </div>
                </div>

              </div>

              {/* Glowing Multi-Curve Bezier Chart Section */}
              <div className="p-3 sm:p-3.5 rounded-xl bg-[#101316] border border-[#22262D] space-y-2 shadow-lg max-w-full overflow-hidden">
                
                <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[#1E232B] pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-1 bg-[#FF2E93] rounded-full mr-1 inline-block"></span>
                    <span className="text-[11px] sm:text-xs font-serif font-bold uppercase tracking-wider text-white">
                      Cross-Module Telemetry & Autonomous Agent Throughput
                    </span>
                  </div>

                  {/* Chart Legend */}
                  <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-mono uppercase tracking-wider">
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E93]"></span>
                      <span className="text-white">AGENT OPS</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00F2FE]"></span>
                      <span className="text-slate-400">DATA MESH</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]"></span>
                      <span className="text-slate-400">LEDGER EVENTS</span>
                    </div>
                  </div>
                </div>

                {/* SVG Bezier Curves */}
                <div className="relative w-full h-24 sm:h-32 select-none">
                  <svg
                    viewBox="0 0 1000 160"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <filter id="neonGlowPink" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>

                      <filter id="neonGlowCyan" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="3" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>

                      <linearGradient id="pinkGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#00F2FE" />
                        <stop offset="40%" stopColor="#FF2E93" />
                        <stop offset="100%" stopColor="#FF2E93" />
                      </linearGradient>

                      <linearGradient id="cyanGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#00F2FE" />
                        <stop offset="50%" stopColor="#00F2FE" />
                        <stop offset="100%" stopColor="#3B82F6" />
                      </linearGradient>

                      <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="70%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#00F2FE" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Y-Axis Hairline Guides */}
                    <g stroke="#1E232B" strokeWidth="1" strokeDasharray="3 3">
                      <line x1="40" y1="25" x2="980" y2="25" />
                      <line x1="40" y1="65" x2="980" y2="65" />
                      <line x1="40" y1="105" x2="980" y2="105" />
                      <line x1="40" y1="140" x2="980" y2="140" />
                    </g>

                    {/* Y-Axis Labels */}
                    <g fill="#475569" fontSize="8" fontFamily="monospace">
                      <text x="10" y="28">800</text>
                      <text x="10" y="68">600</text>
                      <text x="10" y="108">400</text>
                      <text x="10" y="143">200</text>
                    </g>

                    {/* 1. Sapphire Blue Curve */}
                    <path
                      d="M 50 130 C 220 120, 360 85, 470 80 C 640 70, 780 55, 960 40"
                      fill="none"
                      stroke="url(#blueGrad)"
                      strokeWidth="1.5"
                      opacity="0.7"
                    />

                    {/* 2. Electric Cyan Curve */}
                    <path
                      d="M 50 135 C 200 125, 340 70, 470 75 C 600 80, 760 100, 960 50"
                      fill="none"
                      stroke="url(#cyanGrad)"
                      strokeWidth="2"
                      filter="url(#neonGlowCyan)"
                    />

                    {/* 3. Neon Magenta Curve */}
                    <path
                      d="M 50 125 C 230 115, 340 60, 470 55 C 620 50, 780 65, 960 80"
                      fill="none"
                      stroke="url(#pinkGrad)"
                      strokeWidth="2.5"
                      filter="url(#neonGlowPink)"
                    />

                    {/* Active Floating Metric Node & Pill */}
                    <g transform="translate(470, 55)">
                      <circle cx="0" cy="0" r="8" fill="none" stroke="#FF2E93" strokeWidth="1" className="animate-ping opacity-60" />
                      <circle cx="0" cy="0" r="4" fill="#FFFFFF" stroke="#FF2E93" strokeWidth="2" />
                      
                      <g transform="translate(-26, -22)">
                        <rect width="52" height="15" rx="4" fill="#FF2E93" filter="drop-shadow(0 2px 6px rgba(255,46,147,0.5))" />
                        <text x="26" y="10.5" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" fontFamily="monospace">
                          8,194 TX
                        </text>
                      </g>
                    </g>
                  </svg>
                </div>

              </div>

              {/* 2-Column Workspace Grid (Left 12 Modules + Right Activity) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 max-w-full">
                
                {/* Left (8 Cols): YOUR ENTERPRISE MODULES */}
                <div className="lg:col-span-8 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="h-3.5 w-1 bg-[#FF2E93] rounded-full mr-2 inline-block"></span>
                      <h3 className="text-[11px] sm:text-xs font-serif font-bold uppercase tracking-wider text-white">
                        Enterprise Modules (12 Unified Subsystems)
                      </h3>
                    </div>

                    <button
                      onClick={() => setShowAllModules(!showAllModules)}
                      className="text-[10px] font-mono text-[#00F2FE] hover:underline cursor-pointer"
                    >
                      {showAllModules ? 'Show 6 Quick Cards' : 'View All 12 Modules →'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {displayedModules.map((mod) => (
                      <button
                        key={mod.id}
                        onClick={() => setSelectedModule(mod)}
                        className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white hover:bg-[#14181D] transition-all duration-200 text-left group cursor-pointer flex items-center justify-between space-x-2.5 shadow-sm"
                      >
                        <div className="flex items-center space-x-2.5 truncate">
                          {/* Pastel Icon Box */}
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-transform group-hover:scale-105"
                            style={{
                              backgroundColor: mod.pastelBg || 'rgba(56, 189, 248, 0.15)',
                              color: mod.color || '#38bdf8'
                            }}
                          >
                            {renderModuleIcon(mod.slug, "w-4 h-4")}
                          </div>

                          <div className="truncate">
                            <div className="text-[11px] sm:text-xs font-bold text-white tracking-wide truncate group-hover:text-white">
                              {mod.name}
                            </div>
                            <div className="text-[10px] text-slate-400 truncate">
                              {mod.tagline}
                            </div>
                          </div>
                        </div>

                        <ArrowRight className="w-3 h-3 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0 ml-1" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Right (4 Cols): IMMUTABLE AUDIT FEED */}
                <div className="lg:col-span-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="h-3.5 w-1 bg-[#00F2FE] rounded-full mr-2 inline-block"></span>
                      <h3 className="text-[11px] sm:text-xs font-serif font-bold uppercase tracking-wider text-white">
                        Ledger Activity Feed
                      </h3>
                    </div>
                    <span className="text-[9px] font-mono text-[#10B981]">● LIVE</span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] space-y-1.5">
                    {RECENT_ACTIVITIES.map((act) => (
                      <div
                        key={act.id}
                        className="p-2 rounded-lg bg-[#0B0D10] border border-[#1E232B] hover:border-white transition-colors space-y-0.5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-white truncate">
                            {act.title}
                          </span>
                          <span className="text-[8px] font-mono px-1.5 py-0.2 rounded bg-[#14181D] text-slate-400 border border-[#22262D]">
                            {act.tag}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[9px] font-mono">
                          <span className="text-[#00F2FE]">{act.actor}</span>
                          <span className="text-slate-400">{act.timestamp}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* VIEW 2: AGENTIC WORKFLOWS INTERACTIVE SIMULATOR (NEW)     */}
          {/* ======================================================== */}
          {activeView === 'workflows' && (
            <div className="space-y-4 animate-fadeIn">
              
              {/* Header Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#22262D] pb-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3.5 w-1 bg-[#38bdf8] rounded-full mr-1.5 inline-block"></span>
                    <h2 className="text-xs sm:text-sm font-serif font-bold uppercase tracking-wider text-white">
                      Agentic Workflows Connecting Business Data
                    </h2>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Autonomous agents execute end-to-end multi-module operations with human-in-the-loop approvals & cryptographic ledger attestation.
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={handleStartSimulation}
                    disabled={simulationRunning}
                    className="btn-3d-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Play className={`w-3 h-3 text-black ${simulationRunning ? 'animate-spin' : ''}`} />
                    <span>{simulationRunning ? 'Executing Live...' : 'Simulate Workflow Run'}</span>
                  </button>
                </div>
              </div>

              {/* Workflow Selectors (Pills) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {AGENTIC_WORKFLOWS_LIST.map((wf) => {
                  const isSelected = wf.slug === selectedWorkflowSlug;
                  return (
                    <button
                      key={wf.id}
                      onClick={() => {
                        setSelectedWorkflowSlug(wf.slug);
                        setSimulatedStepIndex(3);
                        setSimulationRunning(false);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer space-y-1 ${
                        isSelected
                          ? 'bg-[#14181D] border-[#38bdf8] text-white shadow-[0_0_15px_rgba(56,189,248,0.2)]'
                          : 'bg-[#101316] border-[#22262D] text-slate-300 hover:border-white'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[9px] font-mono uppercase">
                        <span className={isSelected ? 'text-[#38bdf8] font-bold' : 'text-slate-400'}>
                          {wf.category}
                        </span>
                        {isSelected && <span className="text-[#10B981]">● ACTIVE</span>}
                      </div>
                      <div className="text-xs font-bold text-white truncate">
                        {wf.title}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Workflow Details & Architecture Node Diagram */}
              <div className="p-3.5 rounded-xl bg-[#101316] border border-[#22262D] space-y-3.5 shadow-lg">
                
                {/* Workflow Summary & Connected Modules */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#1E232B] pb-3">
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-white tracking-wide">
                        {activeWorkflow.title}
                      </h3>
                      <span className="px-2 py-0.5 rounded bg-[#38bdf8]/15 text-[#38bdf8] border border-[#38bdf8]/30 font-mono text-[9px] font-semibold">
                        Trigger: {activeWorkflow.trigger}
                      </span>
                    </div>
                    <p className="text-xs text-white/90 leading-relaxed">
                      {activeWorkflow.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <span className="text-[10px] font-mono text-slate-400 mr-1">Cross-Data Mesh:</span>
                    {activeWorkflow.connectedModules.map((modName, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-[#0B0D10] border border-[#22262D] text-[10px] font-mono text-white"
                      >
                        {modName}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4-Step Interactive Pipeline Flow */}
                <div className="space-y-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold flex items-center justify-between">
                    <span>Autonomous Execution Pipeline (4 Governed Stages)</span>
                    <span className="text-[10px] font-mono text-[#10B981]">
                      Verified Seal: {activeWorkflow.verifiedLedgerHash}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
                    {activeWorkflow.steps.map((step, idx) => {
                      const isPast = idx < simulatedStepIndex;
                      const isCurrent = idx === simulatedStepIndex && simulationRunning;
                      const isCompleted = idx <= simulatedStepIndex;

                      return (
                        <div
                          key={step.id}
                          className={`p-3 rounded-xl border transition-all space-y-2 relative overflow-hidden ${
                            isCurrent
                              ? 'bg-[#14181D] border-[#FF2E93] shadow-[0_0_15px_rgba(255,46,147,0.3)] animate-pulse'
                              : isCompleted
                              ? 'bg-[#101316] border-[#22262D] hover:border-white'
                              : 'bg-[#0B0E11] border-[#1E232B] opacity-60'
                          }`}
                        >
                          {/* Step Header */}
                          <div className="flex items-center justify-between">
                            <span className="w-5 h-5 rounded-full bg-[#1E232B] border border-[#22262D] flex items-center justify-center font-mono text-[10px] font-bold text-white">
                              {step.stepNumber}
                            </span>
                            <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                              isCurrent
                                ? 'bg-[#FF2E93]/20 text-[#FF2E93] border border-[#FF2E93]/40'
                                : isCompleted
                                ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40'
                                : 'bg-[#1E232B] text-slate-500'
                            }`}>
                              {isCurrent ? 'EXECUTING' : isCompleted ? 'VERIFIED ✓' : 'QUEUED'}
                            </span>
                          </div>

                          {/* Step Details */}
                          <div className="space-y-1">
                            <div className="text-xs font-bold text-white leading-tight">
                              {step.name}
                            </div>
                            <div className="text-[10px] text-[#00F2FE] font-mono">
                              {step.agentRole}
                            </div>
                            <p className="text-[10px] text-slate-300 leading-normal line-clamp-3">
                              {step.description}
                            </p>
                          </div>

                          {/* Artifact Badge */}
                          <div className="pt-1.5 border-t border-[#1E232B] text-[9px] font-mono text-slate-400 flex items-center gap-1">
                            <FileText className="w-3 h-3 text-[#FF2E93]" />
                            <span className="truncate">{step.outputType}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Real-Time Telemetry Log Terminal */}
                <div className="p-3 rounded-lg bg-[#07080A] border border-[#1E232B] font-mono text-[10px] space-y-1 overflow-x-auto">
                  <div className="flex items-center justify-between border-b border-[#1E232B] pb-1 text-slate-500">
                    <span>LIVE EXECUTION TELEMETRY STREAM</span>
                    <span className="text-[#10B981]">CRYPTO-SIGNATURE OK</span>
                  </div>
                  <div className="space-y-0.5 max-h-24 overflow-y-auto text-slate-300">
                    {simLogs.map((log, i) => (
                      <div key={i} className="leading-relaxed">
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* VIEW 3: MARKETING STUDIO SUB-VIEW                        */}
          {/* ======================================================== */}
          {activeView === 'marketing' && (
            <div className="space-y-3.5 animate-fadeIn">
              
              <div className="flex items-center justify-between border-b border-[#22262D] pb-2">
                <div className="flex items-center">
                  <span className="h-3.5 w-1 bg-[#FF2E93] rounded-full mr-2 inline-block"></span>
                  <h2 className="text-xs sm:text-sm font-serif font-bold uppercase tracking-wider text-white">
                    Marketing Agent Team & Studio
                  </h2>
                </div>

                <span className="px-2 py-0.5 rounded bg-[#101316] border border-[#22262D] font-mono text-[10px] text-[#F59E0B] flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#F59E0B]" />
                  75,000 Generative Tokens Available
                </span>
              </div>

              {/* Marketing Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Total Spend</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-white">$88,000</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Active Campaigns</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-white">3 Live</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Qualified Leads</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-white">2,190</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Connected Channels</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-[#F59E0B]">6 Active</div>
                </div>
              </div>

              {/* Budget Distribution Bars & Quick Logger */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                <div className="lg:col-span-7 p-3 rounded-xl bg-[#101316] border border-[#22262D] space-y-2.5">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                    Budget Distribution
                  </div>

                  <div className="space-y-2 text-[11px]">
                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-white">Digital Campaigns (Meta & Google)</span>
                        <span className="text-slate-400">$35,000 (39.8%)</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#1E232B] overflow-hidden">
                        <div className="h-full bg-[#FF2E93] rounded-full w-[40%]"></div>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-white">Content Syndication & Video</span>
                        <span className="text-slate-400">$35,000 (39.8%)</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#1E232B] overflow-hidden">
                        <div className="h-full bg-[#00F2FE] rounded-full w-[40%]"></div>
                      </div>
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex justify-between text-[10px] font-mono">
                        <span className="text-white">Out-of-Home & Audio</span>
                        <span className="text-slate-400">$18,000 (20.4%)</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#1E232B] overflow-hidden">
                        <div className="h-full bg-[#10B981] rounded-full w-[20%]"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Logger Form */}
                <div className="lg:col-span-5 p-3 rounded-xl bg-[#101316] border border-[#22262D] space-y-2">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                    Draft Governed Campaign
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <input
                      type="text"
                      defaultValue="Global Expansion Q4"
                      className="w-full px-2.5 py-1.5 rounded-lg bg-[#0B0E11] border border-[#22262D] text-white text-[11px] focus:border-white focus:outline-none"
                    />

                    <button
                      onClick={onOpenDemoModal}
                      className="btn-3d-white w-full font-bold text-xs py-1.5 rounded-lg cursor-pointer"
                    >
                      Deploy via Autonomous Agents
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ======================================================== */}
          {/* VIEW 4: COMPLIANCE & AUDIT ENGINE SUB-VIEW                */}
          {/* ======================================================== */}
          {activeView === 'compliance' && (
            <div className="space-y-3.5 animate-fadeIn">
              
              <div className="flex items-center justify-between border-b border-[#22262D] pb-2">
                <div className="flex items-center">
                  <span className="h-3.5 w-1 bg-[#00F2FE] rounded-full mr-2 inline-block"></span>
                  <h2 className="text-xs sm:text-sm font-serif font-bold uppercase tracking-wider text-white">
                    Continuous Compliance & Audit OS
                  </h2>
                </div>

                <span className="px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 font-mono text-[10px] font-bold">
                  POPIA & ISO 27001 CONTINUOUS SCAN
                </span>
              </div>

              {/* Compliance 4 Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Readiness Score</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-[#00F2FE]">98.6%</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Open Findings</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-white">0</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Overdue CAPA</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-white">0</div>
                </div>
                <div className="p-2.5 rounded-xl bg-[#101316] border border-[#22262D] hover:border-white transition-colors space-y-0.5">
                  <span className="text-[9px] font-mono uppercase text-slate-400">Evidence Vault</span>
                  <div className="text-lg sm:text-xl font-bold font-mono text-[#10B981]">42 Artifacts</div>
                </div>
              </div>

              {/* Requirement Register */}
              <div className="p-3 rounded-xl bg-[#101316] border border-[#22262D] space-y-2">
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-300">
                  Continuous Evidence Register (Cryptographic Proof)
                </div>

                <div className="space-y-1.5">
                  <div className="p-2 rounded-lg bg-[#0B0D10] border border-[#1E232B] hover:border-white transition-colors flex items-center justify-between gap-2 text-xs">
                    <div className="truncate">
                      <div className="text-white font-semibold text-[11px] truncate">
                        POPIA Section 19: Security Measures on Integrity and Confidentiality of Personal Information
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 font-mono text-[9px] shrink-0">
                      CONFORM (SHA-256)
                    </span>
                  </div>

                  <div className="p-2 rounded-lg bg-[#0B0D10] border border-[#1E232B] hover:border-white transition-colors flex items-center justify-between gap-2 text-xs">
                    <div className="truncate">
                      <div className="text-white font-semibold text-[11px] truncate">
                        ISO 27001 A.9: User Access Management & Cryptographic Multi-Tenant Isolation
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40 font-mono text-[9px] shrink-0">
                      CONFORM (SHA-256)
                    </span>
                  </div>
                </div>

                <div className="pt-1 flex justify-end">
                  <button
                    onClick={onOpenDemoModal}
                    className="btn-3d-white font-bold text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
                  >
                    Generate Exportable Audit Package
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

      {/* Bottom Clearance Pill & Watermark Footer Bar */}
      <div className="px-3 sm:px-5 py-2 bg-[#0B0D10] border-t border-[#22262D] flex flex-wrap items-center justify-between gap-2 text-xs select-none">
        <div className="flex items-center gap-2 text-[#10B981] font-mono text-[10px] sm:text-[11px] font-semibold">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
          <span>Cleared Security Clearance: Level 4</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">Zero-Trust Isolation Active</span>
        </div>

        <div className="text-slate-500 font-mono text-[9px] sm:text-[10px] tracking-widest uppercase">
          TRESLE8 ENTERPRISE OS v1.2
        </div>
      </div>

      {/* Module Information Modal */}
      {selectedModule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-lg p-5 rounded-2xl bg-[#101316] border border-[#22262D] space-y-3.5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#22262D] pb-2.5">
              <div className="flex items-center space-x-2.5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    backgroundColor: selectedModule.pastelBg || 'rgba(56, 189, 248, 0.15)',
                    color: selectedModule.color || '#38bdf8'
                  }}
                >
                  {renderModuleIcon(selectedModule.slug, "w-4 h-4")}
                </div>
                <div>
                  <h3 className="text-sm font-serif font-bold text-white uppercase tracking-wide">
                    {selectedModule.name}
                  </h3>
                  <div className="text-[10px] font-mono text-[#00F2FE]">
                    {selectedModule.tagline}
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedModule(null)}
                className="text-slate-400 hover:text-white text-xs font-mono px-2 py-0.5 rounded bg-[#1E232B] cursor-pointer"
              >
                ESC
              </button>
            </div>

            <p className="text-xs text-white/90 leading-relaxed font-sans">
              {selectedModule.description}
            </p>

            {/* Features list */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] font-mono uppercase text-slate-400 font-semibold">
                Autonomous Capabilities:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] text-slate-300">
                {selectedModule.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0 mt-0.5" />
                    <span className="leading-tight">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Architectural Seam & Entitlement */}
            <div className="p-2.5 rounded-lg bg-[#0B0D10] border border-[#1E232B] space-y-1 text-[10px] font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">Architectural Seam:</span>
                <span className="text-white">{selectedModule.specs.architecturalSeam}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Entitlement Key:</span>
                <span className="text-[#38bdf8]">{selectedModule.specs.entitlementKey}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Audit Ledger:</span>
                <span className="text-[#F59E0B]">{selectedModule.specs.auditLedgerEvents}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                onClick={() => setSelectedModule(null)}
                className="btn-3d-carbon text-xs px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedModule(null);
                  onOpenDemoModal?.();
                }}
                className="btn-3d-white text-xs font-bold px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                Provision {selectedModule.shortName || selectedModule.name}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

