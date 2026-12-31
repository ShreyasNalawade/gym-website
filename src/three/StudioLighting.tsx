"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { stageStore } from "@/lib/stageStore";

export function StudioLighting() {
  const accentLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.SpotLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const { smoothProgress, mouseX, mouseY } = stageStore.state;

    if (accentLightRef.current) {
      accentLightRef.current.intensity = 2.6 + Math.sin(t * 2.1) * 0.45;
      accentLightRef.current.position.x = 2.8 + mouseX * 1.4;
      accentLightRef.current.position.y = 1.6 + mouseY * 1.1;
    }

    if (rimLightRef.current) {
      // Shift subtle warm rim hue along the 6-chapter progression
      const hue = 0.06 + smoothProgress * 0.03;
      rimLightRef.current.color.setHSL(hue, 0.75, 0.62);
    }
  });

  return (
    <>
      <color attach="background" args={["#090706"]} />
      <fog attach="fog" args={["#090706", 11, 26]} />

      <ambientLight intensity={0.22} color="#e8dcd0" />

      {/* Warm luxury overhead studio key */}
      <directionalLight
        position={[4.5, 6.5, 5]}
        intensity={2.4}
        color="#fff2e4"
      />

      {/* Cool gunmetal counter fill for metallic edge definition */}
      <directionalLight
        position={[-6, -2.5, 3.5]}
        intensity={0.85}
        color="#8aa2c8"
      />

      {/* Warm bronze back-rim light separating silhouettes from obsidian bg */}
      <spotLight
        ref={rimLightRef}
        position={[-2.5, 5.2, -5.5]}
        intensity={18}
        distance={18}
        angle={0.75}
        penumbra={0.9}
        color="#df9a5b"
      />

      {/* Dynamic interactive studio accent */}
      <pointLight
        ref={accentLightRef}
        position={[2.8, 1.6, 2.6]}
        intensity={2.6}
        distance={12}
        color="#ff7847"
      />

      {/* Procedural studio HDR softbox environment */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 4, 0.25, 0]}>
          {/* Main overhead softbox */}
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#fff6eb"
            scale={[11, 3.2, 1]}
            position={[0, 5.5, -1.5]}
            rotation={[Math.PI / 2.2, 0, 0]}
          />
          {/* Right sharp specular strip */}
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#f5e3cf"
            scale={[1.8, 8, 1]}
            position={[6.2, 1.2, 2.2]}
            rotation={[0, -Math.PI / 2.4, 0]}
          />
          {/* Left warm bronze edge rim strip */}
          <Lightformer
            form="rect"
            intensity={2.9}
            color="#d89254"
            scale={[2.2, 7.5, 1]}
            position={[-6.5, 0.5, -2]}
            rotation={[0, Math.PI / 2.2, 0]}
          />
          {/* Subtle cool slate bounce */}
          <Lightformer
            form="ring"
            intensity={1.1}
            color="#7389ab"
            scale={5}
            position={[-3, -5, 2]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
          {/* Studio front highlight */}
          <Lightformer
            form="circle"
            intensity={1.4}
            color="#ffead6"
            scale={2.6}
            position={[2.2, 2.5, 6]}
          />
        </group>
      </Environment>
    </>
  );
}
