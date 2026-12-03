"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/motion";

/** Procedural gift-box opening loader. Skippable; replaced by a short fade with reduced motion. */
export function Loader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [gone, setGone] = useState(false);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      document.documentElement.style.overflow = "hidden";
      const finish = () => {
        document.documentElement.style.overflow = "";
        setGone(true);
        onDone();
      };
      if (reduced) {
        tl.current = gsap.timeline({ onComplete: finish }).to(root.current, { autoAlpha: 0, duration: 0.5, delay: 0.6 });
        return;
      }
      const q = gsap.utils.selector(root);
      tl.current = gsap
        .timeline({ onComplete: finish, defaults: { ease: "power3.out" } })
        .from(q(".ld-box"), { y: 60, autoAlpha: 0, duration: 0.9 })
        .from(q(".ld-word"), { yPercent: 110, duration: 0.8, stagger: 0.06 }, "-=0.5")
        .to(q(".ld-bow"), { scale: 0, rotate: 40, transformOrigin: "50% 80%", duration: 0.5, ease: "back.in(2)" }, "+=0.15")
        .to(q(".ld-ribbon-v"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.45, ease: "power2.in" }, "<0.2")
        .to(q(".ld-lid"), { y: -160, x: 90, rotate: 24, autoAlpha: 0, transformOrigin: "100% 100%", duration: 0.9, ease: "power2.inOut" }, "-=0.05")
        .fromTo(q(".ld-glow"), { scale: 0.2, autoAlpha: 0 }, { scale: 1.6, autoAlpha: 1, duration: 0.8 }, "<0.25")
        .from(q(".ld-spark"), { y: 0, autoAlpha: 0, scale: 0, duration: 1, stagger: 0.04, ease: "expo.out" }, "<")
        .to(q(".ld-spark"), { autoAlpha: 0, duration: 0.6 }, "-=0.3")
        .to(root.current, { clipPath: "circle(0% at 50% 55%)", duration: 1, ease: "expo.inOut" }, "-=0.2");
    },
    { scope: root, dependencies: [reduced] },
  );

  if (gone) return null;

  return (
    <div
      ref={root}
      role="status"
      aria-live="polite"
      aria-label="Opening The Agni Tales"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#1c0a10]"
      style={{ clipPath: "circle(150% at 50% 55%)" }}
    >
      <div className="relative">
        <div className="ld-glow pointer-events-none absolute left-1/2 top-[38%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,140,.85),rgba(255,160,60,.25)_45%,transparent_70%)] opacity-0" />
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (i / 14) * Math.PI * 2;
          return (
            <span
              key={i}
              className="ld-spark absolute left-1/2 top-[40%] h-1.5 w-1.5 rounded-full bg-[#ffe7a8]"
              style={{ transform: `translate(${Math.cos(a) * 140}px, ${Math.sin(a) * 110 - 40}px)` }}
            />
          );
        })}
        <svg className="ld-box relative" width="220" height="220" viewBox="0 0 220 220" aria-hidden>
          <defs>
            <linearGradient id="ldb" x1="0" x2="1">
              <stop offset="0" stopColor="#5a1022" />
              <stop offset=".5" stopColor="#8a1d36" />
              <stop offset="1" stopColor="#5a1022" />
            </linearGradient>
            <linearGradient id="ldg" x1="0" x2="1">
              <stop offset="0" stopColor="#b88a2e" />
              <stop offset=".5" stopColor="#f3d98f" />
              <stop offset="1" stopColor="#b88a2e" />
            </linearGradient>
          </defs>
          <rect x="40" y="100" width="140" height="100" rx="6" fill="url(#ldb)" />
          <rect x="100" y="100" width="20" height="100" fill="url(#ldg)" />
          <g className="ld-lid">
            <rect x="32" y="78" width="156" height="30" rx="6" fill="url(#ldb)" />
            <rect x="100" y="78" width="20" height="30" fill="url(#ldg)" />
            <rect className="ld-ribbon-v" x="100" y="60" width="20" height="20" fill="url(#ldg)" />
            <g className="ld-bow">
              <path d="M110 74 C80 40, 56 60, 76 78 Z" fill="url(#ldg)" />
              <path d="M110 74 C140 40, 164 60, 144 78 Z" fill="url(#ldg)" />
              <circle cx="110" cy="74" r="8" fill="#e8c46c" />
            </g>
          </g>
        </svg>
      </div>
      <div className="mt-6 overflow-hidden text-center">
        <p className="font-serif text-4xl text-ivory sm:text-5xl">
          {"The Agni Tales".split(" ").map((w, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span className="ld-word inline-block px-1.5">{w}</span>
            </span>
          ))}
        </p>
        <p className="mt-2 overflow-hidden font-serif text-lg italic text-gold-soft">
          <span className="ld-word inline-block">Every Flame Tells a Story</span>
        </p>
      </div>
      <button
        type="button"
        className="btn btn-ghost absolute bottom-8 right-8 text-xs"
        onClick={() => tl.current?.progress(1)}
      >
        Skip intro
      </button>
    </div>
  );
}
