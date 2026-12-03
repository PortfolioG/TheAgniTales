# The Agni Tales — Every Flame Tells a Story

Premium Christmas candle storefront built with Next.js 15, React 19, TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger + Draggable) and Lenis.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
# or production
npm run build && npm start
```

Requires Node 18.18+ (tested on Node 22).

## Where to edit things

| What | File |
| --- | --- |
| Prices, scents, shipping, phone, products, gift boxes, ribbons | `src/data/store.ts` |
| The six collection worlds (colours, notes, featured candle) | `src/data/worlds.ts` |
| Candle cut-outs (transparent WebP) | `public/candles/`, `public/pieces/` |

### Placeholder content (clearly labelled on the site)
- **Prices**: none were supplied (pamphlets say `[PRICE]`). All prices are demo values and show a "Demo price" tag while `PRICES_CONFIRMED = false`.
- **Scents**: no scent list was supplied. `CONFIRMED_SCENTS` is empty, so all scent names are tagged "Demo scent". Add real scents there and they become confirmed options in the gift builder and custom-order form.
- **Shipping**: "Shipping available" is shown. Rates and delivery estimates are "to be confirmed" until `SHIPPING.rates` / `SHIPPING.estimate` are set.

### Demo behaviour (no real services connected)
- **Checkout**: no payment is taken and no card data is collected. It builds an order summary to send by text (`sms:`) or call.
- **Newsletter**: emails are not stored.
- **Custom-order form**: it prepares an enquiry and offers "Send it by text". Nothing is sent to a server.
- Cart and wishlist are saved in the browser (localStorage).

To go live, connect e.g. Stripe/Shopify (checkout), Mailchimp/Klaviyo/Resend (newsletter), and a form backend or email service (custom orders).

## Assets
- Product cut-outs were extracted from the supplied photos with background removal (rembg / ISNet) and checked for transparency.
- Christmas Tree Duo, Tree Wax Melts, Tulip Bloom, Blush Rose, Rose Collection and Daisy Bloom had no standalone photo. They were cropped from *The Agni Tales candle collection* sheet and are lower resolution, so swap in real photos when you have them.
- Higgsfield MCP generation was **not used**. The account had 0.5 credits, and the cheapest image is 0.75 credits (a 5 s video is 15). The molten-wax wave, wax waterfall, candle-making scenes, gift-box loader and gift wrapping are all procedural SVG + GSAP animations. To use generated footage later, drop MP4/WebM files in `public/` and swap them into `WaxWaterfall.tsx` / `Story.tsx`.

## Accessibility & motion
- Visible focus rings, skip link, labelled controls, native `<dialog>` modals (focus trap and Esc).
- Worlds carousel: arrow buttons, ← → keys, drag/swipe, dot navigation with `aria-current`, a polite live region, and infinite looping. Transitions are guarded so they can't overlap.
- Reduced motion: the OS setting **or** the on-site "Reduce motion" toggle disables smooth scrolling, pinning and scrubbing. Every animated section falls back to a static layout.
