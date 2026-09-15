import React, { useState, useEffect, useRef } from 'react';
import { FrameCanvas } from './components/canvas/FrameCanvas';
import { NeuralMeshCursor } from './components/canvas/NeuralMeshCursor';
import { Header } from './components/Header';
import { AlternatingSections } from './components/sections/AlternatingSections';

export function App() {
  const [smoothScrollProgress, setSmoothScrollProgress] = useState(0);
  const targetScrollProgressRef = useRef(0);
  const currentScrollProgressRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    const isMobileDevice = window.innerWidth < 768 || 'ontouchstart' in window;

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        targetScrollProgressRef.current = Math.min(
          1.0,
          Math.max(0.0, window.scrollY / totalScroll)
        );
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 60fps Native Inertia Scroll Scrub Loop
    const animate = () => {
      const diff = targetScrollProgressRef.current - currentScrollProgressRef.current;

      if (Math.abs(diff) > 0.0001) {
        const lerpFactor = isMobileDevice ? 0.60 : 0.30;
        currentScrollProgressRef.current += diff * lerpFactor;

        if (Math.abs(targetScrollProgressRef.current - currentScrollProgressRef.current) < 0.0001) {
          currentScrollProgressRef.current = targetScrollProgressRef.current;
        }

        setSmoothScrollProgress(currentScrollProgressRef.current);
      }

      rafIdRef.current = requestAnimationFrame(animate);
    };

    rafIdRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const handleOpenDemoModal = () => {
    const accessSection = document.getElementById('access');
    if (accessSection) {
      accessSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-[500vh] bg-[#07080A] text-slate-100 selection:bg-[#FF2E93] selection:text-white overflow-x-hidden w-full max-w-full font-sans">
      
      {/* 1. Background 3D Frame Sequence Scrubbed by Fast Imperative Loop (z-0) */}
      <FrameCanvas scrollProgress={smoothScrollProgress} />

      {/* 2. Faint Neural Mesh Pointer Animation Overlay (z-1) */}
      <NeuralMeshCursor />

      {/* 3. Fixed Top Header (z-50) */}
      <Header onOpenDemoModal={handleOpenDemoModal} />

      {/* 4. Glassmorphic Cards Container with Explicit Stacking Context Isolation (z-20 / z-30 isolate) */}
      <main className="relative z-20 overflow-x-hidden w-full max-w-full">
        <AlternatingSections
          scrollProgress={smoothScrollProgress}
          onOpenDemoModal={handleOpenDemoModal}
        />
      </main>

    </div>
  );
}

export default App;
