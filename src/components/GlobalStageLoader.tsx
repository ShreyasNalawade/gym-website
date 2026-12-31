"use client";

import dynamic from "next/dynamic";

const StageCanvas = dynamic(() => import("@/three/StageCanvas"), {
  ssr: false,
});

export function GlobalStageLoader() {
  return <StageCanvas />;
}
