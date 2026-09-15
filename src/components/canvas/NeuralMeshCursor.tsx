import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export const NeuralMeshCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const mouseRef = useRef({ x: -500, y: -500, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
    
    // Subdued, subtle parameters for mobile devices
    const NODE_COUNT = isMobile ? 14 : 45;
    const MAX_DIST = isMobile ? 90 : 160;
    const MOUSE_REACH = isMobile ? 110 : 240;
    const nodes: Node[] = [];

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    // Initialize floating neural nodes
    for (let i = 0; i < NODE_COUNT; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (isMobile ? 0.4 : 0.8),
        vy: (Math.random() - 0.5) * (isMobile ? 0.4 : 0.8),
        radius: isMobile ? Math.random() * 1.2 + 1 : Math.random() * 2 + 1.5
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handlePointerLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerleave', handlePointerLeave);

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const mouse = mouseRef.current;

      // 1. Faint Spotlight around cursor
      if (mouse.active && !isMobile) {
        const radGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          180
        );
        radGlow.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
        radGlow.addColorStop(0.5, 'rgba(168, 85, 247, 0.08)');
        radGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = radGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Update & Draw Floating Neural Nodes
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;

        // Bounce off screen boundaries
        if (node.x < 0 || node.x > w) node.vx *= -1;
        if (node.y < 0 || node.y > h) node.vy *= -1;

        if (!isMobile) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#38bdf8';
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = isMobile ? 'rgba(56, 189, 248, 0.3)' : 'rgba(56, 189, 248, 0.7)';
        ctx.fill();

        ctx.shadowBlur = 0;
      });

      // 3. Draw Interconnecting Web Lines between Nodes
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MAX_DIST) {
            const alpha = (1 - dist / MAX_DIST) * (isMobile ? 0.12 : 0.35);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = isMobile ? 0.7 : 1.0;
            ctx.stroke();
          }
        }

        // 4. Draw Faint Lines connecting Mouse Pointer to Nearby Nodes
        if (mouse.active) {
          const dx = mouse.x - nodes[i].x;
          const dy = mouse.y - nodes[i].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < MOUSE_REACH) {
            const alpha = (1 - dist / MOUSE_REACH) * (isMobile ? 0.20 : 0.75);
            
            if (!isMobile) {
              ctx.shadowBlur = 10;
              ctx.shadowColor = '#c084fc';
            }

            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(nodes[i].x, nodes[i].y);
            ctx.strokeStyle = `rgba(192, 132, 252, ${alpha})`;
            ctx.lineWidth = isMobile ? 0.8 : 1.5;
            ctx.stroke();

            ctx.shadowBlur = 0;
          }
        }
      }

      // 5. Faint Mouse Cursor Core Dot
      if (mouse.active) {
        if (!isMobile) {
          ctx.shadowBlur = 15;
          ctx.shadowColor = '#38bdf8';
        }

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, isMobile ? 2.5 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = isMobile ? 'rgba(56, 189, 248, 0.5)' : '#38bdf8';
        ctx.fill();

        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ zIndex: 1 }}
      className="fixed inset-0 w-full h-full pointer-events-none opacity-40 sm:opacity-85"
    />
  );
};
