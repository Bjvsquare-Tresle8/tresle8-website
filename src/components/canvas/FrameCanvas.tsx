import React, { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 300;

// Pre-generated static URLs for 300 high-res frames (/bg/ezgif-frame-001.webp ... /bg/ezgif-frame-300.webp)
const frameUrls = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
  const frameNum = String(i + 1).padStart(3, '0');
  return `/bg/ezgif-frame-${frameNum}.webp`;
});

interface FrameCanvasProps {
  scrollProgress: number;
}

export const FrameCanvas: React.FC<FrameCanvasProps> = ({ scrollProgress }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const containerRef = useRef<HTMLDivElement>(null!);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const lastDrawnIndexRef = useRef<number>(-1);
  const scrollProgressRef = useRef(scrollProgress);

  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  // Preload all 300 high-res WebP background frames into image cache
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = new Array(frameUrls.length);

    frameUrls.forEach((url, idx) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        loadedImages[idx] = img;
      };
      loadedImages[idx] = img;
    });

    imagesRef.current = loadedImages;
  }, []);

  // Imperative 60fps Canvas Render Loop (Decoupled from React render cycle)
  useEffect(() => {
    let animId: number;

    const render = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas) {
        animId = requestAnimationFrame(render);
        return;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        animId = requestAnimationFrame(render);
        return;
      }

      const sp = scrollProgressRef.current;

      // Update container opacity for fade-to-black transition near section 6
      if (container) {
        const opacity = sp >= 0.74 ? Math.max(0, 1 - (sp - 0.74) * 8.5) * 0.95 : 0.95;
        container.style.opacity = String(opacity);
      }

      // Calculate target frame index (0 to 299)
      const targetIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(sp * (TOTAL_FRAMES - 1)))
      );

      // Avoid re-drawing identical frame bitmap
      if (targetIndex !== lastDrawnIndexRef.current) {
        let img = imagesRef.current[targetIndex];

        // Fallback to nearest loaded image if target frame is pending
        if (!img || !img.complete || img.naturalWidth === 0) {
          for (let dist = 1; dist < TOTAL_FRAMES; dist++) {
            const prevIdx = targetIndex - dist;
            const nextIdx = targetIndex + dist;

            if (prevIdx >= 0 && imagesRef.current[prevIdx]?.complete && imagesRef.current[prevIdx]?.naturalWidth > 0) {
              img = imagesRef.current[prevIdx];
              break;
            }
            if (nextIdx < TOTAL_FRAMES && imagesRef.current[nextIdx]?.complete && imagesRef.current[nextIdx]?.naturalWidth > 0) {
              img = imagesRef.current[nextIdx];
              break;
            }
          }
        }

        if (img && img.complete && img.naturalWidth > 0) {
          const width = window.innerWidth;
          const height = window.innerHeight;

          if (canvas.width !== width || canvas.height !== height) {
            canvas.width = width;
            canvas.height = height;
          }

          ctx.clearRect(0, 0, width, height);

          // High-resolution object-fit cover scaling
          const imgRatio = img.naturalWidth / img.naturalHeight;
          const canvasRatio = width / height;

          let drawW: number, drawH: number, drawX: number, drawY: number;

          if (canvasRatio > imgRatio) {
            drawW = width;
            drawH = width / imgRatio;
            drawX = 0;
            drawY = (height - drawH) / 2;
          } else {
            drawH = height;
            drawW = height * imgRatio;
            drawX = (width - drawW) / 2;
            drawY = 0;
          }

          ctx.drawImage(img, drawX, drawY, drawW, drawH);
          lastDrawnIndexRef.current = targetIndex;
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    const handleResize = () => {
      lastDrawnIndexRef.current = -1; // force redraw on resize
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#07080A] transition-opacity duration-300 ease-out"
    >
      {/* 2D Canvas for 300 High-Res WebP background frames */}
      <canvas ref={canvasRef} className="w-full h-full block object-cover" />
      
      {/* Subtle vignette tint to ensure text popups remain readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#07080A]/75 via-transparent to-[#07080A]/85 pointer-events-none" />
    </div>
  );
};
