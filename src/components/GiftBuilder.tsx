"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { BUILDER_ITEMS, GIFT_BOXES, RIBBONS, SLOT_UNITS, CONFIRMED_SCENTS, DEMO_SCENTS, PRICES_CONFIRMED, money } from "@/data/store";
import { useShop } from "@/lib/shop";
import { gsap, useReducedMotion } from "@/lib/motion";

const SIZE_LABEL = { S: "Small · 1 slot", M: "Medium · 2 slots", L: "Large · 4 slots" } as const;
const COLS: Record<number, number> = { 4: 2, 8: 4, 12: 4 };

export function GiftBuilder() {
  const { addToCart } = useShop();
  const reduced = useReducedMotion();
  const [slots, setSlots] = useState<4 | 8 | 12>(8);
  const [qty, setQtyMap] = useState<Record<string, number>>({});
  const [ribbon, setRibbon] = useState<string>(RIBBONS[0].id);
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [scent, setScent] = useState("Unscented / ask us");
  const [custom, setCustom] = useState("");
  const [wrapped, setWrapped] = useState(false);
  const [lastAdded, setLastAdded] = useState<{ id: string; t: number } | null>(null);
  const [filter, setFilter] = useState<"All" | "S" | "M" | "L">("All");
  const boxRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const box = GIFT_BOXES.find((b) => b.slots === slots)!;
  const ribbonObj = RIBBONS.find((r) => r.id === ribbon)!;
  const used = useMemo(() => BUILDER_ITEMS.reduce((s, it) => s + (qty[it.id] ?? 0) * SLOT_UNITS[it.size], 0), [qty]);
  const pieces = Object.values(qty).reduce((a, b) => a + b, 0);
  const itemsTotal = BUILDER_ITEMS.reduce((s, it) => s + (qty[it.id] ?? 0) * it.price, 0);
  const total = box.price + itemsTotal;
  const over = used > slots;
  const tiles = useMemo(() => BUILDER_ITEMS.flatMap((it) => Array.from({ length: qty[it.id] ?? 0 }, (_, k) => ({ ...it, k }))), [qty]);

  const change = (id: string, delta: number) => {
    const it = BUILDER_ITEMS.find((x) => x.id === id)!;
    if (delta > 0 && used + SLOT_UNITS[it.size] > slots) return;
    if (wrapped) unwrap();
    setQtyMap((m) => {
      const n = Math.max(0, (m[id] ?? 0) + delta);
      const c = { ...m, [id]: n };
      if (n === 0) delete c[id];
      return c;
    });
    if (delta > 0) setLastAdded({ id, t: Date.now() });
  };

  // Candle flies from its card into its slot (FLIP).
  useLayoutEffect(() => {
    if (!lastAdded || reduced || !boxRef.current) return;
    const tilesEls = boxRef.current.querySelectorAll<HTMLElement>(`[data-tile="${lastAdded.id}"]`);
    const tile = tilesEls[tilesEls.length - 1];
    const src = document.getElementById(`gb-img-${lastAdded.id}`);
    if (!tile || !src) return;
    const a = src.getBoundingClientRect();
    const b = tile.getBoundingClientRect();
    const clone = src.cloneNode(true) as HTMLElement;
    clone.removeAttribute("id");
    Object.assign(clone.style, { position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, zIndex: "70", pointerEvents: "none", objectFit: "contain" });
    document.body.appendChild(clone);
    gsap.set(tile, { autoAlpha: 0 });
    const midY = Math.min(a.top, b.top) - 120;
    gsap
      .timeline({ onComplete: () => { clone.remove(); gsap.to(tile, { autoAlpha: 1, duration: 0.15 }); } })
      .to(clone, { left: b.left, width: b.width, height: b.height, duration: 0.75, ease: "power2.inOut" }, 0)
      .to(clone, { keyframes: [{ top: midY, duration: 0.35, ease: "power2.out" }, { top: b.top, duration: 0.4, ease: "power2.in" }] }, 0)
      .to(clone, { rotate: 360, duration: 0.75, ease: "power1.inOut" }, 0);
  }, [lastAdded, reduced]);

  const wrap = () => {
    if (busy.current || pieces === 0 || over) return;
    const root = boxRef.current!;
    flushSync(() => setWrapped(true)); // render the lid before animating it
    const q = gsap.utils.selector(root);
    if (reduced) return;
    busy.current = true;
    gsap
      .timeline({ onComplete: () => void (busy.current = false) })
      .to(q("[data-tile]"), { y: 6, duration: 0.2, stagger: 0.02, yoyo: true, repeat: 1 })
      .fromTo(q(".gb-lid"), { yPercent: -130, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.7, ease: "bounce.out" })
      .fromTo(q(".gb-band-v"), { scaleY: 0 }, { scaleY: 1, duration: 0.45, ease: "power3.out", transformOrigin: "50% 0%" })
      .fromTo(q(".gb-band-h"), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.out", transformOrigin: "0% 50%" }, "-=0.1")
      .fromTo(q(".gb-bow"), { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 0.7, ease: "elastic.out(1,0.5)" })
      .fromTo(q(".gb-tag"), { y: -20, autoAlpha: 0, rotate: -20 }, { y: 0, autoAlpha: 1, rotate: -6, duration: 0.6, ease: "back.out(2)" }, "-=0.3");
  };

  function unwrap() {
    setWrapped(false);
  }

  const reset = () => {
    setQtyMap({});
    setWrapped(false);
  };

  const addBox = () => {
    const contents = BUILDER_ITEMS.filter((it) => qty[it.id]).map((it) => `${qty[it.id]}× ${it.name}`).join(", ");
    const detail = [
      `${box.label}: ${contents}`,
      `Ribbon: ${ribbonObj.name}`,
      `Scent: ${scent}`,
      to && `To: ${to}`,
      from && `From: ${from}`,
      message && `Message: “${message}”`,
      custom && `Custom request: ${custom}`,
    ]
      .filter(Boolean)
      .join(" · ");
    addToCart({ kind: "giftbox", key: `giftbox-${Date.now()}`, name: `Gift box (${slots} slots)`, image: "/candles/macaron-box.webp", price: total, detail });
    reset();
  };

  const visible = BUILDER_ITEMS.filter((it) => filter === "All" || it.size === filter);

  return (
    <section id="gift-builder" aria-labelledby="gb-title" className="relative bg-[radial-gradient(90%_60%_at_50%_0%,#0d2c20,#14070b_70%)] px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="eyebrow">Gift-box builder</p>
        <h2 id="gb-title" className="mt-2 font-serif text-5xl sm:text-6xl">
          Fill a box with <em className="text-gold-soft">little flames</em>
        </h2>
        <p className="mt-3 max-w-2xl text-ivory/70">
          Pick a 4, 8 or 12-slot box. Small pieces use 1 slot, medium 2 and large 4, so bigger candles take more room.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          {/* left: options */}
          <div>
            <fieldset>
              <legend className="text-sm font-semibold uppercase tracking-widest text-ivory/60">1 · Box size</legend>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {GIFT_BOXES.map((b) => (
                  <label key={b.slots} className={`cursor-pointer rounded-2xl border p-4 text-center transition has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-gold-soft ${slots === b.slots ? "border-gold-soft bg-gold-soft/10" : "border-white/15 hover:border-white/40"}`}>
                    <input type="radio" name="box" className="sr-only" checked={slots === b.slots} onChange={() => { setSlots(b.slots); setWrapped(false); }} />
                    <span className="block font-serif text-3xl">{b.slots}</span>
                    <span className="block text-xs text-ivory/60">slots · box {money(b.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-8">
              <legend className="text-sm font-semibold uppercase tracking-widest text-ivory/60">2 · Choose pieces</legend>
              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Filter by size">
                {(["All", "S", "M", "L"] as const).map((f) => (
                  <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full border px-3 py-1 text-xs ${filter === f ? "border-gold-soft bg-gold-soft text-[#2a0c14]" : "border-white/20"}`}>
                    {f === "All" ? "All sizes" : SIZE_LABEL[f]}
                  </button>
                ))}
              </div>
              <ul className="mt-4 grid max-h-[560px] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3" data-lenis-prevent>
                {visible.map((it) => {
                  const n = qty[it.id] ?? 0;
                  const fits = used + SLOT_UNITS[it.size] <= slots;
                  return (
                    <li key={it.id} className={`rounded-2xl border p-3 ${n ? "border-gold-soft/60 bg-white/5" : "border-white/10"}`}>
                      <div className="grid h-24 place-items-center">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img id={`gb-img-${it.id}`} src={it.image} alt="" className="max-h-24 w-auto object-contain" loading="lazy" />
                      </div>
                      <p className="mt-2 text-sm font-semibold leading-tight">{it.name}</p>
                      <p className="text-[11px] text-ivory/55">{SIZE_LABEL[it.size]} · {money(it.price)}{it.from !== it.name ? ` · from ${it.from}` : ""}</p>
                      <div className="mt-2 flex items-center justify-between">
                        <button type="button" disabled={n === 0} onClick={() => change(it.id, -1)} className="h-8 w-8 rounded-full border border-white/20 disabled:opacity-30" aria-label={`Remove one ${it.name}`}>−</button>
                        <span className="text-sm" aria-live="polite" aria-label={`${n} ${it.name} in box`}>{n}</span>
                        <button type="button" disabled={!fits} onClick={() => change(it.id, 1)} className="h-8 w-8 rounded-full border border-white/20 disabled:opacity-30" aria-label={fits ? `Add one ${it.name}` : `${it.name} doesn't fit — box is full`}>+</button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </fieldset>

            <fieldset className="mt-8 grid gap-4 sm:grid-cols-2">
              <legend className="mb-3 text-sm font-semibold uppercase tracking-widest text-ivory/60">3 · Personalise</legend>
              <div className="sm:col-span-2">
                <p id="ribbon-label" className="text-sm">Ribbon colour: <strong>{ribbonObj.name}</strong></p>
                <div role="radiogroup" aria-labelledby="ribbon-label" className="mt-2 flex gap-3">
                  {RIBBONS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      role="radio"
                      aria-checked={ribbon === r.id}
                      aria-label={r.name}
                      onClick={() => setRibbon(r.id)}
                      className={`h-10 w-10 rounded-full border-2 transition ${ribbon === r.id ? "scale-110 border-ivory" : "border-white/20"}`}
                      style={{ background: r.color }}
                    />
                  ))}
                </div>
              </div>
              <label className="grid gap-1 text-sm">Recipient name<input className="field" value={to} onChange={(e) => setTo(e.target.value)} maxLength={40} /></label>
              <label className="grid gap-1 text-sm">Sender name<input className="field" value={from} onChange={(e) => setFrom(e.target.value)} maxLength={40} /></label>
              <label className="grid gap-1 text-sm sm:col-span-2">
                <span className="flex justify-between">Gift message <span className="text-ivory/50">{message.length}/200</span></span>
                <textarea className="field min-h-24" value={message} onChange={(e) => setMessage(e.target.value)} maxLength={200} />
              </label>
              <label className="grid gap-1 text-sm sm:col-span-2">
                Scent
                <select className="field" value={scent} onChange={(e) => setScent(e.target.value)}>
                  <option>Unscented / ask us</option>
                  {CONFIRMED_SCENTS.length > 0 && (
                    <optgroup label="Confirmed scents">
                      {CONFIRMED_SCENTS.map((s) => <option key={s}>{s}</option>)}
                    </optgroup>
                  )}
                  <optgroup label="Demo scents (not yet confirmed)">
                    {DEMO_SCENTS.map((s) => <option key={s} value={`${s} (demo)`}>{s} — demo</option>)}
                  </optgroup>
                </select>
                {CONFIRMED_SCENTS.length === 0 && <span className="text-xs text-ivory/55">No confirmed scent list yet — demo options are for preview. We&rsquo;ll confirm the scent with you before making.</span>}
              </label>
              <label className="grid gap-1 text-sm sm:col-span-2">
                Custom-design request (optional)
                <textarea className="field min-h-20" value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="e.g. a teal ornament with a name embossed" maxLength={400} />
              </label>
            </fieldset>
          </div>

          {/* right: live box */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass rounded-[32px] p-6">
              <div className="flex items-center justify-between text-sm">
                <span>{used} / {slots} slots used</span>
                <span>{pieces} piece{pieces === 1 ? "" : "s"}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Box capacity" aria-valuemin={0} aria-valuemax={slots} aria-valuenow={Math.min(used, slots)}>
                <div className={`h-full rounded-full transition-all duration-500 ${over ? "bg-red-400" : "bg-gold-soft"}`} style={{ width: `${Math.min(100, (used / slots) * 100)}%` }} />
              </div>
              {over && <p role="alert" className="mt-2 text-sm text-red-300">Too many pieces for a {slots}-slot box — remove some or choose a bigger box.</p>}

              <div ref={boxRef} className="relative mx-auto mt-8 w-full max-w-[420px]" aria-hidden>
                {/* box body */}
                <div className="relative rounded-2xl bg-gradient-to-b from-[#8a1d36] to-[#4a0f1f] p-4 shadow-[inset_0_8px_30px_rgba(0,0,0,.5),0_30px_60px_-20px_rgba(0,0,0,.7)]">
                  <div className="grid gap-2 rounded-xl bg-[#2a0c14] p-3 [grid-auto-flow:dense]" style={{ gridTemplateColumns: `repeat(${COLS[slots]}, minmax(0,1fr))`, gridAutoRows: "72px" }}>
                    {tiles.map((t) => (
                      <div
                        key={`${t.id}-${t.k}`}
                        data-tile={t.id}
                        className="grid place-items-center rounded-lg bg-[#f4ede0]/10 p-1"
                        style={{ gridColumn: t.size === "S" ? "span 1" : "span 2", gridRow: t.size === "L" ? "span 2" : "span 1" }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t.image} alt="" className="max-h-full max-w-full object-contain" />
                      </div>
                    ))}
                    {Array.from({ length: Math.max(0, slots - used) }).map((_, i) => (
                      <div key={`e${i}`} className="rounded-lg border border-dashed border-white/15" />
                    ))}
                  </div>
                </div>
                {/* lid + ribbon */}
                {wrapped && (
                  <div className="gb-lid absolute inset-[-6px] rounded-2xl bg-gradient-to-br from-[#9a2440] via-[#7a1730] to-[#4a0f1f] shadow-2xl">
                    <div className="gb-band-v absolute inset-y-0 left-1/2 w-8 -translate-x-1/2" style={{ background: `linear-gradient(90deg, ${ribbonObj.color}, #fff8, ${ribbonObj.color})` }} />
                    <div className="gb-band-h absolute inset-x-0 top-1/2 h-8 -translate-y-1/2" style={{ background: `linear-gradient(180deg, ${ribbonObj.color}, #fff8, ${ribbonObj.color})` }} />
                    <svg className="gb-bow absolute left-1/2 top-1/2 h-28 w-40 -translate-x-1/2 -translate-y-[60%]" viewBox="0 0 160 110">
                      <path d="M80 60 C40 0, 0 30, 30 70 Z" fill={ribbonObj.color} stroke="#0003" />
                      <path d="M80 60 C120 0, 160 30, 130 70 Z" fill={ribbonObj.color} stroke="#0003" />
                      <path d="M76 62 L56 108 L70 100 L80 64 L90 100 L104 108 L84 62Z" fill={ribbonObj.color} stroke="#0003" />
                      <circle cx="80" cy="62" r="11" fill={ribbonObj.color} stroke="#0003" />
                    </svg>
                    {(to || from) && (
                      <div className="gb-tag absolute bottom-6 right-5 rotate-[-6deg] rounded-md bg-[#f4ede0] px-3 py-2 font-serif text-sm text-[#2a0c14] shadow-lg">
                        {to && <p>To: {to}</p>}
                        {from && <p>From: {from}</p>}
                      </div>
                    )}
                  </div>
                )}
              </div>
              <p className="sr-only" aria-live="polite">{wrapped ? "Your gift box is wrapped." : ""}</p>

              <dl className="mt-8 grid gap-1 text-sm">
                <div className="flex justify-between"><dt>{box.label}</dt><dd>{money(box.price)}</dd></div>
                <div className="flex justify-between"><dt>Pieces ({pieces})</dt><dd>{money(itemsTotal)}</dd></div>
                <div className="flex justify-between border-t border-white/10 pt-2 text-lg font-semibold"><dt>Total</dt><dd>{money(total)}</dd></div>
              </dl>
              {!PRICES_CONFIRMED && <p className="mt-2"><span className="demo-tag">Demo prices</span></p>}
              <div className="mt-5 grid grid-cols-2 gap-2">
                {!wrapped ? (
                  <button type="button" className="btn btn-ghost" disabled={pieces === 0 || over} onClick={wrap}>Close & wrap</button>
                ) : (
                  <button type="button" className="btn btn-ghost" onClick={unwrap}>Open box</button>
                )}
                <button type="button" className="btn btn-gold" disabled={pieces === 0 || over} onClick={addBox}>Add box to bag</button>
              </div>
              {pieces > 0 && <button type="button" onClick={reset} className="mt-3 text-xs text-ivory/60 underline">Empty the box</button>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
