"use client";

import { useState } from "react";
import { ShopProvider } from "@/lib/shop";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Worlds } from "@/components/Worlds";
import { WaxWaterfall } from "@/components/WaxWaterfall";
import { Story } from "@/components/Story";
import { ScentCraft } from "@/components/ScentCraft";
import { Gallery } from "@/components/Gallery";
import { GiftBuilder } from "@/components/GiftBuilder";
import { CustomOrder } from "@/components/CustomOrder";
import { Finale } from "@/components/Finale";
import { CartPanel, CheckoutPanel, ProductDialog, Toast, WishlistPanel } from "@/components/Panels";

export default function Home() {
  const [ready, setReady] = useState(false);
  return (
    <ShopProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <Loader onDone={() => setReady(true)} />
      <SmoothScroll />
      <Nav />
      <main id="main">
        <Hero started={ready} />
        <Worlds />
        <WaxWaterfall />
        <Story />
        <ScentCraft />
        <Gallery />
        <GiftBuilder />
        <CustomOrder />
        <Finale />
      </main>
      <ProductDialog />
      <CartPanel />
      <WishlistPanel />
      <CheckoutPanel />
      <Toast />
    </ShopProvider>
  );
}
