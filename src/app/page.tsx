"use client";

import { motion } from "framer-motion";
import { ArrowRight, Crosshair, Flame, Layers, Shield, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { scrollToStoryChapter } from "@/components/SmoothScrollManager";
import { StoryHud } from "@/components/StoryHud";
import { playMetallicClick } from "@/lib/sound";
import {
  ARTIFACTS,
  GYM_CLASSES,
  STORY_CHAPTERS,
  type GymClassId,
} from "@/lib/story";
import { stageStore } from "@/lib/stageStore";

export default function HomePage() {
  const [explodeManual, setExplodeManual] = useState(false);
  const [barbellTier, setBarbellTier] = useState<0 | 1 | 2>(2);
  const [selectedClass, setSelectedClass] = useState<GymClassId>("apex");
  const [liveWatts, setLiveWatts] = useState(640);

  useEffect(() => {
    const unsub = stageStore.subscribe(() => {
      setBarbellTier(stageStore.state.barbellLoadTier);
      setSelectedClass(stageStore.state.selectedClassId);
      setExplodeManual(Boolean(stageStore.state.explodeOverride));
    });

    const interval = setInterval(() => {
      const v = Math.abs(stageStore.state.velocity);
      setLiveWatts(Math.round(420 + Math.min(v * 58, 1980)));
    }, 100);

    return () => {
      unsub();
      clearInterval(interval);
    };
  }, []);

  const toggleExplode = () => {
    const next = !explodeManual;
    playMetallicClick(next ? 780 : 520);
    stageStore.setExplodeOverride(next ? true : null);
  };

  const selectLoadTier = (tier: 0 | 1 | 2) => {
    playMetallicClick(540 + tier * 95);
    stageStore.setBarbellLoadTier(tier);
  };

  return (
    <main className="relative w-full">
      <StoryHud />

      {/* ====================================================================
          CHAPTER 1 // HERO — "THE AWAKENING" (KETTLEBELL OBSIDIAN CORE)
         ==================================================================== */}
      <section
        id={STORY_CHAPTERS[0].id}
        className="relative flex min-h-[115vh] items-center px-6 pt-28 pb-24 md:px-14"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between md:flex-row md:items-end">
          {/* Left Hero Editorial Composition */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-3.5">
              <span className="h-[1px] w-7 bg-[#c99b66]" />
              <span className="font-hud text-[10px] md:text-[11px] tracking-[0.32em] text-[#c99b66]">
                {STORY_CHAPTERS[0].eyebrow}
              </span>
            </div>

            <h1 className="mt-6 font-editorial text-[3.5rem] sm:text-[4.8rem] md:text-[5.75rem] lg:text-[6.4rem] font-normal leading-[0.94] tracking-[0.02em] text-[#f2ece4]">
              <span className="block">FORGED</span>
              <span className="block">BEYOND</span>
              <span className="block italic text-[#e5be8d]">HUMAN.</span>
            </h1>

            <p className="mt-7 max-w-md text-[15px] md:text-base leading-relaxed text-[#a69c92]">
              {STORY_CHAPTERS[0].description}
            </p>

            {/* Dual Luxury Pill Buttons (Echoing Hero Reference Layout) */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  playMetallicClick(700);
                  scrollToStoryChapter(1);
                }}
                onMouseEnter={() => stageStore.setCursor("pointer")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className="group flex items-center gap-3 rounded-full bg-[#f2ece4] px-7 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#090706] transition-all duration-300 hover:bg-[#e5be8d] hover:shadow-[0_0_32px_rgba(229,190,141,0.3)]"
              >
                <span>ENTER THE STORY</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href="/arsenal"
                onClick={() => playMetallicClick(620)}
                onMouseEnter={() => stageStore.setCursor("pointer")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className="group flex items-center gap-3 rounded-full border border-[#e8dfd5]/25 bg-[#120e0c]/55 px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] text-[#f2ece4] backdrop-blur-md transition-all duration-300 hover:border-[#c99b66] hover:bg-[#c99b66]/10"
              >
                <span>INSPECT 3D ARSENAL</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#c99b66] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Subtle Gaming Quest Tag */}
            <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-[#e8dfd5]/10 bg-[#120e0c]/55 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff542b]" />
              <span className="font-hud text-[10px] tracking-[0.22em] text-[#a69c92]">
                {STORY_CHAPTERS[0].questObjective}
              </span>
            </div>
          </motion.div>

          {/* Right Floating Studio Caption (Mirroring reference bottom-right label) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-14 md:mt-0 text-left md:text-right"
          >
            <div className="font-hud text-[9px] tracking-[0.3em] text-[#a69c92]">
              {STORY_CHAPTERS[0].rightCaptionTitle}
            </div>
            <div className="mt-1 font-editorial text-lg italic tracking-wide text-[#e5be8d]">
              {STORY_CHAPTERS[0].rightCaptionSub}
            </div>
            <div className="mt-1.5 font-hud text-[10px] tracking-[0.2em] text-[#ff542b]">
              {STORY_CHAPTERS[0].telemetryBadge}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 2 // "RAW MECHANICS" (HEX TITANIUM DUMBBELL - LEFT STAGE / RIGHT COPY)
         ==================================================================== */}
      <section
        id={STORY_CHAPTERS[1].id}
        className="relative flex min-h-[125vh] items-center px-6 py-24 md:px-14"
      >
        <div className="mx-auto flex w-full max-w-[1440px] justify-end">
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl rounded-3xl border border-[#e8dfd5]/10 bg-[#0d0a08]/65 p-7 md:p-10 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#c99b66]" />
                <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                  {STORY_CHAPTERS[1].eyebrow}
                </span>
              </div>
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#ff542b]">
                +420 XP
              </span>
            </div>

            <h2 className="mt-5 font-editorial text-5xl md:text-6xl font-normal leading-[0.96] text-[#f2ece4]">
              <span className="block">PRECISION</span>
              <span className="block">UNDER</span>
              <span className="block italic text-[#e5be8d]">TENSION.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#a69c92]">
              {STORY_CHAPTERS[1].description}
            </p>

            {/* Artifact RPG Stat Bars */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[#e8dfd5]/10 py-4">
              {ARTIFACTS.dumbbell.stats.map((st) => (
                <div key={st.label}>
                  <div className="font-hud text-[9px] tracking-[0.18em] text-[#a69c92]">
                    {st.label}
                  </div>
                  <div className="mt-1 font-editorial text-2xl text-[#f2ece4]">
                    {st.value}
                    <span className="ml-1 font-hud text-[10px] text-[#c99b66]">
                      {st.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Mechanical Explode Trigger */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={toggleExplode}
                onMouseEnter={() => stageStore.setCursor("inspect", "BUILD")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className={`flex items-center gap-2.5 rounded-full px-6 py-3 text-[11px] font-medium tracking-[0.2em] transition-all ${
                  explodeManual
                    ? "bg-[#ff542b] text-[#090706]"
                    : "border border-[#c99b66]/45 bg-[#c99b66]/10 text-[#f2ece4] hover:bg-[#c99b66]/20"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>
                  {explodeManual ? "REASSEMBLE BILLET" : "LOCK EXPLODED VIEW"}
                </span>
              </button>
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#a69c92]">
                SCROLL AUTO-OPENS SPINDLE
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 3 // "OVERLOAD PROTOCOL" (CALIBRATED BARBELL - RIGHT STAGE / LEFT COPY)
         ==================================================================== */}
      <section
        id={STORY_CHAPTERS[2].id}
        className="relative flex min-h-[125vh] items-center px-6 py-24 md:px-14"
      >
        <div className="mx-auto flex w-full max-w-[1440px] justify-start">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl rounded-3xl border border-[#e8dfd5]/10 bg-[#0d0a08]/65 p-7 md:p-10 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#c99b66]" />
                <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                  {STORY_CHAPTERS[2].eyebrow}
                </span>
              </div>
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#ff542b]">
                +680 XP
              </span>
            </div>

            <h2 className="mt-5 font-editorial text-5xl md:text-6xl font-normal leading-[0.96] text-[#f2ece4]">
              <span className="block">COMMAND</span>
              <span className="block italic text-[#e5be8d]">THE HEAVY</span>
              <span className="block">IRON.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#a69c92]">
              {STORY_CHAPTERS[2].description}
            </p>

            {/* Interactive Calibrated Plate Stack Selector */}
            <div className="mt-7">
              <div className="font-hud text-[10px] tracking-[0.24em] text-[#a69c92] mb-3">
                EQUIP COMPETITION LOADOUT (LIVE 3D PLATES)
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { tier: 0 as const, label: "140 KG", sub: "2×25KG + BAR" },
                  { tier: 1 as const, label: "200 KG", sub: "+2×20KG STEEL" },
                  { tier: 2 as const, label: "260 KG", sub: "+BRONZE BOSS" },
                ].map((opt) => {
                  const active = barbellTier === opt.tier;
                  return (
                    <button
                      key={opt.tier}
                      type="button"
                      onClick={() => selectLoadTier(opt.tier)}
                      onMouseEnter={() => stageStore.setCursor("pointer")}
                      onMouseLeave={() => stageStore.setCursor("default")}
                      className={`rounded-2xl border px-3.5 py-3 text-left transition ${
                        active
                          ? "border-[#c99b66] bg-[#c99b66]/15 text-[#f2ece4]"
                          : "border-[#e8dfd5]/12 bg-[#14100d]/70 text-[#a69c92] hover:border-[#e8dfd5]/30"
                      }`}
                    >
                      <div className="font-editorial text-xl text-[#e5be8d]">
                        {opt.label}
                      </div>
                      <div className="font-hud text-[9px] tracking-[0.16em] opacity-80">
                        {opt.sub}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between font-hud text-[10px] tracking-[0.2em] text-[#a69c92]">
              <span>215K PSI SPRING STEEL</span>
              <span className="text-[#c99b66]">±5G TOLERANCE</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 4 // "KINETIC VELOCITY" (AERO TURBINE - LEFT STAGE / RIGHT COPY)
         ==================================================================== */}
      <section
        id={STORY_CHAPTERS[3].id}
        className="relative flex min-h-[125vh] items-center px-6 py-24 md:px-14"
      >
        <div className="mx-auto flex w-full max-w-[1440px] justify-end">
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl rounded-3xl border border-[#e8dfd5]/10 bg-[#0d0a08]/65 p-7 md:p-10 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#c99b66]" />
                <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                  {STORY_CHAPTERS[3].eyebrow}
                </span>
              </div>
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#ff542b]">
                +840 XP
              </span>
            </div>

            <h2 className="mt-5 font-editorial text-5xl md:text-6xl font-normal leading-[0.96] text-[#f2ece4]">
              <span className="block">UNLEASH</span>
              <span className="block">MAXIMUM</span>
              <span className="block italic text-[#e5be8d]">OUTPUT.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#a69c92]">
              {STORY_CHAPTERS[3].description}
            </p>

            {/* Live Scroll-Driven Telemetry Gauge */}
            <div className="mt-7 rounded-2xl border border-[#e8dfd5]/12 bg-[#140f0c]/80 p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-hud text-[10px] tracking-[0.22em] text-[#c99b66]">
                  <Zap className="h-3.5 w-3.5 text-[#ff542b]" />
                  <span>LIVE KINETIC DYNAMOMETER</span>
                </div>
                <span className="font-hud text-[10px] text-[#a69c92]">
                  SCROLL FASTER TO BOOST
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-editorial text-5xl text-[#f2ece4]">
                  {liveWatts}
                </span>
                <span className="font-hud text-xs tracking-[0.2em] text-[#ff542b]">
                  WATTS PEAK
                </span>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#f2ece4]/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#c99b66] via-[#ff7b3b] to-[#ff4820] transition-all duration-150"
                  style={{ width: `${Math.min(100, (liveWatts / 2400) * 100)}%` }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 5 // "NEURAL ASCENSION" (SYNAPSE CORE - RIGHT STAGE / LEFT COPY)
         ==================================================================== */}
      <section
        id={STORY_CHAPTERS[4].id}
        className="relative flex min-h-[120vh] items-center px-6 py-24 md:px-14"
      >
        <div className="mx-auto flex w-full max-w-[1440px] justify-start">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.35 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl rounded-3xl border border-[#e8dfd5]/10 bg-[#0d0a08]/65 p-7 md:p-10 backdrop-blur-md"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#c99b66]" />
                <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                  {STORY_CHAPTERS[4].eyebrow}
                </span>
              </div>
              <span className="font-hud text-[10px] tracking-[0.2em] text-[#ff542b]">
                +1,100 XP
              </span>
            </div>

            <h2 className="mt-5 font-editorial text-5xl md:text-6xl font-normal leading-[0.96] text-[#f2ece4]">
              <span className="block">RECOVER</span>
              <span className="block italic text-[#e5be8d]">AT CELLULAR</span>
              <span className="block">SPEED.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#a69c92]">
              {STORY_CHAPTERS[4].description}
            </p>

            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[#e8dfd5]/10 py-4">
              {ARTIFACTS.synapse.stats.map((st) => (
                <div key={st.label}>
                  <div className="font-hud text-[9px] tracking-[0.18em] text-[#a69c92]">
                    {st.label}
                  </div>
                  <div className="mt-1 font-editorial text-2xl text-[#f2ece4]">
                    {st.value}
                    <span className="ml-1 font-hud text-[10px] text-[#c99b66]">
                      {st.unit}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4">
              <Link
                href="/arena"
                onClick={() => playMetallicClick(660)}
                onMouseEnter={() => stageStore.setCursor("pointer")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#e8dfd5]/25 px-6 py-3 text-[11px] font-medium tracking-[0.2em] text-[#f2ece4] transition hover:border-[#c99b66]"
              >
                <Crosshair className="h-3.5 w-3.5 text-[#c99b66]" />
                <span>EXPLORE RECOVERY VAULTS</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          CHAPTER 6 // FINALE — "CROWN OF KRONOS" (UNITED ARTIFACTS + CLASS SELECTOR)
         ==================================================================== */}
      <section
        id={STORY_CHAPTERS[5].id}
        className="relative flex min-h-[125vh] items-center px-6 py-28 md:px-14"
      >
        <div className="mx-auto flex w-full max-w-[1440px] justify-start">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl rounded-3xl border border-[#e8dfd5]/14 bg-[#0d0a08]/75 p-7 md:p-11 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-6 bg-[#ff542b]" />
                <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                  {STORY_CHAPTERS[5].eyebrow}
                </span>
              </div>
              <span className="rounded-full bg-[#ff542b]/15 px-3 py-1 font-hud text-[10px] tracking-[0.2em] text-[#ff542b]">
                LVL 99 // ALL 6 ARTIFACTS UNITED
              </span>
            </div>

            <h2 className="mt-5 font-editorial text-5xl md:text-6xl font-normal leading-[0.96] text-[#f2ece4]">
              <span className="block">ASCEND TO</span>
              <span className="block italic text-[#e5be8d]">IMMORTAL</span>
              <span className="block">STATUS.</span>
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#a69c92]">
              {STORY_CHAPTERS[5].description}
            </p>

            {/* Interactive Gaming Discipline Selector */}
            <div className="mt-7">
              <div className="font-hud text-[10px] tracking-[0.24em] text-[#c99b66] mb-3">
                SELECT YOUR GUILD DISCIPLINE
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {GYM_CLASSES.map((cls) => {
                  const active = selectedClass === cls.id;
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => {
                        playMetallicClick(720);
                        stageStore.setSelectedClassId(cls.id);
                      }}
                      onMouseEnter={() => stageStore.setCursor("pointer")}
                      onMouseLeave={() => stageStore.setCursor("default")}
                      className={`rounded-2xl border p-3.5 text-left transition ${
                        active
                          ? "border-[#c99b66] bg-[#c99b66]/15"
                          : "border-[#e8dfd5]/12 bg-[#14100d]/70 hover:border-[#e8dfd5]/30"
                      }`}
                    >
                      <div className="font-hud text-[10px] tracking-[0.2em] text-[#e5be8d]">
                        {cls.name}
                      </div>
                      <div className="mt-1 text-xs text-[#a69c92]">
                        {cls.archetype}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Class Preview Box */}
              {(() => {
                const activeCls =
                  GYM_CLASSES.find((c) => c.id === selectedClass) ??
                  GYM_CLASSES[3];
                return (
                  <div className="mt-4 rounded-2xl border border-[#e8dfd5]/10 bg-[#15100d]/70 p-4">
                    <p className="text-xs leading-relaxed text-[#f2ece4]/90">
                      {activeCls.focus}
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-4">
                      {activeCls.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="flex justify-between font-hud text-[9px] text-[#a69c92]">
                            <span>{m.label}</span>
                            <span className="text-[#e5be8d]">{m.value}</span>
                          </div>
                          <div className="mt-1 h-1 w-full rounded-full bg-[#f2ece4]/10">
                            <div
                              className="h-full rounded-full bg-[#c99b66]"
                              style={{ width: `${m.value}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  playMetallicClick(820);
                  stageStore.setBookingModalOpen(true);
                }}
                onMouseEnter={() => stageStore.setCursor("pointer")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className="group flex items-center gap-3 rounded-full bg-[#f2ece4] px-8 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#090706] transition hover:bg-[#e5be8d]"
              >
                <Flame className="h-3.5 w-3.5 text-[#ff542b]" />
                <span>CLAIM FOUNDER PASS</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href="/initiate"
                onClick={() => playMetallicClick(640)}
                onMouseEnter={() => stageStore.setCursor("pointer")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className="flex items-center gap-2.5 rounded-full border border-[#e8dfd5]/25 px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#f2ece4] transition hover:border-[#c99b66]"
              >
                <Shield className="h-3.5 w-3.5 text-[#c99b66]" />
                <span>COMPARE TIERS</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
