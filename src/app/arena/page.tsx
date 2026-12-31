"use client";

import { motion } from "framer-motion";
import { Activity, ArrowUpRight, Flame, ShieldCheck, Trophy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { playMetallicClick } from "@/lib/sound";
import { stageStore } from "@/lib/stageStore";

const ZONES = [
  {
    code: "BAY 01",
    name: "The Obsidian Iron Vault",
    discipline: "Calibrated Power & Velocity Lifting",
    specs: "14 Eleiko/Kronos Competition Platforms · Optical Bar-Speed Trackers",
    load: "64% OCCUPANCY",
  },
  {
    code: "WING 02",
    name: "Metabolic Wind Tunnel",
    discipline: "VO2 Max & Aero-Turbine Sprints",
    specs: "Simulated 2,500m Altitude Chamber · 2,400W Aero Flywheels",
    load: "42% OCCUPANCY",
  },
  {
    code: "VAULT 03",
    name: "Synapse Cryo & Photonic Lab",
    discipline: "Parasympathetic Neural Reset",
    specs: "-110°C Whole-Body Cryo · 660nm Infrared Cellular Beds",
    load: "OPEN ACCESS",
  },
  {
    code: "FLOOR 04",
    name: "Kinetic Combat & Ballistics",
    discipline: "Rotational Torque & Kettlebell Mastery",
    specs: "Shock-Tuned Turf · Force-Plate Jump Telemetry",
    load: "38% OCCUPANCY",
  },
];

const BOSS_TRIALS = [
  {
    rank: "S-RANK",
    title: "CHRONO SPRINT PROTOCOL",
    requirement: "1,400W Sustained · 30 Seconds",
    reward: "+1,200 XP · VANGUARD BADGE",
    challengers: "19 Initiates Cleared",
  },
  {
    rank: "S-RANK",
    title: "MONOLITH DEADLIFT TRIAL",
    requirement: "2.5× Bodyweight · Verified Bar Speed",
    reward: "+1,500 XP · TITAN CREST",
    challengers: "11 Initiates Cleared",
  },
  {
    rank: "A-RANK",
    title: "SUB-ZERO PARASYMPATHETIC HOLD",
    requirement: "4 Min @ -110°C · Stable HRV > 85ms",
    reward: "+950 XP · PHANTOM SEAL",
    challengers: "34 Initiates Cleared",
  },
];

export default function ArenaPage() {
  const [activeZone, setActiveZone] = useState(0);

  return (
    <main className="relative min-h-screen px-6 pt-32 pb-20 md:px-14">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#c99b66]" />
            <span className="font-hud text-[10px] tracking-[0.3em] text-[#c99b66]">
              SANCTUARY ARCHITECTURE // LIVE TELEMETRY
            </span>
          </div>
          <h1 className="mt-4 font-editorial text-5xl md:text-6xl font-normal text-[#f2ece4]">
            The Performance <span className="italic text-[#e5be8d]">Arena.</span>
          </h1>
          <p className="mt-4 text-sm md:text-base leading-relaxed text-[#a69c92]">
            Four specialized training ecosystems linked through live biometric telemetry and weekly Guild Boss Trials.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7">
          {/* Left 7 Cols: Training Bays */}
          <div className="lg:col-span-7 space-y-4">
            {ZONES.map((z, idx) => {
              const active = activeZone === idx;
              return (
                <button
                  key={z.code}
                  type="button"
                  onClick={() => {
                    playMetallicClick(620 + idx * 40);
                    setActiveZone(idx);
                  }}
                  onMouseEnter={() => stageStore.setCursor("pointer")}
                  onMouseLeave={() => stageStore.setCursor("default")}
                  className={`w-full rounded-3xl border p-6 text-left backdrop-blur-xl transition-all ${
                    active
                      ? "border-[#c99b66] bg-[#16100d]/85"
                      : "border-[#e8dfd5]/12 bg-[#0d0a08]/68 hover:border-[#e8dfd5]/28"
                  }`}
                >
                  <div className="flex items-center justify-between font-hud text-[10px] tracking-[0.22em]">
                    <span className="text-[#c99b66]">{z.code}</span>
                    <span className="flex items-center gap-1.5 text-[#e5be8d]">
                      <Activity className="h-3 w-3 text-[#ff542b]" />
                      {z.load}
                    </span>
                  </div>
                  <h2 className="mt-2 font-editorial text-2xl md:text-3xl text-[#f2ece4]">
                    {z.name}
                  </h2>
                  <div className="mt-1 text-xs font-medium text-[#e5be8d]">
                    {z.discipline}
                  </div>
                  <p className="mt-2 text-xs text-[#a69c92]">{z.specs}</p>
                </button>
              );
            })}
          </div>

          {/* Right 5 Cols: Seasonal Boss Trials & Leaderboard */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-3xl border border-[#e8dfd5]/14 bg-[#0e0b09]/82 p-7 backdrop-blur-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-hud text-[10px] tracking-[0.24em] text-[#ff542b]">
                  <Trophy className="h-3.5 w-3.5" />
                  <span>SEASON 04 // BOSS TRIALS</span>
                </div>
                <span className="font-hud text-[10px] text-[#a69c92]">
                  14 DAYS LEFT
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                {BOSS_TRIALS.map((b) => (
                  <div
                    key={b.title}
                    className="rounded-2xl border border-[#e8dfd5]/10 bg-[#17120f]/80 p-4"
                  >
                    <div className="flex items-center justify-between font-hud text-[9px] tracking-[0.2em]">
                      <span className="rounded bg-[#ff542b]/15 px-2 py-0.5 text-[#ff542b]">
                        {b.rank}
                      </span>
                      <span className="text-[#a69c92]">{b.challengers}</span>
                    </div>
                    <div className="mt-2 font-editorial text-xl text-[#f2ece4]">
                      {b.title}
                    </div>
                    <div className="mt-1 text-xs text-[#a69c92]">
                      {b.requirement}
                    </div>
                    <div className="mt-2.5 flex items-center gap-1.5 font-hud text-[10px] tracking-[0.16em] text-[#e5be8d]">
                      <Flame className="h-3 w-3 text-[#ff542b]" />
                      <span>{b.reward}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    playMetallicClick(760);
                    stageStore.setBookingModalOpen(true);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#f2ece4] py-3 text-[11px] font-semibold tracking-[0.2em] text-[#090706] transition hover:bg-[#e5be8d]"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>ENTER TRIAL</span>
                </button>
                <Link
                  href="/arsenal"
                  onClick={() => playMetallicClick(620)}
                  className="flex items-center gap-1.5 rounded-full border border-[#e8dfd5]/25 px-5 py-3 text-[11px] tracking-[0.18em] text-[#f2ece4] hover:border-[#c99b66]"
                >
                  <span>3D GEAR</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
