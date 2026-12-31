import type { Metadata } from "next";
import localFont from "next/font/local";
import { BootVeil } from "@/components/BootVeil";
import { CustomCursor } from "@/components/CustomCursor";
import { GlobalStageLoader } from "@/components/GlobalStageLoader";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollManager } from "@/components/SmoothScrollManager";
import { TrialPassModal } from "@/components/TrialPassModal";
import "./globals.css";

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-cormorant",
});

const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-jakarta",
});

const jetbrains = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/jetbrains-mono-latin-600-normal.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "KRONOS | Bio-Kinetic Performance Sanctuary",
  description:
    "An interactive 3D motion-graphics athletic sanctuary fusing luxury obsidian craftsmanship, calibrated strength engineering, and progressive gaming mastery.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} dark`}
    >
      <body className="relative min-h-screen bg-[#090706] text-[#f2ece4] antialiased selection:bg-[#c99b66]/30 selection:text-[#f2ece4]">
        {/* Persistent Three.js WebGL Stage running across all chapters & routes */}
        <GlobalStageLoader />

        {/* Subtle Luxury Texture & Telemetry Grid Overlays */}
        <div className="film-grain fixed inset-0 z-[1]" />
        <div className="hud-grid pointer-events-none fixed inset-0 z-[1] opacity-40" />

        {/* Smooth Lenis Sync, Navbar, Custom Cursor, Trial Modal & Boot Veil */}
        <SmoothScrollManager />
        <Navbar />
        <CustomCursor />
        <TrialPassModal />
        <BootVeil />

        {/* Page Content Layer */}
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
