"use client";

import { useState } from "react";
import { CONTACT, CONFIRMED_SCENTS, DEMO_SCENTS, SHIPPING } from "@/data/store";

const HIGHLIGHTS = [
  { t: "Shipping available", d: SHIPPING.rates ?? "We ship. Rates and delivery times confirmed when you order.", flag: !SHIPPING.rates },
  { t: "Custom designs, made to order", d: "Your colours, shapes and names — poured just for you." },
  { t: "Multiple scent options", d: CONFIRMED_SCENTS.length ? CONFIRMED_SCENTS.join(", ") : "Several scents available — ask us for the current list.", flag: !CONFIRMED_SCENTS.length },
  { t: "Gifts for every occasion", d: "Birthdays, Valentine’s Day, baby showers, housewarmings and the holidays." },
];

export function CustomOrder() {
  const [sent, setSent] = useState<string | null>(null);

  return (
    <section id="custom" aria-labelledby="co-title" className="relative bg-[#14070b] px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((h) => (
            <li key={h.t} className="glass rounded-3xl p-6">
              <h3 className="font-serif text-2xl">{h.t}</h3>
              <p className="mt-2 text-sm text-ivory/70">{h.d}</p>
              {h.flag && <p className="mt-3"><span className="demo-tag">Details to be confirmed</span></p>}
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow">Custom orders</p>
            <h2 id="co-title" className="mt-2 font-serif text-5xl sm:text-6xl">
              Tell us the story <em className="text-gold-soft">you want to light</em>
            </h2>
            <p className="mt-4 text-ivory/70">More designs and customisations are available on request. Describe your idea and we&rsquo;ll get back to you.</p>
            <div className="mt-8 rounded-3xl border border-gold/30 p-6">
              <p className="text-sm uppercase tracking-widest text-ivory/60">Contact to order</p>
              <a href={`tel:${CONTACT.phoneE164}`} className="mt-1 block font-serif text-4xl text-gold-soft hover:underline">{CONTACT.phoneDisplay}</a>
              <div className="mt-4 flex flex-wrap gap-2">
                <a className="btn btn-gold py-2.5" href={`sms:${CONTACT.phoneE164}`}>Text us</a>
                <a className="btn btn-ghost py-2.5" href={`tel:${CONTACT.phoneE164}`}>Call</a>
              </div>
            </div>
          </div>

          <form
            className="glass grid gap-4 rounded-[32px] p-7 sm:grid-cols-2"
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const lines = ["design", "colour", "scent", "occasion", "quantity", "name", "contact"]
                .map((k) => `${k[0].toUpperCase() + k.slice(1)}: ${f.get(k) || "—"}`)
                .join("\n");
              setSent(lines);
            }}
          >
            <p className="sm:col-span-2"><span className="demo-tag">Demo form — not sent anywhere yet</span></p>
            <label className="grid gap-1 text-sm sm:col-span-2">Preferred design<textarea required name="design" className="field min-h-24" placeholder="Shape, style, inspiration…" /></label>
            <label className="grid gap-1 text-sm">Colour<input name="colour" className="field" placeholder="e.g. emerald & gold" /></label>
            <label className="grid gap-1 text-sm">Scent
              <select name="scent" className="field" defaultValue="Not sure — advise me">
                <option>Not sure — advise me</option>
                <option>Unscented</option>
                {CONFIRMED_SCENTS.map((s) => <option key={s}>{s}</option>)}
                <optgroup label="Demo scents (not yet confirmed)">
                  {DEMO_SCENTS.map((s) => <option key={s} value={`${s} (demo)`}>{s} — demo</option>)}
                </optgroup>
              </select>
            </label>
            <label className="grid gap-1 text-sm">Occasion
              <select name="occasion" className="field">
                {["Christmas", "Birthday", "Valentine’s Day", "Baby shower", "Housewarming", "Wedding / event", "Other"].map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-sm">Quantity<input name="quantity" type="number" min={1} defaultValue={1} className="field" /></label>
            <label className="grid gap-1 text-sm">Your name<input required name="name" className="field" autoComplete="name" /></label>
            <label className="grid gap-1 text-sm">Phone or email<input required name="contact" className="field" /></label>
            <button type="submit" className="btn btn-gold sm:col-span-2">Prepare my request</button>
            {sent && (
              <div role="status" className="rounded-2xl bg-black/30 p-4 text-sm sm:col-span-2">
                <p className="font-semibold">Request prepared (demo — nothing was sent).</p>
                <pre className="mt-2 whitespace-pre-wrap text-ivory/75">{sent}</pre>
                <a className="btn btn-gold mt-3 py-2" href={`sms:${CONTACT.phoneE164}?&body=${encodeURIComponent(`Custom order enquiry — The Agni Tales\n${sent}`)}`}>Send it by text</a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
