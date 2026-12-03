"use client";

import { useEffect, useState } from "react";
import { useShop } from "@/lib/shop";
import { scrollToId } from "./SmoothScroll";
import { setMotionPreference, useReducedMotion } from "@/lib/motion";

const LINKS = [
  ["worlds", "Worlds"],
  ["story", "Craft"],
  ["collection", "Collection"],
  ["gift-builder", "Gift Box"],
  ["custom", "Custom Orders"],
] as const;

export function FlameMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" className={className} aria-hidden>
      <defs>
        <linearGradient id="fm" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#b88a2e" />
          <stop offset="1" stopColor="#f3d98f" />
        </linearGradient>
      </defs>
      <path d="M12 1 C15 8 21 11 21 19 A9 9 0 0 1 3 19 C3 14 6 12 8 8 C9 12 11 13 12 13 C11 9 11 5 12 1Z" fill="url(#fm)" />
      <path d="M12 16 C14 19 15 21 15 23 A3 3 0 0 1 9 23 C9 21 11 19 12 16Z" fill="#2a0c14" opacity=".55" />
    </svg>
  );
}

export function Nav() {
  const { count, wishlist, openPanel } = useShop();
  const reduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const go = (id: string) => {
    setMenu(false);
    scrollToId(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,padding] duration-500 ${
        scrolled ? "bg-[#1c0a10]/75 py-2 backdrop-blur-xl" : "py-4"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center gap-4 px-5 sm:px-8">
        <a href="#top" onClick={(e) => { e.preventDefault(); go("top"); }} className="flex items-center gap-2">
          <FlameMark className="h-7 w-5" />
          <span className="font-serif text-xl tracking-wide text-ivory sm:text-2xl">The Agni Tales</span>
        </a>
        <ul className="ml-auto hidden items-center gap-6 lg:flex">
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => { e.preventDefault(); go(id); }}
                className="text-sm text-ivory/80 transition hover:text-gold-soft"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1 lg:ml-6">
          <button
            type="button"
            onClick={() => setMotionPreference(!reduced)}
            aria-pressed={reduced}
            className="hidden rounded-full px-3 py-2 text-xs text-ivory/70 hover:text-gold-soft sm:block"
          >
            {reduced ? "Motion: reduced" : "Reduce motion"}
          </button>
          <button type="button" onClick={() => openPanel("wishlist")} className="relative rounded-full p-2.5 hover:bg-white/10" aria-label={`Wishlist, ${wishlist.length} saved`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
            </svg>
            {wishlist.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-[#2a0c14]">{wishlist.length}</span>}
          </button>
          <button type="button" onClick={() => openPanel("cart")} className="relative rounded-full p-2.5 hover:bg-white/10" aria-label={`Bag, ${count} items`}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M5 8h14l-1 12H6L5 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[10px] font-bold text-[#2a0c14]">{count}</span>}
          </button>
          <button
            type="button"
            className="rounded-full p-2.5 hover:bg-white/10 lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setMenu((m) => !m)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              {menu ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>
      {menu && (
        <div id="mobile-menu" className="glass mx-4 mt-2 rounded-2xl p-4 lg:hidden">
          <ul className="grid gap-1">
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => { e.preventDefault(); go(id); }} className="block rounded-xl px-3 py-3 font-serif text-xl hover:bg-white/5">
                  {label}
                </a>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => setMotionPreference(!reduced)} aria-pressed={reduced} className="w-full rounded-xl px-3 py-3 text-left text-sm text-ivory/80 hover:bg-white/5">
                {reduced ? "Motion: reduced (tap for full)" : "Reduce motion"}
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
