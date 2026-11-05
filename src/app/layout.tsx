import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { RouteFade } from "@/components/layout/RouteFade";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "Rivervale Shared House", template: "%s · Rivervale Shared House" },
  description: "Private bedrooms, a shared kitchen and living room, short stays in Rivervale, WA.",
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = { themeColor: "#12182b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU" className={`${geist.variable} ${instrumentSerif.variable}`}>
      <body>
        <RouteFade>{children}</RouteFade>
        <RevealObserver />
      </body>
    </html>
  );
}
