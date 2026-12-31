"use client";

import { useEffect, useState } from "react";
import { playMetallicClick } from "@/lib/sound";
import { ARTIFACTS, STORY_CHAPTERS } from "@/lib/story";
import { stageStore } from "@/lib/stageStore";
import { scrollToStoryChapter } from "./SmoothScrollManager";

export function StoryHud() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [rpmDisplay, setRpmDisplay] = useState(120);

  useEffect(() => {
    const unsub = stageStore.subscribe(() => {
      setActiveIdx(stageStore.state.activeChapterIndex);
    });

    const interval = setInterval(() => {
      const vel = Math.abs(stageStore.state.velocity);
      setRpmDisplay(Math.round(120 + Math.min(vel * 42, 1850)));
    }, 120);

    return () => {
      unsub();
      clearInterval(interval);
    };
  }, []);

  const chapter = STORY_CHAPTERS[activeIdx] ?? STORY_CHAPTERS[0];
  const artifact = ARTIFACTS[chapter.modelId];

  return (
    <>
      {/* Right Edge Gaming Progression Rail */}
      <aside className="fixed right-5 md:right-9 top-1/2 -translate-y-1/2 z-30 hidden sm:flex flex-col items-end gap-4 pointer-events-auto">
        <div className="mb-1 flex flex-col items-end text-right">
          <span className="font-hud text-[9px] tracking-[0.26em] text-[#c99b66]">
            {chapter.levelTag}
          </span>
          <span className="font-hud text-[10px] tracking-[0.18em] text-[#f2ece4]/80">
            {chapter.xpMilestone.toLocaleString()} XP
          </span>
        </div>

        <div className="flex flex-col items-end gap-3">
          {STORY_CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeIdx;
            const passed = idx < activeIdx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  playMetallicClick(660 + idx * 40);
                  scrollToStoryChapter(idx);
                }}
                onMouseEnter={() => stageStore.setCursor("pointer")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className="group flex items-center gap-3 py-0.5 text-right"
              >
                <span
                  className={`font-hud text-[9px] tracking-[0.22em] transition-all duration-300 ${
                    isActive
                      ? "opacity-100 translate-x-0 text-[#f2ece4]"
                      : "opacity-0 translate-x-2 group-hover:opacity-80 group-hover:translate-x-0 text-[#a69c92]"
                  }`}
                >
                  0{idx + 1} · {ARTIFACTS[ch.modelId].name}
                </span>
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-2.5 w-2.5 bg-[#ff542b] shadow-[0_0_12px_#ff542b]"
                      : passed
                        ? "h-1.5 w-1.5 bg-[#c99b66]"
                        : "h-1.5 w-1.5 bg-[#f2ece4]/25 group-hover:bg-[#f2ece4]/70"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Bottom Atmospheric Telemetry Bar (Echoing luxury editorial framing) */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-6 pb-5 md:px-12 md:pb-7">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between">
          {/* Bottom-left Scroll / Velocity cue */}
          <div className="flex items-center gap-3">
            <span className="block h-5 w-[1px] bg-gradient-to-b from-[#c99b66] to-transparent" />
            <span className="font-hud text-[10px] tracking-[0.26em] text-[#a69c92]">
              {activeIdx === 3
                ? `LIVE OUTPUT // ${rpmDisplay} RPM`
                : activeIdx === 5
                  ? "CHRONICLE COMPLETE // LVL MAX"
                  : "SCROLL TO EXPLORE"}
            </span>
          </div>

          {/* Bottom-right Active Artifact & Chapter Tag */}
          <div className="flex items-center gap-4 text-right">
            <span className="hidden sm:inline font-hud text-[10px] tracking-[0.24em] text-[#a69c92]">
              {artifact.code} · {artifact.name}
            </span>
            <span className="rounded-full border border-[#e8dfd5]/15 bg-[#120e0c]/60 px-3 py-1 font-hud text-[10px] tracking-[0.2em] text-[#e5be8d] backdrop-blur-md">
              CH 0{activeIdx + 1} / 06
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
