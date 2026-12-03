"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, useReducedMotion } from "@/lib/motion";
import { Snowfall } from "./Snowfall";
import { FlameMark } from "./Nav";
import { CONTACT } from "@/data/store";
import { scrollToId } from "./SmoothScroll";

const BOXES = [
  { x: 8, y: 30, s: 90, c: "#7a1730", r: "#e8cf8f" },
  { x: 82, y: 22, s: 76, c: "#1f5c43", r: "#e8cf8f" },
  { x: 14, y: 70, s: 64, c: "#c9a24a", r: "#7a1730" },
  { x: 86, y: 66, s: 96, c: "#f4ede0", r: "#7a1730" },
  { x: 70, y: 84, s: 54, c: "#7a1730", r: "#1f5c43" },
  { x: 26, y: 12, s: 46, c: "#1f5c43", r: "#c9a24a" },
];

function GiftSvg({ c, r, s }: { c: string; r: string; s: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 64 64" aria-hidden>
      <rect x="8" y="24" width="48" height="36" rx="4" fill={c} />
      <rect x="4" y="16" width="56" height="12" rx="3" fill={c} style={{ filter: "brightness(1.15)" }} />
      <rect x="28" y="16" width="8" height="44" fill={r} />
      <path d="M32 16 C20 2 8 10 18 16Z M32 16 C44 2 56 10 46 16Z" fill={r} />
    </svg>
  );
}

