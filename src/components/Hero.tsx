"use client";

import { useRef } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/motion";
import { Snowfall } from "./Snowfall";
import { Deco } from "./Deco";
import type { Deco as DecoT } from "@/data/worlds";
import { scrollToId } from "./SmoothScroll";

const SCENTS = ["Pine", "Vanilla", "Cinnamon", "Peppermint", "Cedar", "Rose", "Amber", "Star Anise"];

// depth: larger = moves more with cursor
const CANDLES = [
  { src: "/candles/tree-candle.webp", alt: "Raspberry ombré Christmas tree pillar candle", cls: "left-1/2 top-[20%] w-[34vw] max-w-[330px] min-w-[180px] -translate-x-1/2", depth: 1, z: 20, wick: { x: 50.5, y: 1.5 } },
  { src: "/candles/swirl-candle.webp", alt: "Raspberry swirl sphere candle", cls: "left-[6%] top-[52%] w-[18vw] max-w-[200px] min-w-[96px]", depth: 1.8, z: 30 },
  { src: "/candles/santa-express.webp", alt: "Santa Express engine and carriage candles", cls: "right-[4%] top-[58%] w-[26vw] max-w-[320px] min-w-[150px]", depth: 2.2, z: 30 },
  { src: "/pieces/gingerbread-crew-2.webp", alt: "", cls: "right-[14%] top-[18%] w-[9vw] max-w-[110px] min-w-[56px] rotate-12", depth: 2.8, z: 10 },
  { src: "/pieces/ornament-trio-3.webp", alt: "", cls: "left-[15%] top-[17%] w-[8vw] max-w-[100px] min-w-[52px] -rotate-12", depth: 3, z: 10 },
] as const;

const PARTICLES: { t: DecoT; x: number; y: number; s: number; d: number }[] = [
  { t: "needle", x: 8, y: 30, s: 70, d: 3.5 },
  { t: "anise", x: 88, y: 40, s: 44, d: 4 },
  { t: "cinnamon", x: 30, y: 78, s: 60, d: 2.5 },
  { t: "star", x: 72, y: 14, s: 26, d: 5 },
  { t: "petal", x: 62, y: 82, s: 30, d: 3 },
  { t: "star", x: 22, y: 60, s: 18, d: 4.5 },
  { t: "needle", x: 92, y: 80, s: 54, d: 3.2 },
  { t: "petal", x: 40, y: 12, s: 22, d: 4.2 },
];

export function Hero({ started }: { started: boolean }) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      if (!started) return;
      const q = gsap.utils.selector(root);
      if (reduced) {
        gsap.set(q(".hero-in"), { autoAlpha: 1 });
        return;
      }
      const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
      intro
        .from(q(".hero-word"), { yPercent: 120, rotate: 4, duration: 1.4, stagger: 0.08 })
        .from(q(".hero-candle"), { y: 120, autoAlpha: 0, scale: 0.9, duration: 1.6, stagger: 0.1 }, 0.1)
        .from(q(".hero-in"), { y: 30, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.5)
        .from(q(".hero-particle"), { autoAlpha: 0, scale: 0, duration: 1.2, stagger: 0.05 }, 0.6);

      // idle float (independent of cursor parallax: on an inner wrapper)
      q(".hero-float").forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 14 : -14, rotate: i % 2 ? 1.5 : -1.5, duration: 3 + i * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
      });
      q(".hero-particle-inner").forEach((el, i) => {
        gsap.to(el, { y: "random(-30,30)", x: "random(-20,20)", rotate: "random(-60,60)", duration: "random(4,7)", repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * 0.2 });
      });

      // marquee of scent words
      gsap.to(q(".scent-track"), { xPercent: -50, duration: 40, ease: "none", repeat: -1 });

      // cursor parallax
      const layers = q<HTMLElement>("[data-depth]").map((el) => ({
        d: Number(el.dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 1.1, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1.1, ease: "power3.out" }),
      }));
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(nx * l.d * 22);
          l.y(ny * l.d * 16);
        });
      };
      window.addEventListener("pointermove", move);

      // scroll-out
      gsap.to(q(".hero-stage"), {
        yPercent: 18,
        scale: 0.94,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      return () => window.removeEventListener("pointermove", move);
    },
    { scope: root, dependencies: [started, reduced], revertOnUpdate: true },
  );

  return (
    <section id="top" ref={root} aria-labelledby="hero-title" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,#6e1428_0%,#3a0a16_45%,#14070b_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#14070b] to-transparent" />
      <Snowfall density={120} />

      <div className="hero-stage absolute inset-0">
        {/* oversized scent typography */}
        <div data-depth="0.4" className="pointer-events-none absolute inset-x-0 top-[38%] select-none" aria-hidden>
          <div className="scent-track flex w-max whitespace-nowrap font-serif text-[22vw] leading-none text-transparent [-webkit-text-stroke:1px_rgba(232,207,143,.22)] sm:text-[16vw]">
            {[...SCENTS, ...SCENTS].map((s, i) => (
              <span key={i} className="px-[3vw] italic">
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* independent botanical + festive particle layer */}
        {PARTICLES.map((p, i) => (
          <div key={i} data-depth={p.d} className="hero-particle pointer-events-none absolute" style={{ left: `${p.x}%`, top: `${p.y}%`, zIndex: 5 }} aria-hidden>
            <div className="hero-particle-inner opacity-80">
              <Deco type={p.t} size={p.s} />
            </div>
          </div>
        ))}

        {/* sculptural candles */}
        {CANDLES.map((c, i) => (
          <div key={i} data-depth={c.depth} className={`absolute ${c.cls}`} style={{ zIndex: c.z }}>
            <div className="hero-candle"><div className="hero-float relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt={c.alt} className="candle-shadow h-auto w-full" draggable={false} fetchPriority={i === 0 ? "high" : "auto"} />
              {"wick" in c && c.wick && <span className="flame" style={{ left: `${c.wick.x}%`, top: `${c.wick.y}%` }} aria-hidden />}
            </div></div>
          </div>
        ))}

        {/* headline */}
        <div className="relative z-40 flex h-full flex-col items-center justify-end px-5 pb-[9vh] text-center">
          <p className="hero-in eyebrow mb-4">Hand-poured sculptural candles · Holiday collection 2026</p>
          <h1 id="hero-title" className="font-serif text-[13vw] leading-[0.85] text-ivory drop-shadow-[0_6px_30px_rgba(0,0,0,.6)] sm:text-[9vw] lg:text-[8rem]">
            {["Every", "Flame"].map((w) => (
              <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <span className="hero-word inline-block px-[0.08em]">{w}</span>
              </span>
            ))}
            <br />
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span className="hero-word inline-block px-[0.08em] italic text-gold-soft">Tells a Story</span>
            </span>
          </h1>
          <div className="hero-in mt-7 flex flex-wrap justify-center gap-3">
            <button type="button" className="btn btn-gold" onClick={() => scrollToId("worlds")}>
              Enter the six worlds
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => scrollToId("gift-builder")}>
              Build a gift box
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
