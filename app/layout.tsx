import localFont from "next/font/local";
import { Orbitron, Geist } from "next/font/google";
import "./globals.css";
import lenis, { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { cn } from "@/lib/utils";
import Loader from "@/component/loading/loader";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const satoshi = localFont({
  src: [
    {
      path: "./fonts/Satoshi-Variable.woff2",
      style: "normal",
      weight: "300 900",
    },
    {
      path: "./fonts/Satoshi-VariableItalic.woff2",
      style: "italic",
      weight: "300 900",
    },
  ],
  display: "swap",
});

const fasterStroker = localFont({
  src: "./fonts/Faster-Stroker.otf",
  variable: "--font-fs",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(satoshi.className, fasterStroker.variable, orbitron.variable, "font-sans", geist.variable)}
    >
      <ReactLenis
        root
        options={{
          syncTouch: true,
          touchMultiplier: 1.1, // swipe sensitivity
          syncTouchLerp: 0.075, // how smoothly touch motion settles
          touchInertiaExponent: 1.75, // how quickly momentum fades
        }}
      >
        <body suppressHydrationWarning>
          <Loader />
          {children}
        </body>
      </ReactLenis>
    </html>
  );
}
