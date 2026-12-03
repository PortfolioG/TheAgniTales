"use client";

import { useRef } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/motion";

const CHAPTERS = [
  { n: "01", t: "The pour", d: "Wax is melted low and slow, then poured in a single steady ribbon so the surface sets smooth." },
  { n: "02", t: "The mould", d: "Each shape — a tree, a train, a rose — sets in its own mould before being released by hand." },
  { n: "03", t: "The wick", d: "A wick is centred and held straight while the wax cools, so the flame burns where it should." },
  { n: "04", t: "The glow", d: "Finished, trimmed and checked. Then it waits for its moment on your table." },
];

/** Cinematic candle-making story: pinned horizontal chapters with procedural, scroll-scrubbed scenes. */
export function Story() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      if (reduced) {
        gsap.set(q(".st-pour-stream"), { scaleY: 1 });
        gsap.set(q(".st-fill"), { scaleY: 1 });
        gsap.set(q(".st-wick"), { y: 0 });
        gsap.set(q(".st-glow"), { autoAlpha: 1 });
        return;
      }
      mm.add("(min-width: 0px)", () => {
        const track = q(".st-track")[0] as HTMLElement;
        const shift = () => track.scrollWidth - window.innerWidth;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${shift() * 1.2}`, scrub: 1, pin: q(".st-pin")[0], invalidateOnRefresh: true },
        });
        tl.to(track, { x: () => -shift(), duration: 3 }, 0)
          // scene 1: jug tilts, stream pours, mould fills
          .fromTo(q(".st-jug"), { rotate: 0 }, { rotate: -38, duration: 0.35 }, 0)
          .fromTo(q(".st-pour-stream"), { scaleY: 0 }, { scaleY: 1, duration: 0.25 }, 0.2)
          .fromTo(q(".st-pool-1"), { scaleY: 0 }, { scaleY: 1, duration: 0.5 }, 0.3)
          // scene 2: mould fill level rises in the tree silhouette
          .fromTo(q(".st-fill"), { scaleY: 0 }, { scaleY: 1, duration: 0.8 }, 0.8)
          .fromTo(q(".st-shine"), { xPercent: -150 }, { xPercent: 150, duration: 0.6 }, 1.2)
          // scene 3: wick lowers and is centred
          .fromTo(q(".st-wick"), { y: -260 }, { y: 0, duration: 0.6, ease: "power2.out" }, 1.75)
          .fromTo(q(".st-holder"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2 }, 2.1)
          // scene 4: glow ramps up on the finished candle
          .fromTo(q(".st-glow"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.6 }, 2.5);
        q(".st-card").forEach((card) => {
          card.addEventListener("focusin", () => {
            const st = tl.scrollTrigger!;
            const i = Number((card as HTMLElement).dataset.i);
            const y = st.start + ((st.end - st.start) * i) / (CHAPTERS.length - 1);
            if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
            else window.scrollTo(0, y);
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section id="story" ref={root} aria-labelledby="story-title" className="relative bg-[linear-gradient(180deg,#14070b,#1f0d12)]">
      <div className={`st-pin relative ${reduced ? "" : "h-[100svh] overflow-hidden"}`}>
        <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 px-6 pt-24 sm:px-10">
          <p className="eyebrow">The making of a flame</p>
          <h2 id="story-title" className="mt-2 font-serif text-5xl sm:text-6xl">
            From molten wax to <em className="text-gold-soft">first light</em>
          </h2>
        </div>
        <ol className={`st-track flex ${reduced ? "flex-col gap-10 px-6 pb-20 pt-48" : "h-full w-max"}`}>
          {CHAPTERS.map((c, i) => (
            <li key={c.n} className={`relative flex shrink-0 items-center ${reduced ? "w-full" : "h-full w-screen"}`}>
              <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-6 pt-32 md:grid-cols-2 md:pt-20">
                <div className="relative mx-auto aspect-square w-[min(80vw,440px)]" aria-hidden>
                  <Scene i={i} />
                </div>
                <div className="st-card glass rounded-3xl p-7" data-i={i} tabIndex={0}>
                  <p className="font-serif text-7xl text-gold/40">{c.n}</p>
                  <h3 className="font-serif text-4xl">{c.t}</h3>
                  <p className="mt-3 max-w-md text-ivory/75">{c.d}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Scene({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <linearGradient id="stw" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f6e3b0" />
            <stop offset="1" stopColor="#c9a24a" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="#2a0c14" />
        {/* jug */}
        <g className="st-jug" style={{ transformOrigin: "250px 150px" }}>
          <path d="M210 70 h110 l-10 120 a20 20 0 0 1 -20 18 h-50 a20 20 0 0 1 -20 -18 Z" fill="#b8b2a6" />
          <path d="M210 70 l-22 -8 l6 18 Z" fill="#b8b2a6" />
          <path d="M320 95 c30 0 30 70 -5 70" stroke="#b8b2a6" strokeWidth="10" fill="none" />
          <rect x="218" y="90" width="96" height="70" fill="url(#stw)" opacity=".9" />
        </g>
        <rect className="st-pour-stream" x="184" y="78" width="9" height="212" rx="4" fill="url(#stw)" style={{ transformOrigin: "188px 78px" }} />
        {/* mould */}
        <path d="M110 260 h160 v70 a20 20 0 0 1 -20 20 h-120 a20 20 0 0 1 -20 -20 Z" fill="#1f5c43" />
        <rect className="st-pool-1" x="122" y="276" width="136" height="62" rx="12" fill="url(#stw)" style={{ transformOrigin: "190px 338px" }} />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <clipPath id="treeClip">
            <path d="M200 40 L250 120 L230 120 L280 190 L250 190 L310 270 L270 270 L330 350 L70 350 L130 270 L90 270 L150 190 L120 190 L170 120 L150 120 Z" />
          </clipPath>
          <linearGradient id="stf" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="#8a1d36" />
            <stop offset=".7" stopColor="#d9586f" />
            <stop offset="1" stopColor="#fbf3ea" />
          </linearGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="#0d2c20" />
        <path d="M200 40 L250 120 L230 120 L280 190 L250 190 L310 270 L270 270 L330 350 L70 350 L130 270 L90 270 L150 190 L120 190 L170 120 L150 120 Z" fill="none" stroke="#3f8a66" strokeWidth="6" strokeLinejoin="round" />
        <g clipPath="url(#treeClip)">
          <rect className="st-fill" x="60" y="30" width="280" height="330" fill="url(#stf)" style={{ transformOrigin: "200px 360px" }} />
          <rect className="st-shine" x="150" y="30" width="40" height="330" fill="#fff" opacity=".25" transform="skewX(-15)" />
        </g>
      </svg>
    );
  if (i === 2)
    return (
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <circle cx="200" cy="200" r="190" fill="#2e1a10" />
        <rect x="120" y="200" width="160" height="150" rx="18" fill="#c9a24a" />
        <ellipse cx="200" cy="200" rx="80" ry="16" fill="#e8cf8f" />
        <g className="st-wick">
          <rect x="197" y="110" width="6" height="150" fill="#f1ece2" />
          <rect x="188" y="252" width="24" height="6" rx="2" fill="#9a9488" />
        </g>
        <g className="st-holder">
          <rect x="130" y="104" width="140" height="8" rx="4" fill="#5a3826" />
          <rect x="194" y="100" width="12" height="16" rx="3" fill="#3b2414" />
        </g>
      </svg>
    );
  return (
    <div className="relative h-full w-full">
      <div className="absolute inset-0 rounded-full bg-[#2a0c14]" />
      <div className="st-glow absolute inset-[-10%] rounded-full bg-[radial-gradient(circle_at_50%_30%,rgba(255,200,110,.55),transparent_60%)]" />
      <div className="absolute left-1/2 top-[14%] w-[52%] -translate-x-1/2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/candles/tree-candle.webp" alt="" className="candle-shadow w-full" loading="lazy" />
        <span className="flame" style={{ left: "50.5%", top: "1.5%" }} />
      </div>
    </div>
  );
}
