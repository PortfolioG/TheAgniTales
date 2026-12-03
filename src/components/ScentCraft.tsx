"use client";

import { useRef, useState } from "react";
import { WORLDS } from "@/data/worlds";
import { CONFIRMED_SCENTS } from "@/data/store";
import { Deco } from "./Deco";
import { gsap, useGSAP, useReducedMotion } from "@/lib/motion";

const CRAFT = [
  { t: "Hand-poured", d: "Every piece is poured and finished by hand in small batches." },
  { t: "Sculptural moulds", d: "Trains, trees, baubles, blooms and dessert shapes — each a little sculpture." },
  { t: "Hand-painted gold", d: "Details like the Santa Express trim are painted on by hand." },
  { t: "Made to order", d: "Custom designs, colours and gift sets are made on request." },
];

export function ScentCraft() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const w = WORLDS[active];

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      gsap.from(q(".sc-reveal"), {
        y: 50,
        autoAlpha: 0,
        duration: 1,
        stagger: 0.08,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(".sc-orbit > *", { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.8, stagger: 0.05, ease: "back.out(1.7)" });
    },
    { scope: root, dependencies: [active, reduced] },
  );

  return (
    <section ref={root} aria-labelledby="scent-title" className="relative overflow-hidden bg-[#1f0d12] px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="sc-reveal eyebrow">Scent & craftsmanship</p>
        <h2 id="scent-title" className="sc-reveal mt-2 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">
          Multiple scent options, one <em className="text-gold-soft">story per flame</em>
        </h2>
        <p className="sc-reveal mt-4 max-w-2xl text-ivory/70">
          {CONFIRMED_SCENTS.length > 0
            ? `Available scents: ${CONFIRMED_SCENTS.join(", ")}.`
            : "Several scent options are available. The scent families below are concept notes for our six worlds — they're marked as demo until the final scent list is confirmed. Ask us what's in stock."}
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="sc-reveal">
            <div role="tablist" aria-label="Scent families" className="flex flex-wrap gap-2">
              {WORLDS.map((x, i) => (
                <button
                  key={x.id}
                  role="tab"
                  id={`sc-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="sc-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      const n = (active + (e.key === "ArrowRight" ? 1 : -1) + WORLDS.length) % WORLDS.length;
                      setActive(n);
                      document.getElementById(`sc-tab-${n}`)?.focus();
                    }
                  }}
                  className={`rounded-full border px-4 py-2 text-sm transition ${i === active ? "border-gold-soft bg-gold-soft text-[#2a0c14]" : "border-white/20 text-ivory/80 hover:border-white/50"}`}
                >
                  {x.name}
                </button>
              ))}
            </div>
            <div id="sc-panel" role="tabpanel" aria-labelledby={`sc-tab-${active}`} className="relative mt-8 grid items-center gap-8 sm:grid-cols-[260px_1fr]">
              <div className="relative mx-auto aspect-square w-[260px]" aria-hidden>
                <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle, ${w.bg[1]}, ${w.bg[0]} 70%)` }} />
                <div className="sc-orbit absolute inset-0">
                  {Array.from({ length: 8 }).map((_, i) => {
                    const a = (i / 8) * Math.PI * 2;
                    return (
                      <div key={`${active}-${i}`} className="absolute" style={{ left: `${50 + Math.cos(a) * 42}%`, top: `${50 + Math.sin(a) * 42}%`, transform: "translate(-50%,-50%)" }}>
                        <Deco type={w.decos[i % w.decos.length]} size={30} />
                      </div>
                    );
                  })}
                </div>
                <p className="absolute inset-0 grid place-items-center px-10 text-center font-serif text-2xl italic" style={{ color: w.ink }}>
                  {w.notes[0]}
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl">{w.name}</p>
                <p className="mt-2 text-ivory/70">{w.tagline}</p>
                <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                  {["Top", "Heart", "Base"].map((k, i) => (
                    <div key={k} className="rounded-2xl border border-white/10 p-3">
                      <dt className="text-xs uppercase tracking-widest text-ivory/50">{k}</dt>
                      <dd className="mt-1 font-serif text-lg">{w.notes[i]}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4"><span className="demo-tag">Demo scent — not yet confirmed</span></p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {CRAFT.map((c, i) => (
              <div key={c.t} className="sc-reveal glass rounded-3xl p-6">
                <p className="font-serif text-5xl text-gold/50">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-serif text-2xl">{c.t}</h3>
                <p className="mt-2 text-sm text-ivory/70">{c.d}</p>
              </div>
            ))}
            <div className="sc-reveal glass rounded-3xl p-6 sm:col-span-2">
              <h3 className="font-serif text-2xl">Candle care</h3>
              <ul className="mt-3 grid gap-1.5 text-sm text-ivory/75">
                <li>· Trim the wick to ¼ inch before lighting.</li>
                <li>· Burn on a heat-safe surface, away from drafts.</li>
                <li>· Never leave a lit candle unattended.</li>
                <li>· Dessert-shaped pieces are decorative wax creations — please don&rsquo;t eat.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
