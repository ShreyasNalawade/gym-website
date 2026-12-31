"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { stageStore } from "@/lib/stageStore";
import { getStudioMaterials } from "../materials";

interface ModelProps {
  explode?: number;
  hoverIntensity?: number;
  accentHex?: string;
}

function createOctagonPlinth(radius: number, depth: number) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(a) * radius;
    const y = Math.sin(a) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.035,
    bevelSegments: 3,
  });
  geo.rotateX(Math.PI / 2);
  geo.center();
  return geo;
}

/**
 * ART-06 // CROWN OF KRONOS — Founder's Obsidian Championship Crest
 * Stepped architectural obsidian/bronze plinth, 8 vertical milled titanium monolith pillars,
 * levitating diamond-cut obsidian crystal core, and floating sovereign halo ring.
 */
export function CrownMonolithModel({
  explode = 0,
  hoverIntensity = 0,
}: ModelProps) {
  const mats = useMemo(() => getStudioMaterials(), []);
  const crystalRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Group>(null);
  const pillarsRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const baseLower = createOctagonPlinth(0.95, 0.16);
    const baseUpper = createOctagonPlinth(0.72, 0.12);

    // Faceted architectural diamond crystal
    const crystalPts = [
      new THREE.Vector2(0.001, -0.78),
      new THREE.Vector2(0.38, -0.22),
      new THREE.Vector2(0.45, 0.14),
      new THREE.Vector2(0.24, 0.56),
      new THREE.Vector2(0.001, 0.82),
    ];
    const crystalGeo = new THREE.LatheGeometry(crystalPts, 8);

    return { baseLower, baseUpper, crystalGeo };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const exp = stageStore.state.modelExplode.crown || explode;
    if (crystalRef.current) {
      crystalRef.current.rotation.y += delta * (0.42 + hoverIntensity * 1.1);
      crystalRef.current.position.y =
        THREE.MathUtils.lerp(crystalRef.current.position.y, 0.25 + exp * 0.55, 0.12) +
        Math.sin(t * 2) * 0.002;
    }
    if (haloRef.current) {
      haloRef.current.rotation.z -= delta * 0.32;
      haloRef.current.rotation.x = Math.PI / 2.25 + Math.sin(t * 1.2) * 0.08;
      haloRef.current.position.y = THREE.MathUtils.lerp(
        haloRef.current.position.y,
        0.52 + exp * 0.42,
        0.12
      );
    }
    if (pillarsRef.current) {
      const s = 1 + exp * 0.28;
      pillarsRef.current.scale.set(
        THREE.MathUtils.lerp(pillarsRef.current.scale.x, s, 0.12),
        1,
        THREE.MathUtils.lerp(pillarsRef.current.scale.z, s, 0.12)
      );
      pillarsRef.current.rotation.y -= delta * 0.14;
    }
  });

  const pillars = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);

  return (
    <group>
      {/* Architectural Stepped Plinth */}
      <mesh position={[0, -0.82, 0]} geometry={geometries.baseLower} material={mats.obsidian} />
      <mesh position={[0, -0.66, 0]} geometry={geometries.baseUpper} material={mats.titanium} />

      {/* Magnetic Levitation Ember Inlay */}
      <mesh position={[0, -0.58, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.emberCore}>
        <torusGeometry args={[0.56, 0.018, 12, 48]} />
      </mesh>
      <mesh position={[0, -0.73, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.bronze}>
        <torusGeometry args={[0.79, 0.016, 12, 48]} />
      </mesh>

      {/* 8 Vertical Crown Blades */}
      <group ref={pillarsRef}>
        {pillars.map((i) => {
          const angle = (i / 8) * Math.PI * 2;
          const r = 0.66;
          return (
            <group
              key={i}
              position={[Math.cos(angle) * r, -0.02, Math.sin(angle) * r]}
              rotation={[0, -angle, 0]}
            >
              <mesh material={i % 2 === 0 ? mats.bronze : mats.titanium}>
                <boxGeometry args={[0.085, 1.05, 0.14]} />
              </mesh>
              <mesh position={[0, 0.56, 0]} material={mats.emberCore}>
                <boxGeometry args={[0.055, 0.04, 0.09]} />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Levitating Faceted Obsidian Monolith Crystal */}
      <group ref={crystalRef} position={[0, 0.25, 0]}>
        <mesh geometry={geometries.crystalGeo} material={mats.obsidian} />
        <mesh geometry={geometries.crystalGeo} scale={1.015}>
          <meshStandardMaterial
            color="#e5a366"
            emissive="#ff542b"
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.35}
          />
        </mesh>
      </group>

      {/* Sovereign Bronze Halo Crest */}
      <group ref={haloRef} position={[0, 0.52, 0]} rotation={[Math.PI / 2.25, 0, 0]}>
        <mesh material={mats.bronze}>
          <torusGeometry args={[0.88, 0.026, 16, 64]} />
        </mesh>
        <mesh material={mats.emberCore}>
          <torusGeometry args={[0.93, 0.01, 12, 64]} />
        </mesh>
      </group>
    </group>
  );
}
