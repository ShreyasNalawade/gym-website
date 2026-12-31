"use client";

import { stageStore } from "./stageStore";

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!stageStore.state.audioEnabled) return null;
  if (!audioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playMetallicClick(pitch = 680) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(pitch, now);
  osc.frequency.exponentialRampToValueAtTime(pitch * 0.42, now + 0.065);

  gain.gain.setValueAtTime(0.065, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.08);
}

export function playChapterPulse(chapterIndex: number) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const baseFreq = 72 + chapterIndex * 14;
  const osc = ctx.createOscillator();
  const sub = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(baseFreq * 2, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq, now + 0.28);

  sub.type = "triangle";
  sub.frequency.setValueAtTime(baseFreq, now);
  sub.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, now + 0.35);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.08, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

  osc.connect(gain);
  sub.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  sub.start(now);
  osc.stop(now + 0.4);
  sub.stop(now + 0.4);
}
