"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/motion";

/** Lightweight canvas snowfall. Pauses when off-screen; draws a single still frame for reduced motion. */
export function Snowfall({ density = 90, color = "255,250,240", className = "" }: { density?: number; color?: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0,
      h = 0,
      raf = 0,
      visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type F = { x: number; y: number; r: number; s: number; d: number; o: number };
    let flakes: F[] = [];
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((density * w) / 1400);
      flakes = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.6,
        s: Math.random() * 0.6 + 0.25,
        d: Math.random() * Math.PI * 2,
        o: Math.random() * 0.5 + 0.35,
      }));
    };
    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        if (step) {
          f.d += 0.01;
          f.y += f.s;
          f.x += Math.sin(f.d) * 0.35;
          if (f.y > h + 5) {
            f.y = -5;
            f.x = Math.random() * w;
          }
        }
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color},${f.o})`;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    const loop = () => {
      if (visible) draw(true);
      raf = requestAnimationFrame(loop);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (reduced) draw(false);
    else loop();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density, color, reduced]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
