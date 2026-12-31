"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useState } from "react";
import { playMetallicClick } from "@/lib/sound";
import { stageStore } from "@/lib/stageStore";

const NAV_ITEMS = [
  { label: "STORY", href: "/" },
  { label: "ARSENAL", href: "/arsenal" },
  { label: "ARENA", href: "/arena" },
  { label: "INITIATE", href: "/initiate" },
];

export function Navbar() {
  const pathname = usePathname();
  const [audioOn, setAudioOn] = useState(stageStore.state.audioEnabled);

  useEffect(() => {
    return stageStore.subscribe(() => {
      setAudioOn(stageStore.state.audioEnabled);
    });
  }, []);

  const toggleAudio = () => {
    const next = !stageStore.state.audioEnabled;
    stageStore.setAudioEnabled(next);
    if (next) playMetallicClick(760);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-6 py-5 md:px-12 md:py-7 pointer-events-none">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between">
        {/* Brand Wordmark (Homage to spaced luxury serif branding) */}
        <Link
          href="/"
          onClick={() => playMetallicClick(520)}
          onMouseEnter={() => stageStore.setCursor("pointer")}
          onMouseLeave={() => stageStore.setCursor("default")}
          className="pointer-events-auto group flex items-center gap-3 text-[#f2ece4]"
        >
          <span className="font-editorial text-lg tracking-[0.42em] md:text-xl font-medium transition-colors group-hover:text-[#e5be8d]">
            KRONOS
          </span>
        </Link>

        {/* Centered Navigation */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-9">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => {
                  playMetallicClick(640);
                  if (item.href === "/" && pathname === "/") {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }}
                onMouseEnter={() => stageStore.setCursor("pointer")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className={`relative text-[11px] font-medium tracking-[0.26em] transition-colors duration-300 ${
                  active
                    ? "text-[#f2ece4]"
                    : "text-[#a69c92] hover:text-[#f2ece4]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-[1px] bg-[#c99b66] transition-all duration-300 ${
                    active ? "w-full opacity-100" : "w-0 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Sound Toggle + Luxury Pill CTA */}
        <div className="pointer-events-auto flex items-center gap-3">
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={audioOn ? "Mute sound effects" : "Enable sound effects"}
            onMouseEnter={() => stageStore.setCursor("pointer")}
            onMouseLeave={() => stageStore.setCursor("default")}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e8dfd5]/15 bg-[#120e0c]/60 text-[#a69c92] backdrop-blur-md transition hover:border-[#c99b66]/60 hover:text-[#f2ece4]"
          >
            {audioOn ? <Volume2 className="h-3.5 w-3.5 text-[#c99b66]" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => {
              playMetallicClick(780);
              stageStore.setBookingModalOpen(true);
            }}
            onMouseEnter={() => stageStore.setCursor("pointer")}
            onMouseLeave={() => stageStore.setCursor("default")}
            className="group flex items-center gap-2.5 rounded-full border border-[#e8dfd5]/25 bg-[#120e0c]/55 px-5 py-2.5 text-[10px] md:text-[11px] font-medium tracking-[0.22em] text-[#f2ece4] backdrop-blur-md transition-all duration-300 hover:border-[#c99b66] hover:bg-[#c99b66]/10"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff542b] animate-pulse-slow shadow-[0_0_8px_#ff542b]" />
            <span>CLAIM PASS</span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Nav Strip */}
      <nav className="pointer-events-auto mt-3 flex md:hidden items-center justify-center gap-5 border-t border-[#e8dfd5]/10 pt-2.5 backdrop-blur-sm">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[10px] tracking-[0.22em] ${
                active ? "text-[#e5be8d]" : "text-[#a69c92]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
