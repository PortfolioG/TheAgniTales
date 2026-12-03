"use client";

import { useCallback, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { WORLDS } from "@/data/worlds";
import { productById, money, PRICES_CONFIRMED } from "@/data/store";
import { gsap, Draggable, useGSAP, useReducedMotion } from "@/lib/motion";
import { Deco } from "./Deco";
import { useShop } from "@/lib/shop";
import { Snowfall } from "./Snowfall";

// Decoration slots, kept clear of the featured candle (centre-right column) and any wick.
const SLOTS = [
  { x: 6, y: 14, s: 56 }, { x: 44, y: 8, s: 34 }, { x: 93, y: 12, s: 48 }, { x: 90, y: 46, s: 40 },
  { x: 96, y: 78, s: 58 }, { x: 52, y: 90, s: 44 }, { x: 4, y: 86, s: 46 }, { x: 38, y: 70, s: 28 },
  { x: 47, y: 34, s: 24 }, { x: 22, y: 6, s: 26 },
];

// Slots that sit near the featured candle's top; skipped when that candle is shown lit.
const NEAR_WICK = [2, 3, 8];

const FLAMES: Record<string, { x: number; y: number }[]> = {
  "coffee-bean-jar": [{ x: 66.5, y: 1.2 }],
};

export function Worlds() {
  const root = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const busy = useRef(false);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const reduced = useReducedMotion();
  const { addToCart, openProduct, toggleWish, isWished } = useShop();

  const world = WORLDS[index];
  const product = productById(world.productId)!;

  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.set(q(".w-wave, .w-wave-back"), { xPercent: -120 });
      gsap.set(q(".w-wave-wrap"), { autoAlpha: 0 });
      if (reduced) return;
      // idle float for candle + particles
      gsap.to(q(".w-float"), { y: -16, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      q(".w-deco-inner").forEach((el, i) =>
        gsap.to(el, { y: "random(-18,18)", rotate: "random(-40,40)", duration: "random(3,6)", repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * 0.15 }),
      );
      // drag / swipe (mouse + touch) on the candle, triggered from anywhere in the stage
      const d = Draggable.create(q(".w-drag"), {
        type: "x",
        trigger: q(".w-stage"),
        edgeResistance: 0.8,
        zIndexBoost: false,
        onDrag() {
          gsap.set(this.target, { rotate: this.x / 40 });
        },
        onRelease() {
          const x = this.x;
          gsap.to(this.target, { x: 0, rotate: 0, duration: 0.6, ease: "elastic.out(1,0.6)" });
          if (Math.abs(x) > 70) go(x < 0 ? 1 : -1);
        },
      });
      return () => d.forEach((x) => x.kill());
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  const go = contextSafe((dir: number, target?: number) => {
    if (busy.current) return; // never stack overlapping timelines
    const next = target ?? (indexRef.current + dir + WORLDS.length) % WORLDS.length;
    if (next === indexRef.current) return;
    busy.current = true;
    const q = gsap.utils.selector(root);
    const swap = () => {
      flushSync(() => setIndex(next));
      indexRef.current = next;
    };
    tl.current?.kill();

    if (reduced) {
      tl.current = gsap
        .timeline({ onComplete: () => void (busy.current = false) })
        .to(q(".w-content"), { autoAlpha: 0, duration: 0.2 })
        .call(swap)
        .to(q(".w-content"), { autoAlpha: 1, duration: 0.25 });
      return;
    }

    const nextW = WORLDS[next];
    const flip = dir < 0 ? -1 : 1;
    gsap.set(q(".w-wave-wrap"), { scaleX: flip, autoAlpha: 1 });
    q(".w-wax-a").forEach((s) => s.setAttribute("stop-color", nextW.wax[0]));
    q(".w-wax-b").forEach((s) => s.setAttribute("stop-color", nextW.wax[1]));

    tl.current = gsap
      .timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: () => {
          busy.current = false;
          gsap.set(q(".w-wave-wrap"), { autoAlpha: 0 });
        },
      })
      // outgoing: particles scatter, candle sinks into the wax
      .to(q(".w-deco"), { x: () => gsap.utils.random(-260, 260) * flip, y: () => gsap.utils.random(-200, 200), autoAlpha: 0, scale: 0.4, duration: 0.7, stagger: 0.02, ease: "power2.in" }, 0)
      .to(q(".w-candle"), { yPercent: 25, scale: 0.85, autoAlpha: 0, filter: "blur(6px)", duration: 0.7, ease: "power2.in" }, 0.05)
      .to(q(".w-text > *"), { y: -24, autoAlpha: 0, duration: 0.45, stagger: 0.03, ease: "power2.in" }, 0)
      // glossy molten-wax wave sweeps across
      .fromTo(q(".w-wave"), { xPercent: -100 }, { xPercent: -18, duration: 0.85, ease: "power2.in" }, 0.1)
      .fromTo(q(".w-wave-back"), { xPercent: -110 }, { xPercent: -22, duration: 0.95, ease: "power2.in" }, 0.05)
      .call(swap)
      .set(q(".w-bg"), { background: `radial-gradient(80% 70% at 65% 45%, ${nextW.bg[1]} 0%, ${nextW.bg[0]} 50%, ${nextW.bg[2]} 100%)` })
      .to(q(".w-wave"), { xPercent: 100, duration: 0.9, ease: "power2.out" })
      .to(q(".w-wave-back"), { xPercent: 100, duration: 1.0, ease: "power2.out" }, "<")
      // incoming: candle rises out of the wax, particles fly to their slots
      .fromTo(q(".w-candle"), { yPercent: 30, scale: 0.9, autoAlpha: 0, filter: "blur(8px)", clipPath: "inset(100% 0% 0% 0%)" }, { yPercent: 0, scale: 1, autoAlpha: 1, filter: "blur(0px)", clipPath: "inset(-20% -20% -20% -20%)", duration: 1.1, ease: "expo.out" }, "<0.15")
      .fromTo(
        q(".w-deco"),
        { x: () => -flip * gsap.utils.random(300, 700), y: () => gsap.utils.random(-300, 300), autoAlpha: 0, scale: 0.3, rotate: () => gsap.utils.random(-180, 180) },
        { x: 0, y: 0, autoAlpha: 1, scale: 1, rotate: 0, duration: 1.2, stagger: 0.04, ease: "expo.out" },
        "<0.1",
      )
      .fromTo(q(".w-text > *"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, ease: "expo.out" }, "<0.1");
  });

  const onKey = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
    },
    [go],
  );

  const price = product.price;

  return (
    <section
      id="worlds"
      ref={root}
      aria-roledescription="carousel"
      aria-labelledby="worlds-title"
      onKeyDown={onKey}
      className="relative isolate min-h-[100svh] overflow-hidden"
    >
      <div
        className="w-bg absolute inset-0 -z-10"
        style={{ background: `radial-gradient(80% 70% at 65% 45%, ${world.bg[1]} 0%, ${world.bg[0]} 50%, ${world.bg[2]} 100%)` }}
      />
      <Snowfall density={world.id === "rose-snow" || world.id === "emerald-forest" ? 110 : 40} />

      <h2 id="worlds-title" className="sr-only">Six collection worlds</h2>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        World {index + 1} of {WORLDS.length}: {world.name}. Featured: {product.name}.
      </p>

      <div className="w-stage relative mx-auto grid min-h-[100svh] max-w-7xl touch-pan-y grid-cols-1 items-center gap-6 px-5 pb-28 pt-28 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        {/* decorations */}
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          {SLOTS.map((s, i) => (FLAMES[product.id] && NEAR_WICK.includes(i) ? null : (
            <div key={i} className="w-deco absolute" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
              <div className="w-deco-inner">
                <Deco type={world.decos[i % world.decos.length]} size={s.s} />
              </div>
            </div>
          )))}
        </div>

        <div className="w-content w-text relative z-10 order-2 lg:order-1" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${WORLDS.length}: ${world.name}`}>
          <p className="eyebrow" style={{ color: world.accent }}>
            World {String(index + 1).padStart(2, "0")} / {String(WORLDS.length).padStart(2, "0")} · Collection concept
          </p>
          <h3 className="mt-3 font-serif text-6xl leading-[0.9] sm:text-7xl lg:text-8xl" style={{ color: world.ink }}>
            {world.name}
          </h3>
          <p className="mt-5 max-w-md font-serif text-2xl italic text-ivory/85">{world.tagline}</p>
          <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Scent notes (demo)">
            {world.notes.map((n) => (
              <li key={n} className="rounded-full border border-white/20 px-3 py-1 text-sm text-ivory/85">{n}</li>
            ))}
            <li><span className="demo-tag" title="Scent not yet confirmed by The Agni Tales">Demo scent</span></li>
          </ul>
          <div className="mt-8 max-w-md rounded-2xl border border-white/15 bg-black/20 p-5 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.25em] text-ivory/60">Featured candle</p>
            <div className="mt-1 flex items-baseline justify-between gap-4">
              <p className="font-serif text-3xl">{product.name}</p>
              <p className="flex items-center gap-2 text-lg font-semibold">
                {money(price)}
                {!PRICES_CONFIRMED && <span className="demo-tag">Demo price</span>}
              </p>
            </div>
            <p className="text-sm text-ivory/70">{product.kind}{product.pieces > 1 ? " — set price" : ""}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" className="btn btn-gold py-2.5" onClick={() => addToCart({ kind: "product", productId: product.id, name: product.name, image: product.image, price })}>
                Add to bag
              </button>
              <button type="button" className="btn btn-ghost py-2.5" onClick={() => openProduct(product.id)}>
                Details
              </button>
              <button type="button" className="btn btn-ghost px-3 py-2.5" aria-pressed={isWished(product.id)} aria-label={`${isWished(product.id) ? "Remove" : "Save"} ${product.name} ${isWished(product.id) ? "from" : "to"} wishlist`} onClick={() => toggleWish(product.id)}>
                {isWished(product.id) ? "♥" : "♡"}
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 order-1 flex items-center justify-center lg:order-2">
          <div className="w-drag cursor-grab active:cursor-grabbing" aria-hidden>
            <div className="w-float">
              <div className="w-candle w-content relative mx-auto w-fit">
                <div className="absolute inset-[8%] -z-10 rounded-full blur-3xl" style={{ background: `radial-gradient(circle, ${world.accent}55, transparent 65%)` }} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={world.image} alt="" className="candle-shadow mx-auto block max-h-[56vh] w-auto max-w-[min(78vw,520px)] object-contain" draggable={false} />
                {(FLAMES[product.id] ?? []).map((f, i) => (
                  <span key={i} className="flame" style={{ left: `${f.x}%`, top: `${f.y}%` }} />
                ))}
              </div>
            </div>
          </div>
          <p className="sr-only">{product.name}: {product.blurb}</p>
        </div>
      </div>

      {/* molten wax wave overlay */}
      <div className="w-wave-wrap pointer-events-none invisible absolute inset-0 z-30 overflow-hidden" aria-hidden>
        <svg className="w-wave-back absolute inset-y-0 left-0 h-full w-[170%] opacity-70" viewBox="0 0 1700 1000" preserveAspectRatio="none">
          <path d="M0 0 H1450 C1560 120 1380 260 1500 400 C1620 540 1400 700 1520 840 C1580 920 1500 960 1480 1000 H0Z" fill="url(#waxB)" />
        </svg>
        <svg className="w-wave absolute inset-y-0 left-0 h-full w-[170%]" viewBox="0 0 1700 1000" preserveAspectRatio="none">
          <defs>
            <linearGradient id="waxA" x1="0" y1="0" x2="1" y2="1">
              <stop className="w-wax-a" offset="0" stopColor={world.wax[0]} />
              <stop className="w-wax-b" offset="0.85" stopColor={world.wax[1]} />
              <stop className="w-wax-a" offset="1" stopColor={world.wax[0]} />
            </linearGradient>
            <linearGradient id="waxB" x1="0" x2="1">
              <stop className="w-wax-b" offset="0" stopColor={world.wax[1]} />
              <stop className="w-wax-a" offset="1" stopColor={world.wax[0]} />
            </linearGradient>
            <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".55" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".08" />
              <stop offset="1" stopColor="#fff" stopOpacity=".35" />
            </linearGradient>
          </defs>
          <path d="M0 0 H1400 C1520 90 1360 230 1470 360 C1580 490 1380 640 1500 780 C1560 860 1470 930 1440 1000 H0Z" fill="url(#waxA)" />
          {/* glossy highlight along the leading edge */}
          <path d="M1380 0 C1490 90 1335 230 1445 360 C1555 490 1355 640 1475 780 C1530 860 1450 930 1420 1000" fill="none" stroke="url(#gloss)" strokeWidth="18" strokeLinecap="round" />
          <path d="M1330 40 C1420 120 1300 240 1395 360" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>

      {/* controls */}
      <div className="absolute inset-x-0 bottom-6 z-40 mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-2" role="group" aria-label="Choose a world">
          {WORLDS.map((w, i) => (
            <button
              key={w.id}
              type="button"
              onClick={() => go(i > index ? 1 : -1, i)}
              aria-label={`World ${i + 1}: ${w.name}`}
              aria-current={i === index ? "true" : undefined}
              className={`h-2.5 rounded-full transition-all duration-500 ${i === index ? "w-10 bg-gold-soft" : "w-2.5 bg-white/35 hover:bg-white/70"}`}
            />
          ))}
        </div>
        <p className="hidden text-xs tracking-wide text-ivory/60 md:block">Drag, swipe or use ← → keys</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/30 hover:bg-white/10" aria-label="Previous world">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/30 hover:bg-white/10" aria-label="Next world">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
