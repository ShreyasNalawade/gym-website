"use client";

import { useEffect, useRef, useState } from "react";
import { stageStore } from "@/lib/stageStore";

export function CustomCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<"default" | "pointer" | "inspect">("default");
  const [label, setLabel] = useState("");

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    document.body.classList.add("custom-cursor-ready");
    if (containerRef.current) {
      containerRef.current.style.opacity = "1";
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currX = targetX;
    let currY = targetY;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      currX += (targetX - currX) * 0.18;
      currY += (targetY - currY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currX}px, ${currY}px, 0) translate(-50%, -50%)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const unsub = stageStore.subscribe(() => {
      setVariant(stageStore.state.cursorVariant);
      setLabel(stageStore.state.cursorLabel);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.body.classList.remove("custom-cursor-ready");
      unsub();
    };
  }, []);

  const sizeClass =
    variant === "inspect"
      ? "h-16 w-16 border-[#ff542b]/80 bg-[#ff542b]/10"
      : variant === "pointer"
        ? "h-10 w-10 border-[#e5be8d]/80 bg-[#c99b66]/10"
        : "h-7 w-7 border-[#f2ece4]/45";

  return (
    <div
      ref={containerRef}
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[100] transition-opacity duration-300"
    >
      <div
        ref={ringRef}
        className={`pointer-events-none fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-200 ${sizeClass}`}
      >
        {label && (
          <span className="font-hud text-[8px] tracking-[0.2em] text-[#f2ece4]">
            {label}
          </span>
        )}
      </div>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 h-1 w-1 rounded-full bg-[#f2ece4]"
      />
    </div>
  );
}
