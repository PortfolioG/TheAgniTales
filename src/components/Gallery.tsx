"use client";

import { useRef } from "react";
import { PRODUCTS, money, PRICES_CONFIRMED } from "@/data/store";
import { useShop } from "@/lib/shop";
import { gsap, useGSAP, useReducedMotion } from "@/lib/motion";

const TINTS = ["#3a0a16", "#0d2c20", "#4a2c1c", "#5a1a2a", "#1f3a2c", "#3a2410"];

/** Horizontal collection gallery: pinned & scroll-driven; a native horizontal scroller with reduced motion. */
export function Gallery() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { openProduct, toggleWish, isWished, addToCart } = useShop();

  useGSAP(
    () => {
      if (reduced) return;
      const q = gsap.utils.selector(root);
      const track = q(".g-track")[0] as HTMLElement;
      const shift = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);
      const tween = gsap.to(track, {
        x: () => -shift(),
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${shift()}`, scrub: 1, pin: true, invalidateOnRefresh: true },
      });
      // parallax the candle inside each card for depth
      q(".g-img").forEach((img) => {
        gsap.fromTo(img, { xPercent: 10 }, { xPercent: -10, ease: "none", scrollTrigger: { trigger: img, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
      });
      // keep keyboard focus visible inside the pinned track
      q(".g-card").forEach((card) => {
        card.addEventListener("focusin", () => {
          const st = tween.scrollTrigger!;
          const ratio = Math.min(1, Math.max(0, ((card as HTMLElement).offsetLeft - window.innerWidth * 0.3) / shift()));
          const y = st.start + (st.end - st.start) * ratio;
          if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true });
          else window.scrollTo(0, y);
        });
      });
    },
    { scope: root, dependencies: [reduced], revertOnUpdate: true },
  );

  return (
    <section id="collection" ref={root} aria-labelledby="col-title" className="relative overflow-hidden bg-[linear-gradient(180deg,#1f0d12,#14070b)]">
      <div className="flex min-h-[100svh] flex-col justify-center py-24">
        <div className="mx-auto mb-10 flex w-full max-w-7xl flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
          <div>
            <p className="eyebrow">The collection</p>
            <h2 id="col-title" className="mt-2 font-serif text-5xl sm:text-6xl">
              Candle & wax <em className="text-gold-soft">creations</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-ivory/65">
            {PRODUCTS.length} designs. Dessert-shaped pieces are decorative candles and wax creations — not edible.
            {!PRICES_CONFIRMED && " Prices shown are demo placeholders."}
          </p>
        </div>
        <ul className={`g-track flex gap-5 px-5 sm:px-8 ${reduced ? "no-scrollbar snap-x overflow-x-auto pb-4" : "w-max"}`}>
          {PRODUCTS.map((p, i) => (
            <li key={p.id} className="g-card group relative w-[78vw] max-w-[340px] shrink-0 snap-start sm:w-[340px]">
              <div className="relative overflow-hidden rounded-[28px] border border-white/10" style={{ background: `radial-gradient(120% 90% at 50% 30%, ${TINTS[i % TINTS.length]}, #14070b)` }}>
                <div className="flex h-[300px] items-center justify-center p-8">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.image} alt={p.name} loading="lazy" className="g-img candle-shadow max-h-full w-auto object-contain transition duration-700 group-hover:scale-105" />
                </div>
                <button
                  type="button"
                  onClick={() => toggleWish(p.id)}
                  aria-pressed={isWished(p.id)}
                  aria-label={`${isWished(p.id) ? "Remove" : "Save"} ${p.name} ${isWished(p.id) ? "from" : "to"} wishlist`}
                  className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/30 text-lg backdrop-blur hover:bg-black/50"
                >
                  {isWished(p.id) ? "♥" : "♡"}
                </button>
                {p.dessert && <span className="absolute left-4 top-4 rounded-full bg-black/35 px-3 py-1 text-[10px] uppercase tracking-widest backdrop-blur">Wax · not edible</span>}
              </div>
              <div className="mt-4 flex items-start justify-between gap-3 px-1">
                <div>
                  <h3 className="font-serif text-2xl">{p.name}</h3>
                  <p className="text-xs text-ivory/60">{p.kind}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{money(p.price)}</p>
                  <p className="text-[10px] uppercase tracking-widest text-ivory/50">{p.pieces > 1 ? "Set price" : "Each"}</p>
                </div>
              </div>
              <div className="mt-3 flex gap-2 px-1">
                <button type="button" className="btn btn-ghost flex-1 py-2 text-xs" onClick={() => openProduct(p.id)}>
                  View details
                </button>
                <button type="button" className="btn btn-gold flex-1 py-2 text-xs" onClick={() => addToCart({ kind: "product", productId: p.id, name: p.name, image: p.image, price: p.price })}>
                  Add to bag
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