export function Finale() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ scrollTrigger: { trigger: q(".fi-tree")[0], start: "top 85%", end: "center 45%", scrub: 1 } })
        .from(q(".fi-tier"), { y: 120, autoAlpha: 0, scaleX: 0.6, stagger: 0.15, transformOrigin: "50% 100%" })
        .from(q(".fi-star"), { scale: 0, rotate: -180, transformOrigin: "50% 50%" })
        .from(q(".fi-light"), { autoAlpha: 0, scale: 0, stagger: 0.02, transformOrigin: "50% 50%" }, "<");
      q(".fi-light").forEach((el) => gsap.to(el, { opacity: 0.35, duration: "random(0.6,1.6)", repeat: -1, yoyo: true, ease: "sine.inOut", delay: "random(0,2)" }));
      q(".fi-box").forEach((el, i) => gsap.to(el, { y: i % 2 ? 18 : -18, rotate: i % 2 ? 6 : -6, duration: 3 + i * 0.3, repeat: -1, yoyo: true, ease: "sine.inOut" }));
      gsap.from(q(".fi-word"), { yPercent: 110, duration: 1.1, stagger: 0.04, ease: "expo.out", scrollTrigger: { trigger: q("footer")[0], start: "top 85%" } });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  const tiers = [
    { w: 120, y: 110, c: "#f4ede0" },
    { w: 190, y: 175, c: "#f0b9c6" },
    { w: 260, y: 240, c: "#d9586f" },
    { w: 330, y: 305, c: "#a8304a" },
    { w: 400, y: 370, c: "#7a1730" },
  ];

  return (
    <section ref={root} aria-labelledby="fi-title" className="relative overflow-hidden bg-[radial-gradient(80%_60%_at_50%_30%,#3a0a16,#0d0508_75%)] pt-28">
      <Snowfall density={140} />
      <div className="relative mx-auto max-w-6xl px-5 text-center">
        <p className="eyebrow">Light up the season</p>
        <h2 id="fi-title" className="mt-2 font-serif text-5xl sm:text-7xl">
          Every gift, <em className="text-gold-soft">a story told by firelight</em>
        </h2>
      </div>

      <div className="relative mx-auto mt-10 h-[520px] max-w-5xl">
        {BOXES.map((b, i) => (
          <div key={i} className="fi-box absolute" style={{ left: `${b.x}%`, top: `${b.y}%` }}>
            <GiftSvg {...b} />
          </div>
        ))}
        <svg className="fi-tree absolute left-1/2 top-0 h-full -translate-x-1/2" viewBox="0 0 440 470" role="img" aria-label="A glowing Christmas tree built from layered wax tiers">
          <defs>
            <radialGradient id="fiGlow">
              <stop offset="0" stopColor="#ffd98a" stopOpacity=".5" />
              <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="220" cy="260" r="220" fill="url(#fiGlow)" />
          <rect x="200" y="380" width="40" height="60" rx="6" fill="#5a3826" />
          {[...tiers].reverse().map((t, i) => (
            <path
              key={i}
              className="fi-tier"
              d={`M${220 - t.w / 2} ${t.y + 20} Q220 ${t.y - 100} ${220 + t.w / 2} ${t.y + 20} Q220 ${t.y + 5} ${220 - t.w / 2} ${t.y + 20}Z`}
              fill={t.c}
              stroke="#00000022"
            />
          ))}
          {Array.from({ length: 26 }).map((_, i) => {
            const tier = tiers[i % tiers.length];
            const spread = tier.w / 2 - 20;
            const x = 220 + ((((i * 37) % 100) / 100) * 2 - 1) * spread;
            return <circle key={i} className="fi-light" cx={x} cy={tier.y - 6 + ((i * 13) % 18)} r={4} fill={i % 3 ? "#ffe7a8" : "#fff"} />;
          })}
          <path className="fi-star" d="M220 0 L229 26 L256 27 L234 43 L242 70 L220 54 L198 70 L206 43 L184 27 L211 26Z" fill="#e8c46c" />
        </svg>
      </div>

      <div className="relative mx-auto mt-16 max-w-3xl px-5">
        <form
          className="glass flex flex-col gap-3 rounded-full p-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            setJoined(true);
          }}
          aria-labelledby="nl-title"
        >
          <h3 id="nl-title" className="sr-only">Newsletter</h3>
          <label htmlFor="nl-email" className="sr-only">Email address</label>
          <input id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email for new collections" className="flex-1 rounded-full bg-transparent px-5 py-3 placeholder:text-ivory/45" autoComplete="email" />
          <button className="btn btn-gold" type="submit">Join the tale</button>
        </form>
        <p className="mt-3 text-center text-xs text-ivory/55" role="status">
          {joined ? "Thanks! (Demo — newsletter service not connected yet, your email wasn't stored.)" : "Demo newsletter — sign-ups aren't saved until a mailing service is connected."}
        </p>
      </div>

      <footer className="relative mt-24 border-t border-white/10 px-5 pb-10 pt-14 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <FlameMark className="h-10 w-7" />
              <p className="overflow-hidden font-serif text-4xl">
                {"The Agni Tales".split("").map((ch, i) => (
                  <span key={i} className="fi-word inline-block whitespace-pre">{ch}</span>
                ))}
              </p>
            </div>
            <p className="mt-2 font-serif text-xl italic text-gold-soft">Every Flame Tells a Story</p>
            <p className="mt-4 max-w-sm text-sm text-ivory/60">Hand-poured sculptural candles. Decorative wax creations — not edible. Custom designs made to order.</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs uppercase tracking-widest text-ivory/50">Explore</p>
            <ul className="mt-3 grid gap-2 text-sm">
              {[["worlds", "Six worlds"], ["collection", "Collection"], ["gift-builder", "Gift-box builder"], ["custom", "Custom orders"]].map(([id, l]) => (
                <li key={id}><a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToId(id); }} className="text-ivory/80 hover:text-gold-soft">{l}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs uppercase tracking-widest text-ivory/50">Order</p>
            <a href={`tel:${CONTACT.phoneE164}`} className="mt-3 block font-serif text-2xl text-gold-soft hover:underline">{CONTACT.phoneDisplay}</a>
            <p className="mt-2 text-sm text-ivory/60">Shipping available · rates on request</p>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-7xl text-xs text-ivory/40">© 2026 The Agni Tales. Prices, scents, checkout, newsletter and enquiry forms on this site are demo content until real services are connected.</p>
      </footer>
    </section>
  );
}
