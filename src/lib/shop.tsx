"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type CartLine = {
  key: string;
  kind: "product" | "giftbox";
  productId?: string;
  name: string;
  image: string;
  price: number;
  qty: number;
  detail?: string;
};

type Panel = null | "cart" | "wishlist" | "checkout";

type ShopState = {
  cart: CartLine[];
  wishlist: string[];
  addToCart: (line: Omit<CartLine, "qty" | "key"> & { key?: string; qty?: number }) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  toggleWish: (id: string) => void;
  isWished: (id: string) => boolean;
  panel: Panel;
  openPanel: (p: Panel) => void;
  productOpen: string | null;
  openProduct: (id: string | null) => void;
  toast: string | null;
  notify: (msg: string) => void;
  count: number;
  subtotal: number;
};

const ShopCtx = createContext<ShopState | null>(null);
const KEY = "agni-tales:v1";

function load(): { cart: CartLine[]; wishlist: string[] } {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      return { cart: Array.isArray(d.cart) ? d.cart : [], wishlist: Array.isArray(d.wishlist) ? d.wishlist : [] };
    }
  } catch {
    /* storage unavailable */
  }
  return { cart: [], wishlist: [] };
}

export function ShopProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [panel, setPanel] = useState<Panel>(null);
  const [productOpen, setProductOpen] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const d = load();
    setCart(d.cart);
    setWishlist(d.wishlist);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify({ cart, wishlist }));
    } catch {
      /* ignore */
    }
  }, [cart, wishlist, ready]);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2600);
  }, []);

  const addToCart: ShopState["addToCart"] = useCallback(
    (line) => {
      const key = line.key ?? line.productId ?? `${line.kind}-${Date.now()}`;
      setCart((c) => {
        const found = c.find((l) => l.key === key);
        if (found) return c.map((l) => (l.key === key ? { ...l, qty: l.qty + (line.qty ?? 1) } : l));
        return [...c, { ...line, key, qty: line.qty ?? 1 }];
      });
      notify(`${line.name} added to your bag`);
    },
    [notify],
  );

  const value = useMemo<ShopState>(
    () => ({
      cart,
      wishlist,
      addToCart,
      setQty: (key, qty) => setCart((c) => (qty <= 0 ? c.filter((l) => l.key !== key) : c.map((l) => (l.key === key ? { ...l, qty } : l)))),
      removeLine: (key) => setCart((c) => c.filter((l) => l.key !== key)),
      clearCart: () => setCart([]),
      toggleWish: (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
      isWished: (id) => wishlist.includes(id),
      panel,
      openPanel: setPanel,
      productOpen,
      openProduct: setProductOpen,
      toast,
      notify,
      count: cart.reduce((s, l) => s + l.qty, 0),
      subtotal: cart.reduce((s, l) => s + l.qty * l.price, 0),
    }),
    [cart, wishlist, addToCart, panel, productOpen, toast, notify],
  );

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export function useShop() {
  const c = useContext(ShopCtx);
  if (!c) throw new Error("useShop outside ShopProvider");
  return c;
}
