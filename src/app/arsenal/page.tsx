"use client";

import { motion } from "framer-motion";
import { Layers, Move3d, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { playMetallicClick } from "@/lib/sound";
import { ARTIFACT_ORDER, ARTIFACTS, type ModelId } from "@/lib/story";
import { stageStore } from "@/lib/stageStore";

export default function ArsenalPage() {
  const [selectedId, setSelectedId] = useState<ModelId>(
    stageStore.state.inspectedModelId
  );
  const [exploded, setExploded] = useState(
    Boolean(stageStore.state.explodeOverride)
  );
  const [loadTier, setLoadTier] = useState<0 | 1 | 2>(
    stageStore.state.barbellLoadTier
  );

  useEffect(() => {
    return stageStore.subscribe(() => {
      setSelectedId(stageStore.state.inspectedModelId);
      setExploded(Boolean(stageStore.state.explodeOverride));
      setLoadTier(stageStore.state.barbellLoadTier);
    });
  }, []);

  const spec = ARTIFACTS[selectedId];

  const handleSelectModel = (id: ModelId) => {
    playMetallicClick(660);
    stageStore.setInspectedModelId(id);
  };

  const handleExplodeToggle = () => {
    const next = !exploded;
    playMetallicClick(next ? 800 : 520);
    stageStore.setExplodeOverride(next ? true : null);
  };

  return (
    <main className="relative flex min-h-screen flex-col justify-between px-6 pt-28 pb-8 md:px-14 pointer-events-none">
      {/* Top Split Inspector Panel (Left: Specs & Controls / Right: 360° Orbit Viewport) */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 lg:grid-cols-12 items-center gap-8">
        <motion.div
          key={selectedId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto lg:col-span-5 rounded-3xl border border-[#e8dfd5]/12 bg-[#0d0a08]/78 p-7 md:p-9 backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <span className="font-hud text-[10px] tracking-[0.28em] text-[#c99b66]">
              {`${spec.code} // ${spec.level}`}
            </span>
            <span className="rounded-full border border-[#ff542b]/35 bg-[#ff542b]/10 px-3 py-0.5 font-hud text-[10px] tracking-[0.18em] text-[#ff542b]">
              +{spec.xpReward} XP
            </span>
          </div>

          <h1 className="mt-4 font-editorial text-4xl md:text-5xl font-normal tracking-wide text-[#f2ece4]">
            {spec.name}
          </h1>
          <p className="mt-1 font-editorial text-lg italic text-[#e5be8d]">
            {spec.subtitle}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#a69c92]">
            {spec.lore}
          </p>

          {/* Engineering Metadata */}
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#e8dfd5]/10 bg-[#140f0d]/80 p-4">
            <div>
              <div className="font-hud text-[9px] tracking-[0.2em] text-[#a69c92]">
                CALIBRATED MASS
              </div>
              <div className="mt-1 font-hud text-xs text-[#f2ece4]">
                {spec.mass}
              </div>
            </div>
            <div>
              <div className="font-hud text-[9px] tracking-[0.2em] text-[#a69c92]">
                ORIGIN
              </div>
              <div className="mt-1 font-hud text-xs text-[#e5be8d]">
                {spec.origin}
              </div>
            </div>
            <div className="col-span-2 border-t border-[#e8dfd5]/10 pt-2.5">
              <div className="font-hud text-[9px] tracking-[0.2em] text-[#a69c92]">
                ALLOY SPECIFICATION
              </div>
              <div className="mt-1 text-xs text-[#f2ece4]/90">
                {spec.material}
              </div>
            </div>
          </div>

          {/* RPG Performance Stat Gauges */}
          <div className="mt-5 space-y-3">
            {spec.stats.map((st) => (
              <div key={st.label}>
                <div className="flex justify-between font-hud text-[10px] tracking-[0.18em]">
                  <span className="text-[#a69c92]">{st.label}</span>
                  <span className="text-[#e5be8d]">
                    {st.value} · {st.unit}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#f2ece4]/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#c99b66] to-[#ff542b]"
                    style={{ width: `${st.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Interactive 3D Manipulators */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleExplodeToggle}
              onMouseEnter={() => stageStore.setCursor("pointer")}
              onMouseLeave={() => stageStore.setCursor("default")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] transition ${
                exploded
                  ? "bg-[#ff542b] text-[#090706]"
                  : "bg-[#f2ece4] text-[#090706] hover:bg-[#e5be8d]"
              }`}
            >
              {exploded ? (
                <RotateCcw className="h-3.5 w-3.5" />
              ) : (
                <Layers className="h-3.5 w-3.5" />
              )}
              <span>{exploded ? "COLLAPSE MESH" : "EXPLODE ASSEMBLY"}</span>
            </button>

            {selectedId === "barbell" && (
              <div className="flex items-center gap-1.5 rounded-full border border-[#e8dfd5]/15 bg-[#16110e] p-1">
                {([0, 1, 2] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => {
                      playMetallicClick(600 + tier * 80);
                      stageStore.setBarbellLoadTier(tier);
                    }}
                    className={`rounded-full px-3 py-1 font-hud text-[10px] tracking-[0.14em] transition ${
                      loadTier === tier
                        ? "bg-[#c99b66] text-[#090706]"
                        : "text-[#a69c92] hover:text-[#f2ece4]"
                    }`}
                  >
                    {tier === 0 ? "140KG" : tier === 1 ? "200KG" : "260KG"}
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>

        {/* Right Hint Overlay for OrbitControls */}
        <div className="hidden lg:flex lg:col-span-7 flex-col items-end justify-end self-end pb-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e8dfd5]/15 bg-[#0d0a08]/65 px-4 py-2 backdrop-blur-md">
            <Move3d className="h-3.5 w-3.5 text-[#c99b66]" />
            <span className="font-hud text-[10px] tracking-[0.22em] text-[#a69c92]">
              DRAG TO ORBIT 360° · SCROLL TO ZOOM
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 6-Model Selector Dock */}
      <div className="pointer-events-auto mx-auto mt-6 w-full max-w-[1440px]">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {ARTIFACT_ORDER.map((id) => {
            const art = ARTIFACTS[id];
            const active = selectedId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelectModel(id)}
                onMouseEnter={() => stageStore.setCursor("inspect", "3D")}
                onMouseLeave={() => stageStore.setCursor("default")}
                className={`group rounded-2xl border px-4 py-3 text-left backdrop-blur-md transition-all ${
                  active
                    ? "border-[#c99b66] bg-[#1b1410]/90 shadow-[0_0_24px_rgba(201,155,102,0.18)]"
                    : "border-[#e8dfd5]/12 bg-[#0d0a08]/65 hover:border-[#e8dfd5]/30"
                }`}
              >
                <div className="flex items-center justify-between font-hud text-[9px] tracking-[0.2em]">
                  <span className={active ? "text-[#ff542b]" : "text-[#a69c92]"}>
                    {art.code}
                  </span>
                  {active && <Sparkles className="h-3 w-3 text-[#e5be8d]" />}
                </div>
                <div className="mt-1 font-editorial text-lg text-[#f2ece4] truncate">
                  {art.name}
                </div>
                <div className="font-hud text-[9px] tracking-[0.14em] text-[#a69c92] truncate">
                  {art.mass}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
