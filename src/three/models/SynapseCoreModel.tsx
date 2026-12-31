"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { stageStore } from "@/lib/stageStore";
import { getStudioMaterials } from "../materials";

interface ModelProps {
  explode?: number;
  hoverIntensity?: number;
}

/**
 * ART-05 // SYNAPSE CORE — Gyroscopic Cryo & Neural Recovery Reactor
 * Tri-axis machined titanium & bronze gimbal rings enclosing a smoked sapphire chamber,
 * twin glowing helix filaments, and a levitating faceted titanium heart.
 */
export function SynapseCoreModel({ explode = 0, hoverIntensity = 0 }: ModelProps) {
  const mats = useMemo(() => getStudioMaterials(), []);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const helixRef = useRef<THREE.Group>(null);
  const topCapRef = useRef<THREE.Group>(null);
  const botCapRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const makeHelix = (phaseOffset: number) => {
      const pts: THREE.Vector3[] = [];
      const turns = 2.5;
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const angle = u * Math.PI * 2 * turns + phaseOffset;
        const r = 0.2 * Math.sin(u * Math.PI) + 0.05;
        const y = (u - 0.5) * 0.82;
        pts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
      }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.022, 12, false);
    };

    return {
      helixA: makeHelix(0),
      helixB: makeHelix(Math.PI),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const exp = stageStore.state.modelExplode.synapse || explode;
    const speedBoost = 1 + hoverIntensity * 1.6;

    if (outerRingRef.current) {
      outerRingRef.current.rotation.y += delta * 0.35 * speedBoost;
      outerRingRef.current.rotation.x = Math.sin(t * 0.6) * 0.22;
      const targetScale = 1 + exp * 0.32;
      outerRingRef.current.scale.setScalar(
        THREE.MathUtils.lerp(outerRingRef.current.scale.x, targetScale, 0.12)
      );
    }
    if (midRingRef.current) {
      midRingRef.current.rotation.x += delta * 0.52 * speedBoost;
      midRingRef.current.rotation.z += delta * 0.24 * speedBoost;
      const targetScale = 1 + exp * 0.18;
      midRingRef.current.scale.setScalar(
        THREE.MathUtils.lerp(midRingRef.current.scale.x, targetScale, 0.12)
      );
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z -= delta * 0.68 * speedBoost;
      innerRingRef.current.rotation.y -= delta * 0.35 * speedBoost;
    }
    if (helixRef.current) {
      helixRef.current.rotation.y += delta * 1.2 * speedBoost;
      helixRef.current.position.y = Math.sin(t * 2.2) * 0.035;
    }
    if (topCapRef.current) {
      topCapRef.current.position.y = THREE.MathUtils.lerp(
        topCapRef.current.position.y,
        0.54 + exp * 0.45,
        0.12
      );
    }
    if (botCapRef.current) {
      botCapRef.current.position.y = THREE.MathUtils.lerp(
        botCapRef.current.position.y,
        -0.54 - exp * 0.45,
        0.12
      );
    }
  });

  const renderRingNodes = (radius: number) =>
    [0, 1, 2, 3].map((i) => {
      const a = (i * Math.PI) / 2;
      return (
        <mesh
          key={i}
          position={[Math.cos(a) * radius, Math.sin(a) * radius, 0]}
          material={mats.emberCore}
        >
          <sphereGeometry args={[0.028, 12, 12]} />
        </mesh>
      );
    });

  return (
    <group>
      {/* Outer Titanium Gimbal Ring */}
      <group ref={outerRingRef}>
        <mesh material={mats.obsidian}>
          <torusGeometry args={[1.18, 0.042, 20, 72]} />
        </mesh>
        <mesh material={mats.bronze}>
          <torusGeometry args={[1.12, 0.015, 12, 72]} />
        </mesh>
        {renderRingNodes(1.18)}
      </group>

      {/* Middle Precision Bronze Gimbal Ring */}
      <group ref={midRingRef} rotation={[Math.PI / 3, 0.4, 0]}>
        <mesh material={mats.titanium}>
          <torusGeometry args={[0.94, 0.036, 18, 64]} />
        </mesh>
        {renderRingNodes(0.94)}
      </group>

      {/* Inner High-Speed Stabilizer Ring */}
      <group ref={innerRingRef} rotation={[-Math.PI / 4, 0.8, 0.3]}>
        <mesh material={mats.bronze}>
          <torusGeometry args={[0.74, 0.024, 16, 56]} />
        </mesh>
      </group>

      {/* Central Smoked Sapphire Glass Containment Pod */}
      <mesh material={mats.sapphireGlass}>
        <capsuleGeometry args={[0.42, 0.56, 16, 36]} />
      </mesh>

      {/* Top & Bottom Machined Containment Caps */}
      <group ref={topCapRef} position={[0, 0.54, 0]}>
        <mesh material={mats.obsidian}>
          <cylinderGeometry args={[0.31, 0.43, 0.16, 32]} />
        </mesh>
        <mesh position={[0, 0.09, 0]} material={mats.bronze}>
          <cylinderGeometry args={[0.18, 0.28, 0.08, 32]} />
        </mesh>
      </group>
      <group ref={botCapRef} position={[0, -0.54, 0]}>
        <mesh material={mats.obsidian}>
          <cylinderGeometry args={[0.43, 0.31, 0.16, 32]} />
        </mesh>
        <mesh position={[0, -0.09, 0]} material={mats.bronze}>
          <cylinderGeometry args={[0.28, 0.18, 0.08, 32]} />
        </mesh>
      </group>

      {/* Double-Helix Neural Energy Filament + Crystal Core */}
      <group ref={helixRef}>
        <mesh geometry={geometries.helixA} material={mats.emberCore} />
        <mesh geometry={geometries.helixB} material={mats.goldEmissive} />
        <mesh material={mats.chrome}>
          <icosahedronGeometry args={[0.14, 0]} />
        </mesh>
      </group>
    </group>
  );
}
