"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Crown } from "lucide-react";
import { useEffect, useState } from "react";
import { playMetallicClick } from "@/lib/sound";
import { ARTIFACTS, GYM_CLASSES, type GymClassId } from "@/lib/story";
import { stageStore } from "@/lib/stageStore";

const TIERS = [
  {
    id: "initiate",
    name: "INITIATE",
    price: "$290",
    period: "/ MO",
    cap: "STANDARD ACCESS",
    features: [
      "Full Iron Vault & Wind Tunnel Access",
      "Biometric Keycard & App XP Profile",
      "Monthly Force-Plate Baseline Check",
    ],
  },
  {
    id: "sovereign",
    name: "SOVEREIGN APEX",
    price: "$540",
    period: "/ MO",
    cap: "MOST SELECTED",
    features: [
      "24/7 Sanctuary & Unlimited Cryo Suites",
      "Dedicated Performance Architect (2×/wk)",
      "Quarterly Blood Panel & VO2 Lab Audit",
      "Priority Boss Trial & Recovery Lounge",
    ],
  },
];

export default function InitiatePage() {
  const [selectedClass, setSelectedClass] = useState<GymClassId>(
    stageStore.state.selectedClassId
  );
  const [selectedTier, setSelectedTier] = useState("sovereign");

  useEffect(() => {
    return stageStore.subscribe(() => {
      setSelectedClass(stageStore.state.selectedClassId);
    });
  }, []);

  const cls = GYM_CLASSES.find((c) => c.id === selectedClass) ?? GYM_CLASSES[3];
  const pairedArtifact = ARTIFACTS[cls.artifactId];

  return (
    <main className="relative flex min-h-screen items-center px-6 pt-32 pb-20 md:px-14">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 space-y-6 rounded-3xl border border-[#e8dfd5]/12 bg-[#0d0a08]/78 p-7 md:p-10 backdrop-blur-xl"
        >
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#c99b66]" />
              <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                MEMBERSHIP INITIATION // CAPPED AT 250
              </span>
            </div>
            <h1 className="mt-4 font-editorial text-4xl md:text-5xl font-normal text-[#f2ece4]">
              Forge Your <span className="italic text-[#e5be8d]">Guild Profile.</span>
            </h1>
            <p className="mt-2 text-sm text-[#a69c92]">
              Select your discipline to pair your Founder Crown with its signature 3D artifact on the live stage.
            </p>
          </div>

          {/* Class Selector */}
          <div>
            <div className="font-hud text-[10px] tracking-[0.22em] text-[#a69c92] mb-2.5">
              1. CHOOSE YOUR ATHLETIC CLASS
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {GYM_CLASSES.map((c) => {
                const active = selectedClass === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      playMetallicClick(720);
                      stageStore.setSelectedClassId(c.id);
                    }}
                    onMouseEnter={() => stageStore.setCursor("pointer")}
                    onMouseLeave={() => stageStore.setCursor("default")}
                    className={`rounded-2xl border p-3 text-left transition ${
                      active
                        ? "border-[#c99b66] bg-[#c99b66]/15"
                        : "border-[#e8dfd5]/12 bg-[#14100d] hover:border-[#e8dfd5]/30"
                    }`}
                  >
                    <div className="font-hud text-[10px] tracking-[0.2em] text-[#e5be8d]">
                      {c.name}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#a69c92] truncate">
                      {c.archetype}
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl border border-[#e8dfd5]/10 bg-[#140f0c] px-4 py-2.5 font-hud text-[10px] tracking-[0.18em]">
              <span className="text-[#a69c92]">PAIRED 3D ARTIFACT</span>
              <span className="text-[#e5be8d]">
                {pairedArtifact.code} · {pairedArtifact.name}
              </span>
            </div>
          </div>

          {/* Tier Selection */}
          <div>
            <div className="font-hud text-[10px] tracking-[0.22em] text-[#a69c92] mb-2.5">
              2. SELECT SANCTUARY TIER
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TIERS.map((tier) => {
                const active = selectedTier === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      playMetallicClick(660);
                      setSelectedTier(tier.id);
                    }}
                    className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition ${
                      active
                        ? "border-[#c99b66] bg-[#c99b66]/12"
                        : "border-[#e8dfd5]/12 bg-[#14100d] hover:border-[#e8dfd5]/30"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between font-hud text-[9px] tracking-[0.2em]">
                        <span className="text-[#c99b66]">{tier.name}</span>
                        <span className="text-[#ff542b]">{tier.cap}</span>
                      </div>
                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="font-editorial text-3xl text-[#f2ece4]">
                          {tier.price}
                        </span>
                        <span className="font-hud text-[10px] text-[#a69c92]">
                          {tier.period}
                        </span>
                      </div>
                      <ul className="mt-4 space-y-2">
                        {tier.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 text-xs text-[#a69c92]"
                          >
                            <Check className="mt-0.5 h-3 w-3 shrink-0 text-[#c99b66]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              playMetallicClick(840);
              stageStore.setBookingModalOpen(true);
            }}
            onMouseEnter={() => stageStore.setCursor("pointer")}
            onMouseLeave={() => stageStore.setCursor("default")}
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#f2ece4] py-4 text-[11px] font-semibold tracking-[0.24em] text-[#090706] transition hover:bg-[#e5be8d]"
          >
            <Crown className="h-4 w-4 text-[#ff542b]" />
            <span>MINT FOUNDER TRIAL KEY</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </main>
  );
}
