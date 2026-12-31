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
 * ART-04 // CHRONO VORTEX — Aero-Magnetic Sprint Flywheel
 * Carbon-fiber venturi shroud, 14 pitched titanium aero blades driven by live scroll velocity,
 * bronze planetary nose cone, and optical tachometer telemetry ring.
 */
export function TurbineModel({ explode = 0, hoverIntensity = 0 }: ModelProps) {
  const mats = useMemo(() => getStudioMaterials(), []);
  const rotorRef = useRef<THREE.Group>(null);
  const statorRingRef = useRef<THREE.Group>(null);
  const noseConeRef = useRef<THREE.Group>(null);
  const tachRingRef = useRef<THREE.Mesh>(null);

  const geometries = useMemo(() => {
    // Sculpted aerodynamic venturi shroud profile
    const shroudPts = [
      new THREE.Vector2(1.02, -0.26),
      new THREE.Vector2(1.24, -0.24),
      new THREE.Vector2(1.3, -0.14),
      new THREE.Vector2(1.28, 0.14),
      new THREE.Vector2(1.18, 0.25),
      new THREE.Vector2(1.04, 0.26),
      new THREE.Vector2(0.98, 0.16),
      new THREE.Vector2(0.98, -0.16),
      new THREE.Vector2(1.02, -0.26),
    ];
    const shroudGeo = new THREE.LatheGeometry(shroudPts, 64);
    shroudGeo.rotateX(Math.PI / 2);

    // Pitched aero turbine blade shape
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0.24, -0.05);
    bladeShape.quadraticCurveTo(0.58, -0.09, 0.94, -0.035);
    bladeShape.lineTo(0.96, 0.045);
    bladeShape.quadraticCurveTo(0.56, 0.095, 0.24, 0.045);
    bladeShape.closePath();

    const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 2,
    });
    bladeGeo.center();

    // Nose cone lathe profile
    const conePts = [
      new THREE.Vector2(0.001, 0.28),
      new THREE.Vector2(0.09, 0.24),
      new THREE.Vector2(0.24, 0.08),
      new THREE.Vector2(0.28, -0.08),
      new THREE.Vector2(0.001, -0.08),
    ];
    const coneGeo = new THREE.LatheGeometry(conePts, 40);
    coneGeo.rotateX(Math.PI / 2);

    return { shroudGeo, bladeGeo, coneGeo };
  }, []);

  useFrame((state, delta) => {
    const vel = Math.abs(stageStore.state.velocity);
    const exp = stageStore.state.modelExplode.turbine || explode;
    const speed = 1.65 + Math.min(vel * 0.48, 16) + hoverIntensity * 3.5;

    if (rotorRef.current) {
      rotorRef.current.rotation.z -= delta * speed;
    }
    if (statorRingRef.current) {
      statorRingRef.current.position.z = THREE.MathUtils.lerp(
        statorRingRef.current.position.z,
        exp * 0.65,
        0.12
      );
    }
    if (noseConeRef.current) {
      noseConeRef.current.position.z = THREE.MathUtils.lerp(
        noseConeRef.current.position.z,
        0.1 + exp * 1.1,
        0.12
      );
      noseConeRef.current.rotation.z -= delta * speed * 0.6;
    }
    if (tachRingRef.current) {
      const mat = tachRingRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity =
        1.75 + Math.min(vel * 0.14, 1.8) + Math.sin(state.clock.elapsedTime * 4) * 0.25;
    }
  });

  const bladeIndices = useMemo(() => Array.from({ length: 14 }, (_, i) => i), []);
  const ribIndices = useMemo(() => Array.from({ length: 8 }, (_, i) => i), []);

  return (
    <group scale={0.94}>
      {/* Carbon-fiber aerodynamic stator shroud */}
      <mesh geometry={geometries.shroudGeo} material={mats.carbon} />

      {/* Front machined bronze intake bezel (separates on explode) */}
      <group ref={statorRingRef}>
        <mesh position={[0, 0, 0.24]} material={mats.bronze}>
          <torusGeometry args={[1.11, 0.036, 18, 64]} />
        </mesh>
        <mesh ref={tachRingRef} position={[0, 0, 0.21]} material={mats.emberCore}>
          <torusGeometry args={[1.01, 0.015, 14, 64]} />
        </mesh>
        {/* 8 machined structural shroud ribs */}
        {ribIndices.map((i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 1.24, Math.sin(angle) * 1.24, 0]}
              rotation={[0, 0, angle]}
              material={mats.titanium}
            >
              <boxGeometry args={[0.14, 0.06, 0.42]} />
            </mesh>
          );
        })}
      </group>

      {/* Rear stator stabilization spokes */}
      <group position={[0, 0, -0.18]}>
        <mesh material={mats.obsidian}>
          <torusGeometry args={[0.98, 0.03, 14, 48]} />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]} material={mats.titanium}>
            <boxGeometry args={[1.96, 0.045, 0.045]} />
          </mesh>
        ))}
      </group>

      {/* 14-Blade Pitched Titanium Rotor Assembly */}
      <group ref={rotorRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.obsidian}>
          <cylinderGeometry args={[0.31, 0.31, 0.22, 36]} />
        </mesh>
        <mesh position={[0, 0, 0.06]} material={mats.bronze}>
          <torusGeometry args={[0.3, 0.018, 12, 36]} />
        </mesh>
        {bladeIndices.map((i) => {
          const angle = (i / 14) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, 0, angle]}>
              <mesh
                geometry={geometries.bladeGeo}
                material={mats.titanium}
                position={[0.6, 0, 0]}
                rotation={[0.48, 0, 0]}
              />
            </group>
          );
        })}
      </group>

      {/* Planetary Bronze Nose Cone */}
      <group ref={noseConeRef} position={[0, 0, 0.1]}>
        <mesh geometry={geometries.coneGeo} material={mats.bronze} />
        <mesh position={[0, 0, 0.15]} material={mats.emberCore}>
          <torusGeometry args={[0.16, 0.013, 12, 36]} />
        </mesh>
        <mesh position={[0, 0, 0.27]} rotation={[Math.PI / 2, 0, 0]} material={mats.chrome}>
          <cylinderGeometry args={[0.045, 0.075, 0.04, 24]} />
        </mesh>
      </group>
    </group>
  );
}
