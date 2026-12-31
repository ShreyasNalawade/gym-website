"use client";

import { Canvas } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import React, { Component, Suspense, useEffect, useState } from "react";
import * as THREE from "three";
import { stageStore } from "@/lib/stageStore";
import { SceneChoreography } from "./SceneChoreography";
import { StudioLighting } from "./StudioLighting";

class PostFXBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function StageCanvas() {
  const [route, setRoute] = useState(stageStore.state.route);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      stageStore.setMouse(nx, ny);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    const unsub = stageStore.subscribe(() => setRoute(stageStore.state.route));
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      unsub();
    };
  }, []);

  const interactive = route === "/arsenal";

  return (
    <div
      className={`fixed inset-0 z-0 transition-opacity duration-700 ${
        interactive ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* Subtle studio radial ambient glow matching high-craft product photography */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 68% 46%, rgba(201,132,74,0.12) 0%, rgba(44,24,14,0.22) 32%, rgba(9,7,6,0.92) 76%)",
        }}
      />

      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.4], fov: 38, near: 0.1, far: 60 }}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
        onCreated={() => {
          stageStore.setBooted(true);
        }}
      >
        <Suspense fallback={null}>
          <StudioLighting />
          <SceneChoreography />
          <PostFXBoundary>
            <EffectComposer multisampling={0}>
              <Bloom
                mipmapBlur
                luminanceThreshold={1.08}
                luminanceSmoothing={0.25}
                intensity={0.44}
              />
              <Vignette eskil={false} offset={0.24} darkness={0.46} />
            </EffectComposer>
          </PostFXBoundary>
        </Suspense>
      </Canvas>
    </div>
  );
}
