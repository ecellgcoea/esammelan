import type { ReactNode } from "react";
import localFont from "next/font/local";
import { Orbitron, Geist } from "next/font/google";
import "./globals.css";
import lenis, { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import { cn } from "@/lib/utils";
import Loader from "@/component/loading/loader";
import { Metadata } from "next";
const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });


export const metadata: Metadata = {
  metadataBase: new URL("https://esammelan.com"),
  title: {
    default: "E-Sammelan '26 | E-Cell GCOEA",
    template: "%s | E-Sammelan '26",
  },
  description:
    "Explore competitions and industry talks at E-Sammelan '26, presented by E-Cell GCOEA. Join us in Amravati on 20 December 2026.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "E-Sammelan '26 | E-Cell GCOEA",
    description:
      "Explore competitions and industry talks at E-Sammelan '26, presented by E-Cell GCOEA. Join us in Amravati on 20 December 2026.",
    url: "https://esammelan.com",
    siteName: "E-Sammelan '26",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Sammelan '26 | E-Cell GCOEA",
    description:
      "Explore competitions and industry talks at E-Sammelan '26, presented by E-Cell GCOEA. Join us in Amravati on 20 December 2026.",
  },
};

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
      className={cn(
        satoshi.className,
        fasterStroker.variable,
        orbitron.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <ReactLenis
        root
        options={{
          syncTouch: true,
          touchMultiplier: 1,
          syncTouchLerp: 0.075,
          touchInertiaExponent: 1.7,
          smoothWheel: true,
          wheelMultiplier: 1,
          stopInertiaOnNavigate: true,
          respectReducedMotion: true,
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
