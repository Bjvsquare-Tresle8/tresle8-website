import React from 'react';
import { ThreeDButton } from '../common/ThreeDButton';
import { CoreHubDashboard } from './CoreHubDashboard';

interface SlantedDashboardShowcaseProps {
  isActive?: boolean;
  onOpenDemoModal: () => void;
}

export const SlantedDashboardShowcase: React.FC<SlantedDashboardShowcaseProps> = ({
  onOpenDemoModal
}) => {
  return (
    <div
      id="dashboard-showcase"
      className="relative w-full max-w-full py-6 sm:py-10 bg-[#07080A] text-white overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[250px] rounded-full bg-[#FF2E93]/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[200px] rounded-full bg-[#00F2FE]/5 blur-[90px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-3 sm:px-6 space-y-4 sm:space-y-6">
        
        {/* Compact Showcase Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1E232B] pb-3 sm:pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-3.5 w-1 bg-[#38bdf8] rounded-full inline-block"></span>
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-[#38bdf8] uppercase">
                Unified Enterprise Operating System
              </span>
              <span className="hidden sm:inline-block text-[#22262D]">•</span>
              <span className="text-[10px] font-mono text-[#00F2FE]">
                Cross-Data Agentic Workflows Active
              </span>
            </div>

            <h2 className="text-lg sm:text-2xl lg:text-3xl font-serif font-bold uppercase tracking-wider text-white leading-tight">
              TRESLE8 Management Dashboard
            </h2>
          </div>

          {/* Quick Action */}
          <div className="flex items-center gap-2 shrink-0">
            <ThreeDButton onClick={onOpenDemoModal} variant="primary">
              Launch Live OS Demo
            </ThreeDButton>
          </div>
        </div>

        {/* Live Interactive Core Hub Dashboard Component */}
        <div className="relative group w-full max-w-full overflow-hidden">
          {/* Subtle Outer Ambient Specular Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FF2E93]/15 via-[#00F2FE]/10 to-[#3B82F6]/15 rounded-2xl blur-xl opacity-60 pointer-events-none" />
          
          {/* Core Hub Dashboard Render */}
          <div className="relative z-10 w-full max-w-full">
            <CoreHubDashboard onOpenDemoModal={onOpenDemoModal} />
          </div>
        </div>

      </div>
    </div>
  );
};
