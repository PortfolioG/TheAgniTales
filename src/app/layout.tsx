import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Agni Tales — Every Flame Tells a Story",
  description:
    "Hand-poured sculptural Christmas candles and wax creations. Custom designs made to order. Shipping available. Order: +1 (617) 717-9239.",
};

export const viewport: Viewport = { themeColor: "#2a0c14" };

// Restores the on-site motion preference before paint (avoids a flash of animation).
const motionScript = `try{var m=localStorage.getItem('agni-tales:motion');if(m)document.documentElement.dataset.motion=m}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
