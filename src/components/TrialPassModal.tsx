"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Shield, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { playMetallicClick } from "@/lib/sound";
import { GYM_CLASSES, type GymClassId } from "@/lib/story";
import { stageStore } from "@/lib/stageStore";

export function TrialPassModal() {
  const [open, setOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<GymClassId>(
    stageStore.state.selectedClassId
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [slot, setSlot] = useState("Dawn Protocol · 06:30");
  const [submittedKey, setSubmittedKey] = useState<string | null>(null);

  useEffect(() => {
    return stageStore.subscribe(() => {
      setOpen(stageStore.state.bookingModalOpen);
      setSelectedClass(stageStore.state.selectedClassId);
    });
  }, []);

  const handleClose = () => {
    playMetallicClick(480);
    stageStore.setBookingModalOpen(false);
    setTimeout(() => setSubmittedKey(null), 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playMetallicClick(880);
    const suffix = Math.floor(1000 + Math.random() * 8999);
    setSubmittedKey(`KRN-2026-${suffix}`);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#060504]/85 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#e8dfd5]/15 bg-[#110d0b] p-7 md:p-9 shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-[#e8dfd5]/15 text-[#a69c92] transition hover:border-[#c99b66] hover:text-[#f2ece4]"
            >
              <X className="h-4 w-4" />
            </button>

            {!submittedKey ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                    <Sparkles className="h-3.5 w-3.5 text-[#ff542b]" />
                    <span>FOUNDER SANCTUARY TRIAL</span>
                  </div>
                  <h3 className="mt-2 font-editorial text-3xl md:text-4xl font-light text-[#f2ece4]">
                    Claim Your Biometric Pass
                  </h3>
                  <p className="mt-1.5 text-sm text-[#a69c92]">
                    Includes 3D force-plate baseline scan, private coach briefing, and cryo vault session.
                  </p>
                </div>

                {/* Class Choice */}
                <div>
                  <label className="block font-hud text-[10px] tracking-[0.24em] text-[#a69c92] mb-2.5">
                    SELECT DISCIPLINE CLASS
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {GYM_CLASSES.map((cls) => {
                      const active = selectedClass === cls.id;
                      return (
                        <button
                          key={cls.id}
                          type="button"
                          onClick={() => {
                            playMetallicClick(620);
                            setSelectedClass(cls.id);
                            stageStore.setSelectedClassId(cls.id);
                          }}
                          className={`rounded-xl border px-3 py-2.5 text-left transition ${
                            active
                              ? "border-[#c99b66] bg-[#c99b66]/15 text-[#f2ece4]"
                              : "border-[#e8dfd5]/12 bg-[#1a1411] text-[#a69c92] hover:border-[#e8dfd5]/30"
                          }`}
                        >
                          <div className="font-hud text-[10px] tracking-[0.18em] text-[#e5be8d]">
                            {cls.name}
                          </div>
                          <div className="mt-0.5 text-[11px] opacity-80 truncate">
                            {cls.archetype}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-hud text-[10px] tracking-[0.22em] text-[#a69c92] mb-1.5">
                      INITIATE NAME
                    </label>
                    <input
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Mercer"
                      className="w-full rounded-xl border border-[#e8dfd5]/15 bg-[#171210] px-4 py-2.5 text-sm text-[#f2ece4] placeholder:text-[#a69c92]/40 focus:border-[#c99b66] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-hud text-[10px] tracking-[0.22em] text-[#a69c92] mb-1.5">
                      CONTACT EMAIL
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@domain.com"
                      className="w-full rounded-xl border border-[#e8dfd5]/15 bg-[#171210] px-4 py-2.5 text-sm text-[#f2ece4] placeholder:text-[#a69c92]/40 focus:border-[#c99b66] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-hud text-[10px] tracking-[0.22em] text-[#a69c92] mb-1.5">
                    SESSION WINDOW
                  </label>
                  <select
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full rounded-xl border border-[#e8dfd5]/15 bg-[#171210] px-4 py-2.5 text-sm text-[#f2ece4] focus:border-[#c99b66] focus:outline-none"
                  >
                    <option>Dawn Protocol · 06:30</option>
                    <option>Solar Peak · 12:30</option>
                    <option>Obsidian Twilight · 18:30</option>
                    <option>Midnight Sanctuary · 21:30</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#f2ece4] py-3.5 text-xs font-semibold tracking-[0.24em] text-[#090706] transition hover:bg-[#e5be8d]"
                >
                  <span>ACTIVATE TRIAL KEY</span>
                </button>
              </form>
            ) : (
              <div className="py-4 text-center space-y-5">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c99b66]/40 bg-[#c99b66]/10 text-[#e5be8d]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <div>
                  <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
                    ACCESS KEY MINTED
                  </span>
                  <h3 className="mt-2 font-editorial text-3xl text-[#f2ece4]">
                    Welcome to the Sanctuary, {name || "Initiate"}.
                  </h3>
                </div>
                <div className="mx-auto max-w-sm rounded-2xl border border-[#e8dfd5]/15 bg-[#181310] p-5 text-left">
                  <div className="flex items-center justify-between font-hud text-[10px] tracking-[0.2em] text-[#a69c92]">
                    <span>PASS ID</span>
                    <span className="text-[#ff542b]">{submittedKey}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-hud text-[10px] tracking-[0.2em] text-[#a69c92]">
                    <span>DISCIPLINE</span>
                    <span className="text-[#e5be8d] uppercase">{selectedClass}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between font-hud text-[10px] tracking-[0.2em] text-[#a69c92]">
                    <span>WINDOW</span>
                    <span className="text-[#f2ece4]">{slot}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e8dfd5]/25 px-7 py-2.5 text-[11px] tracking-[0.22em] text-[#f2ece4] hover:border-[#c99b66]"
                >
                  <Shield className="h-3.5 w-3.5 text-[#c99b66]" />
                  <span>RETURN TO STAGE</span>
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
