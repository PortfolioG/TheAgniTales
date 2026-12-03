"use client";

import { useState } from "react";
import { useShop } from "@/lib/shop";
import { Modal } from "./Modal";
import { PRODUCTS, productById, money, PRICES_CONFIRMED, CONTACT, SHIPPING } from "@/data/store";

export function ProductDialog() {
  const { productOpen, openProduct, addToCart, toggleWish, isWished } = useShop();
  const p = productOpen ? productById(productOpen) : null;
  return (
    <Modal open={!!p} onClose={() => openProduct(null)} label={p ? `${p.name} details` : "Product details"}>
      {p && (
        <div className="grid md:grid-cols-2">
          <div className="flex min-h-[320px] items-center justify-center bg-[radial-gradient(circle_at_50%_40%,#5a1a2a,#14070b)] p-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.image} alt={p.name} className="candle-shadow max-h-[420px] w-auto object-contain" />
          </div>
          <div className="p-8 sm:p-10">
            <p className="eyebrow">{p.collection}</p>
            <h2 className="mt-2 font-serif text-5xl">{p.name}</h2>
            <p className="mt-1 text-sm text-ivory/60">{p.kind}</p>
            <p className="mt-5 text-ivory/80">{p.blurb}</p>
            <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-white/10 p-3">
                <dt className="text-xs uppercase tracking-widest text-ivory/50">{p.pieces > 1 ? `Set of ${p.pieces}` : "Price"}</dt>
                <dd className="mt-1 text-xl font-semibold">{money(p.price)}</dd>
              </div>
              {p.unitPrice != null && (
                <div className="rounded-2xl border border-white/10 p-3">
                  <dt className="text-xs uppercase tracking-widest text-ivory/50">Individual piece</dt>
                  <dd className="mt-1 text-xl font-semibold">{money(p.unitPrice)}</dd>
                </div>
              )}
            </dl>
            {!PRICES_CONFIRMED && <p className="mt-3"><span className="demo-tag">Demo prices — not confirmed</span></p>}
            <ul className="mt-6 grid gap-1.5 text-sm text-ivory/70">
              <li>· Scent: multiple options — ask when ordering <span className="demo-tag ml-1">List not confirmed</span></li>
              <li>· Shipping available{SHIPPING.rates ? ` — ${SHIPPING.rates}` : " — rates to be confirmed"}</li>
              <li>· Custom colours and designs made to order</li>
              {p.dessert && <li>· Decorative wax creation. Not edible.</li>}
              {p.fromCatalogueArt && <li>· Image from our collection sheet; product photo coming soon.</li>}
            </ul>
            <div className="mt-8 flex flex-wrap gap-2">
              <button type="button" className="btn btn-gold" onClick={() => addToCart({ kind: "product", productId: p.id, name: p.name, image: p.image, price: p.price, detail: p.pieces > 1 ? `Set of ${p.pieces}` : undefined })}>
                Add {p.pieces > 1 ? "set" : ""} to bag — {money(p.price)}
              </button>
              <button type="button" className="btn btn-ghost" aria-pressed={isWished(p.id)} onClick={() => toggleWish(p.id)}>
                {isWished(p.id) ? "♥ Saved" : "♡ Save"}
              </button>
              <a className="btn btn-ghost" href={`sms:${CONTACT.phoneE164}?&body=${encodeURIComponent(`Hi! I'd like to order the ${p.name}.`)}`}>
                Text to order
              </a>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

export function CartPanel() {
  const { panel, openPanel, cart, setQty, removeLine, subtotal } = useShop();
  return (
    <Modal open={panel === "cart"} onClose={() => panel === "cart" && openPanel(null)} label="Your bag" variant="drawer">
      <div className="flex min-h-full flex-col p-6">
        <h2 className="font-serif text-4xl">Your bag</h2>
        {cart.length === 0 ? (
          <p className="mt-6 text-ivory/70">Your bag is empty. Every flame starts somewhere.</p>
        ) : (
          <ul className="mt-6 grid gap-4">
            {cart.map((l) => (
              <li key={l.key} className="flex gap-4 rounded-2xl border border-white/10 p-3">
                <div className="grid h-20 w-20 shrink-0 place-items-center rounded-xl bg-white/5 p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.image} alt="" className="max-h-full w-auto object-contain" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-xl leading-tight">{l.name}</p>
                  {l.detail && <p className="mt-0.5 line-clamp-3 text-xs text-ivory/60">{l.detail}</p>}
                  <div className="mt-2 flex items-center gap-2">
                    <button type="button" className="h-8 w-8 rounded-full border border-white/20" aria-label={`Decrease ${l.name}`} onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                    <span aria-live="polite" className="w-6 text-center">{l.qty}</span>
                    <button type="button" className="h-8 w-8 rounded-full border border-white/20" aria-label={`Increase ${l.name}`} onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                    <button type="button" className="ml-auto text-xs text-ivory/60 underline" onClick={() => removeLine(l.key)}>Remove</button>
                  </div>
                </div>
                <p className="font-semibold">{money(l.price * l.qty)}</p>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-6">
          <div className="gold-rule mb-4" />
          <p className="flex justify-between text-lg"><span>Subtotal</span><span className="font-semibold">{money(subtotal)}</span></p>
          <p className="mt-1 text-xs text-ivory/55">Shipping: {SHIPPING.rates ?? "rates to be confirmed"}.{!PRICES_CONFIRMED && " Prices are demo placeholders."}</p>
          <button type="button" disabled={cart.length === 0} className="btn btn-gold mt-4 w-full" onClick={() => openPanel("checkout")}>
            Continue to checkout (demo)
          </button>
        </div>
      </div>
    </Modal>
  );
}

export function WishlistPanel() {
  const { panel, openPanel, wishlist, toggleWish, openProduct } = useShop();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <Modal open={panel === "wishlist"} onClose={() => panel === "wishlist" && openPanel(null)} label="Wishlist" variant="drawer">
      <div className="p-6">
        <h2 className="font-serif text-4xl">Wishlist</h2>
        {items.length === 0 ? (
          <p className="mt-6 text-ivory/70">Tap ♡ on any candle to save it here.</p>
        ) : (
          <ul className="mt-6 grid gap-3">
            {items.map((p) => (
              <li key={p.id} className="flex items-center gap-4 rounded-2xl border border-white/10 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className="h-16 w-16 object-contain" />
                <div className="flex-1">
                  <p className="font-serif text-xl">{p.name}</p>
                  <button type="button" className="text-xs underline text-ivory/70" onClick={() => { openPanel(null); openProduct(p.id); }}>View</button>
                </div>
                <button type="button" className="text-xs text-ivory/60 underline" onClick={() => toggleWish(p.id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Modal>
  );
}

export function CheckoutPanel() {
  const { panel, openPanel, cart, subtotal, clearCart } = useShop();
  const [done, setDone] = useState(false);
  const summary = cart.map((l) => `${l.qty}× ${l.name}${l.detail ? ` (${l.detail})` : ""}`).join("\n");
  return (
    <Modal open={panel === "checkout"} onClose={() => { if (panel === "checkout") openPanel(null); setDone(false); }} label="Demo checkout">
      <div className="p-8 sm:p-10">
        <p className="demo-tag">Demo checkout — no payment is taken</p>
        <h2 className="mt-3 font-serif text-4xl">{done ? "Order request ready" : "Checkout"}</h2>
        {!done ? (
          <form
            className="mt-6 grid gap-4 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <label className="grid gap-1 text-sm">Name<input required className="field" name="name" autoComplete="name" /></label>
            <label className="grid gap-1 text-sm">Email<input required type="email" className="field" name="email" autoComplete="email" /></label>
            <label className="grid gap-1 text-sm sm:col-span-2">Delivery city / ZIP<input className="field" name="city" autoComplete="postal-code" /></label>
            <div className="rounded-2xl border border-dashed border-gold/40 p-4 text-sm text-ivory/70 sm:col-span-2">
              Online payment isn&rsquo;t connected yet. No card details are collected here. Submitting prepares your order summary to send to us by text or call.
            </div>
            <p className="flex justify-between text-lg sm:col-span-2"><span>Subtotal</span><strong>{money(subtotal)}</strong></p>
            <button className="btn btn-gold sm:col-span-2" type="submit">Place demo order</button>
          </form>
        ) : (
          <div className="mt-6">
            <pre className="whitespace-pre-wrap rounded-2xl bg-black/30 p-4 text-sm">{summary || "—"}</pre>
            <p className="mt-4 text-ivory/75">To place this order for real, send it to us — we&rsquo;ll confirm availability, scent, price and shipping.</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <a className="btn btn-gold" href={`sms:${CONTACT.phoneE164}?&body=${encodeURIComponent(`Hi The Agni Tales! I'd like to order:\n${summary}`)}`}>Text order to {CONTACT.phoneDisplay}</a>
              <a className="btn btn-ghost" href={`tel:${CONTACT.phoneE164}`}>Call</a>
              <button type="button" className="btn btn-ghost" onClick={() => { clearCart(); openPanel(null); setDone(false); }}>Clear bag</button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export function Toast() {
  const { toast, openPanel } = useShop();
  return (
    <div aria-live="polite" className="pointer-events-none fixed bottom-5 left-1/2 z-[80] -translate-x-1/2">
      {toast && (
        <div className="glass pointer-events-auto flex items-center gap-3 rounded-full px-5 py-3 text-sm shadow-xl">
          {toast}
          <button type="button" className="font-semibold text-gold-soft underline" onClick={() => openPanel("cart")}>View bag</button>
        </div>
      )}
    </div>
  );
}
