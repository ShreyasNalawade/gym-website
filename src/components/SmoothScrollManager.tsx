"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { playChapterPulse } from "@/lib/sound";
import { STORY_CHAPTERS } from "@/lib/story";
import { stageStore } from "@/lib/stageStore";

let activeLenis: Lenis | null = null;

export function scrollToStoryChapter(chapterIndex: number) {
  const ch = STORY_CHAPTERS[chapterIndex];
  if (!ch || typeof window === "undefined") return;
  const maxScroll = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  const targetY = ch.scrollCenter * maxScroll;
  if (activeLenis) {
    activeLenis.scrollTo(targetY, { duration: 1.5 });
  } else {
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }
}

export function SmoothScrollManager() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Sync Next.js App Router path into persistent 3D stage store
  useEffect(() => {
    const nextRoute = pathname || "/";
    stageStore.setRoute(nextRoute);
    stageStore.setExplodeOverride(null);
    if (nextRoute !== "/") {
      stageStore.setMotionValues(0, 0);
      window.scrollTo({ top: 0, behavior: "auto" });
    } else {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      stageStore.setMotionValues(progress, 0);
    }
  }, [pathname]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;
    activeLenis = lenis;

    const updateFromScroll = (scrollPos: number, velocity: number) => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollPos / maxScroll));
      stageStore.setMotionValues(progress, velocity);

      if (stageStore.state.route === "/") {
        let foundIdx = 0;
        for (let i = 0; i < STORY_CHAPTERS.length; i++) {
          const ch = STORY_CHAPTERS[i];
          if (progress >= ch.scrollStart && progress <= ch.scrollEnd) {
            foundIdx = i;
            break;
          }
        }
        if (progress > STORY_CHAPTERS[STORY_CHAPTERS.length - 1].scrollStart) {
          foundIdx = STORY_CHAPTERS.length - 1;
        }
        if (foundIdx !== stageStore.state.activeChapterIndex) {
          stageStore.setActiveChapterIndex(foundIdx);
          playChapterPulse(foundIdx);
        }
      }
    };

    lenis.on("scroll", (e: { scroll: number; velocity: number }) => {
      updateFromScroll(e.scroll, e.velocity);
    });

    // Also support native scroll fallback (e.g. keyboard PageDown / headless scroll)
    const onNativeScroll = () => {
      updateFromScroll(window.scrollY, 0);
    };
    window.addEventListener("scroll", onNativeScroll, { passive: true });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onNativeScroll);
      lenis.destroy();
      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);

  return null;
}
