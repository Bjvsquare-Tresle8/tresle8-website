import React, { useRef, useState, useEffect } from 'react';

interface GlassSectionCardProps {
  sectionTag: string;
  title: string;
  subtitle?: string;
  baseImgUrl: string;
  colorImgUrl: string;
  children: React.ReactNode;
  alignSide: 'left' | 'right' | 'center';
  isActive?: boolean;
}

export const GlassSectionCard: React.FC<GlassSectionCardProps> = ({
  sectionTag,
  title,
  subtitle,
  baseImgUrl,
  colorImgUrl,
  children,
  alignSide
}) => {
  const cardRef = useRef<HTMLDivElement>(null!);
  const colorLayerRef = useRef<HTMLDivElement>(null!);
  const [tilt, setTilt] = useState({ rotX: 0, rotY: 0 });
  const [scrollFadeOpacity, setScrollFadeOpacity] = useState(1);
  const [scrollFadeTranslateY, setScrollFadeTranslateY] = useState(0);

  const isMobile = typeof window !== 'undefined' && (window.innerWidth < 640 || 'ontouchstart' in window);

  const baseRotX = isMobile ? 1 : 4;
  const baseRotY = isMobile ? 0 : alignSide === 'left' ? 6 : alignSide === 'right' ? -6 : 0;

  // Real-time viewport position listener: cards stay 100% visible and only fade when reaching the top of the screen
  useEffect(() => {
    const handleScroll = () => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      
      // Card is in normal view area (top is below 90px from viewport top)
      if (rect.top >= 90) {
        setScrollFadeOpacity(1);
        setScrollFadeTranslateY(0);
      } else {
        // Card is reaching and passing the top of the screen (90px down to -160px)
        const progress = (rect.top + 160) / 250;
        const clampedOpacity = Math.max(0, Math.min(1, progress));
        setScrollFadeOpacity(clampedOpacity);
        setScrollFadeTranslateY((1 - clampedOpacity) * -16);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const colorLayer = colorLayerRef.current;
    if (!card || !colorLayer) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const maskStyle = `radial-gradient(ellipse 200px 150px at ${x}px ${y}px, black 0%, rgba(0,0,0,0.8) 30%, rgba(0,0,0,0.2) 65%, transparent 100%)`;

    colorLayer.style.opacity = '1';
    colorLayer.style.maskImage = maskStyle;
    colorLayer.style.webkitMaskImage = maskStyle;

    if (!isMobile) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const normX = (x - centerX) / centerX;
      const normY = (y - centerY) / centerY;

      setTilt({
        rotX: normY * -2,
        rotY: normX * 3
      });
    }
  };

  const handlePointerLeave = () => {
    if (colorLayerRef.current) {
      colorLayerRef.current.style.opacity = '0';
    }
    setTilt({ rotX: 0, rotY: 0 });
  };

  const alignClass =
    alignSide === 'left'
      ? 'justify-center sm:justify-start'
      : alignSide === 'right'
      ? 'justify-center sm:justify-end'
      : 'justify-center';

  const currentRotX = baseRotX + tilt.rotX;
  const currentRotY = baseRotY + tilt.rotY;

  return (
    <div className={`relative z-30 w-full max-w-7xl mx-auto flex ${alignClass} items-end px-3 sm:px-8 pt-12 sm:pt-20 pb-4 sm:pb-8 [perspective:1200px] overflow-visible`}>
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerMove}
        style={{
          transform: `rotateX(${currentRotX}deg) rotateY(${currentRotY}deg) translateY(${scrollFadeTranslateY}px) translateZ(0px)`,
          transformStyle: 'preserve-3d',
          isolation: 'isolate',
          opacity: scrollFadeOpacity,
          pointerEvents: scrollFadeOpacity < 0.1 ? 'none' : 'auto'
        }}
        className="relative z-30 isolate w-full max-w-[calc(100vw-1.25rem)] sm:max-w-xl rounded-2xl border border-[#22262D] hover:border-white bg-[#101316] backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] transition-[border-color,background-color] duration-300 ease-out select-none overflow-hidden"
      >
        {/* 1. Opaque Dark Graphite Carbon Layer */}
        <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden z-0">
          <img
            src={baseImgUrl}
            alt={title}
            className="w-full h-full object-cover filter grayscale contrast-125 brightness-75 opacity-30"
          />
          {/* Graphite solid overlay protecting contrast and isolating content */}
          <div className="absolute inset-0 bg-[#101316]/90" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#101316]/95 via-[#101316]/85 to-[#101316]" />
        </div>

        {/* 2. Full Color Image Revealed via Organic Interactive Mask */}
        <div
          ref={colorLayerRef}
          className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden opacity-0 transition-opacity duration-300 ease-out z-10"
        >
          <img
            src={colorImgUrl}
            alt={`${title} color reveal`}
            className="w-full h-full object-cover filter brightness-110 saturate-140 blur-[0.5px] opacity-60"
          />
          <div className="absolute inset-0 bg-[#FF2E93]/5 mix-blend-screen" />
        </div>

        {/* 3. Executive Card Content Layout */}
        <div className="relative z-20 p-5 sm:p-7 space-y-4 [transform:translateZ(10px)]">
          
          {/* Section Indicator: Vertical pink bar on left + Monospace Tag */}
          <div className="flex items-center justify-between border-b border-[#22262D] pb-3">
            <div className="flex items-center">
              <span className="h-4 w-1 bg-[#FF2E93] rounded-full mr-2 inline-block"></span>
              <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-slate-300">
                {sectionTag}
              </span>
            </div>
            <span className="text-[10px] font-mono text-slate-400">TRESLE8 // OS</span>
          </div>

          {/* Title in Serif & Subtitle */}
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif uppercase tracking-wider text-white leading-snug drop-shadow-md">
              {title}
            </h2>
            {subtitle && (
              <p className="text-slate-300 text-xs font-sans mt-1.5 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          {/* Card Body */}
          <div className="pt-1">{children}</div>
        </div>

      </div>
    </div>
  );
};
