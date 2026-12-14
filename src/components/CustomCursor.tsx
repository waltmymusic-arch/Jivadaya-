import React, { useEffect, useState, useRef } from 'react';

interface WaterDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export const CustomCursor: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const mousePosRef = useRef({ x: -100, y: -100 });
  const prevPosRef = useRef({ x: -100, y: -100 });
  const smoothHeadRef = useRef({ x: -100, y: -100 });
  const isHoveredRef = useRef(false);

  // Mouse tracking & direct transform (zero React re-render per pixel)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;
      mousePosRef.current = { x, y };

      if (dotRef.current) {
        const offset = isHoveredRef.current ? 8 : 4;
        dotRef.current.style.transform = `translate3d(${x - offset}px, ${y - offset}px, 0)`;
      }

      const target = e.target as HTMLElement | null;
      const hovered = Boolean(
        target &&
          (target.tagName === 'BUTTON' ||
            target.tagName === 'A' ||
            target.tagName === 'INPUT' ||
            target.closest('button') ||
            target.closest('a') ||
            target.closest('.interactive-card'))
      );

      if (hovered !== isHoveredRef.current) {
        isHoveredRef.current = hovered;
        setIsHovered(hovered);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Transparent Water Liquid Physics Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const drops: WaterDrop[] = [];

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    let isRunning = false;

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        render();
      }
    };

    const onMoveWake = () => {
      startLoop();
    };
    window.addEventListener('mousemove', onMoveWake, { passive: true });

    const render = () => {
      const mx = mousePosRef.current.x;
      const my = mousePosRef.current.y;

      // Smooth lag interpolation for fluid inertia
      smoothHeadRef.current.x += (mx - smoothHeadRef.current.x) * 0.25;
      smoothHeadRef.current.y += (my - smoothHeadRef.current.y) * 0.25;

      const dx = mx - prevPosRef.current.x;
      const dy = my - prevPosRef.current.y;
      const dist = Math.hypot(dx, dy);

      // Check if settled to save CPU
      const headDist = Math.hypot(mx - smoothHeadRef.current.x, my - smoothHeadRef.current.y);
      if (dist < 0.1 && headDist < 0.5 && drops.length === 0) {
        ctx.clearRect(0, 0, width, height);
        isRunning = false;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Spawn soft transparent water droplets along cursor movement
      if (mx > 0 && my > 0 && dist > 1.2) {
        if (drops.length > 25) {
          drops.shift();
        }

        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.5;
        const speed = Math.min(3, dist * 0.15);

        drops.push({
          x: mx + (Math.random() - 0.5) * 4,
          y: my + (Math.random() - 0.5) * 4,
          vx: -Math.cos(angle) * speed * 0.25 + (Math.random() - 0.5) * 0.4,
          vy: -Math.sin(angle) * speed * 0.25 + (Math.random() - 0.5) * 0.4,
          radius: Math.min(18, 6 + dist * 0.35),
          maxRadius: Math.min(22, 8 + dist * 0.4),
          alpha: 0.35,
        });

        prevPosRef.current = { x: mx, y: my };
      }

      // Draw trailing liquid water droplets
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.x += d.vx;
        d.y += d.vy;
        d.alpha -= 0.018;

        if (d.alpha <= 0) {
          drops.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);

        // Soft water glass highlight fill
        ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * 0.18})`;
        ctx.strokeStyle = `rgba(255, 255, 255, ${d.alpha * 0.4})`;
        ctx.lineWidth = 1;
        ctx.fill();
        ctx.stroke();

        ctx.restore();
      }

      // Draw central fluid liquid head droplet (transparent water lens)
      if (mx > 0 && my > 0) {
        const hx = smoothHeadRef.current.x;
        const hy = smoothHeadRef.current.y;
        const headRadius = isHovered ? 20 : 13;

        ctx.save();
        ctx.beginPath();
        ctx.arc(hx, hy, headRadius, 0, Math.PI * 2);

        // Liquid water reflection gradient
        const grad = ctx.createRadialGradient(
          hx - headRadius * 0.3,
          hy - headRadius * 0.3,
          1,
          hx,
          hy,
          headRadius
        );
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
        grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.1)');
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.22)');

        ctx.fillStyle = grad;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.25)';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.stroke();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMoveWake);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Clean transparent water cursor trail canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[9998] hidden md:block"
      />

      {/* Subtle glass water center dot */}
      <div
        ref={dotRef}
        className={`fixed pointer-events-none z-[9999] rounded-full will-change-transform hidden md:block ${
          isHovered
            ? 'w-4 h-4 bg-white/20 border border-white/70 shadow-[0_0_8px_rgba(255,255,255,0.4)]'
            : 'w-2 h-2 bg-white/50 border border-white/80 shadow-[0_0_4px_rgba(255,255,255,0.3)]'
        }`}
        style={{
          transform: 'translate3d(-100px, -100px, 0)',
        }}
      />
    </>
  );
};





