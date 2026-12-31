"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { stageStore } from "@/lib/stageStore";
import { getStudioMaterials } from "../materials";

interface ParticleSeed {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
  scale: number;
  speed: number;
  kind: "shard" | "collar" | "ember";
}

/**
 * Floating 3D micro-artifacts (chamfered obsidian discs, bronze weight collars, ember motes)
 * orbiting through layered Z-depth—giving the scene $100K kinetic motion-graphics atmosphere
 * and responding smoothly to mouse parallax & scroll velocity.
 */
export function AmbientDebris() {
  const mats = useMemo(() => getStudioMaterials(), []);
  const groupRef = useRef<THREE.Group>(null);

  const particles = useMemo<ParticleSeed[]>(() => {
    const arr: ParticleSeed[] = [];
    // Deterministic golden-angle seeded distribution so SSR/CSR never mismatch
    for (let i = 0; i < 34; i++) {
      const a = i * 2.3999632;
      const radius = 1.65 + ((i * 7) % 10) * 0.44;
      const x = Math.cos(a) * radius * 1.4;
      const y = Math.sin(a * 1.3) * 3.1 + ((i % 5) - 2) * 0.45;
      const z = -4.2 + (i % 7) * 0.85;
      const kind: ParticleSeed["kind"] =
        i % 5 === 0 ? "ember" : i % 3 === 0 ? "collar" : "shard";
      arr.push({
        x,
        y,
        z,
        rx: (i * 0.7) % Math.PI,
        ry: (i * 1.1) % Math.PI,
        rz: (i * 0.4) % Math.PI,
        scale:
          kind === "ember"
            ? 0.032 + (i % 3) * 0.014
            : kind === "collar"
              ? 0.09 + (i % 4) * 0.025
              : 0.08 + (i % 5) * 0.028,
        speed: 0.35 + (i % 6) * 0.14,
        kind,
      });
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const { mouseX, mouseY, smoothProgress, velocity } = stageStore.state;

    // Gentle global parallax and scroll drift
    groupRef.current.position.x = THREE.MathUtils.lerp(
      groupRef.current.position.x,
      -mouseX * 0.35,
      0.06
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      -mouseY * 0.28 + Math.sin(smoothProgress * Math.PI * 3) * 0.25,
      0.06
    );

    const children = groupRef.current.children;
    for (let i = 0; i < children.length; i++) {
      const mesh = children[i];
      const seed = particles[i];
      if (!seed) continue;
      const velBoost = Math.min(Math.abs(velocity) * 0.08, 1.4);
      mesh.rotation.x += delta * seed.speed * (0.6 + velBoost);
      mesh.rotation.y += delta * seed.speed * 0.85;
      mesh.position.y =
        seed.y +
        Math.sin(t * seed.speed + i) * 0.24 -
        ((smoothProgress * 2.5 + i * 0.1) % 1.4) * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, idx) => {
        if (p.kind === "ember") {
          return (
            <mesh
              key={idx}
              position={[p.x, p.y, p.z]}
              scale={p.scale}
              material={mats.emberCore}
            >
              <octahedronGeometry args={[1, 0]} />
            </mesh>
          );
        }
        if (p.kind === "collar") {
          return (
            <mesh
              key={idx}
              position={[p.x, p.y, p.z]}
              rotation={[p.rx, p.ry, p.rz]}
              scale={p.scale}
              material={mats.bronze}
            >
              <torusGeometry args={[1, 0.28, 10, 24]} />
            </mesh>
          );
        }
        return (
          <mesh
            key={idx}
            position={[p.x, p.y, p.z]}
            rotation={[p.rx, p.ry, p.rz]}
            scale={[p.scale * 1.35, p.scale * 0.55, p.scale]}
            material={idx % 2 === 0 ? mats.obsidian : mats.titanium}
          >
            <dodecahedronGeometry args={[1, 0]} />
          </mesh>
        );
      })}
    </group>
  );
}
