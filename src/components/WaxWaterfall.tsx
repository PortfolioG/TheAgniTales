"use client";

import { useMemo, useRef } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/motion";

/** Scroll-scrubbed molten-wax waterfall: procedural SVG streams with a gooey liquid filter. */
export function WaxWaterfall() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const streams = useMemo(() => {
    // deterministic pseudo-random so SSR and client match
    let seed = 7;
    const r = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    return Array.from({ length: 22 }, (_, i) => ({
      x: (i / 21) * 1600 + (r() - 0.5) * 40,
      w: 26 + r() * 46,
      len: 380 + r() * 520,
      delay: r(),
      drop: r() > 0.4,
    }));
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      if (reduced) {
        gsap.set(q(".ww-stream"), { scaleY: 1 });
        gsap.set(q(".ww-pool"), { yPercent: 0 });
        gsap.set(q(".ww-line, .ww-candle"), { autoAlpha: 1, y: 0 });
        return;
      }
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=220%", scrub: 1, pin: q(".ww-pin")[0], anticipatePin: 1 },
      });
      q(".ww-stream").forEach((el, i) => {
        tl.fromTo(el, { scaleY: 0 }, { scaleY: 1, duration: 1, ease: "power1.in" }, streams[i].delay * 0.8);
      });
      tl.fromTo(q(".ww-drop"), { y: -200, autoAlpha: 0 }, { y: 900, autoAlpha: 1, duration: 1.2, stagger: 0.03 }, 0.3)
        .fromTo(q(".ww-pool"), { yPercent: 100 }, { yPercent: 0, duration: 1.4 }, 0.6)
        .fromTo(q(".ww-line"), { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.4 }, 0.2)
        .fromTo(q(".ww-candle"), { y: 220, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "power2.out" }, 1.5)
        .to(q(".ww-gloss"), { xPercent: 120, duration: 1.2 }, 1.2);
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section ref={root} aria-labelledby="ww-title" className="relative bg-[#14070b]">
      <div className="ww-pin relative h-[100svh] overflow-hidden">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMin slice" aria-hidden>
          <defs>
            <filter id="goo">
              <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b" />
              <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" />
            </filter>
            <linearGradient id="wwg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3d98f" />
              <stop offset=".45" stopColor="#c9a24a" />
              <stop offset="1" stopColor="#7a1730" />
            </linearGradient>
            <linearGradient id="wwp" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a8304a" />
              <stop offset="1" stopColor="#3a0a16" />
            </linearGradient>
          </defs>
          <g filter="url(#goo)">
            <rect x="0" y="-40" width="1600" height="70" fill="#f3d98f" />
            {streams.map((s, i) => (
              <g key={i} className="ww-stream" style={{ transformOrigin: `${s.x}px 0px` }}>
                <rect x={s.x - s.w / 2} y="0" width={s.w} height={s.len} rx={s.w / 2} fill="url(#wwg)" />
                <circle cx={s.x} cy={s.len} r={s.w * 0.62} fill="url(#wwg)" />
              </g>
            ))}
            {streams.filter((s) => s.drop).map((s, i) => (
              <circle key={i} className="ww-drop" cx={s.x} cy={s.len + 40} r={s.w * 0.35} fill="#c9a24a" />
            ))}
            <g className="ww-pool">
              <path d="M0 760 C200 720 340 800 560 760 C780 720 920 800 1140 760 C1320 728 1460 790 1600 760 V1000 H0Z" fill="url(#wwp)" />
            </g>
          </g>
          <g className="ww-pool">
            <path className="ww-gloss" d="M-400 770 C-250 740 -150 790 0 770" stroke="#fff" strokeOpacity=".3" strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
        </svg>

        <div className="pointer-events-none absolute left-[-10%] top-1/2 z-[5] h-[80%] w-[85%] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(20,7,11,.88),rgba(20,7,11,.5)_60%,transparent)]" aria-hidden />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6">
          <h2 id="ww-title" className="font-serif text-[13vw] leading-[0.88] text-ivory [text-shadow:0_2px_4px_rgba(20,7,11,.9),0_8px_40px_rgba(20,7,11,.95)] sm:text-[9vw] lg:text-[7.5rem]">
            <span className="ww-line block">Slow-poured.</span>
            <span className="ww-line block italic text-[#ffe9b0]">Hand-finished.</span>
            <span className="ww-line block">Made to glow.</span>
          </h2>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/candles/swirl-candle.webp"
          alt="Swirl candle rising from a pool of molten wax"
          className="ww-candle candle-shadow absolute bottom-[6%] right-[8%] z-10 w-[32vw] max-w-[300px] min-w-[150px]"
          loading="lazy"
        />
      </div>
    </section>
  );
}
