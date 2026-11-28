"use client";

import { useEffect, useRef } from "react";

// A slow, warm wave of dots behind the hero. Drawn on a canvas, paused when off screen
// or when the tab is hidden, and frozen for visitors who prefer reduced motion.
export function DotField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = true;
    const gap = 16;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      const time = t / 2400;
      const cx = w / 2, cy = h * 0.46;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const dx = (x - cx) / w, dy = (y - cy) / h;
          const dist = Math.sqrt(dx * dx * 1.4 + dy * dy * 2.2);
          if (dist > 0.62) continue;
          const wave = Math.sin(x / 90 + time) * Math.cos(y / 70 - time * 0.8);
          const oy = wave * 5;
          const fade = 1 - dist / 0.62;
          const a = (0.12 + 0.3 * (wave * 0.5 + 0.5)) * fade;
          ctx.fillStyle = `rgba(255, 196, 150, ${a.toFixed(3)})`;
          ctx.fillRect(x, y + oy, 1.4, 1.4);
        }
      }
    };

    const loop = (t: number) => {
      if (visible && !document.hidden) draw(t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (still) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (still) draw(0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
