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
 * ART-01 // OBSIDIAN CORE — Precision Ballistic Kettlebell
 * Sculpted Lathe body, arched CNC Tube handle, bronze collars, sapphire optical core lens.
 */
export function KettlebellModel({ explode = 0, hoverIntensity = 0 }: ModelProps) {
  const mats = useMemo(() => getStudioMaterials(), []);
  const coreRingRef = useRef<THREE.Mesh>(null);
  const reticleRef = useRef<THREE.Group>(null);
  const handleGroupRef = useRef<THREE.Group>(null);
  const lensGroupRef = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    // 1. Sculpted kettlebell sphere-chamfer body profile
    const bellPts = [
      new THREE.Vector2(0.001, -0.92),
      new THREE.Vector2(0.56, -0.92),
      new THREE.Vector2(0.64, -0.84),
      new THREE.Vector2(0.88, -0.45),
      new THREE.Vector2(0.95, -0.05),
      new THREE.Vector2(0.89, 0.36),
      new THREE.Vector2(0.66, 0.68),
      new THREE.Vector2(0.46, 0.78),
      new THREE.Vector2(0.32, 0.78),
      new THREE.Vector2(0.001, 0.74),
    ];
    const bodyGeo = new THREE.LatheGeometry(bellPts, 64);

    // 2. Ergonomic wide arch handle using CatmullRomCurve3
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.52, 0.62, 0),
      new THREE.Vector3(-0.68, 1.08, 0),
      new THREE.Vector3(-0.48, 1.48, 0),
      new THREE.Vector3(0, 1.56, 0),
      new THREE.Vector3(0.48, 1.48, 0),
      new THREE.Vector3(0.68, 1.08, 0),
      new THREE.Vector3(0.52, 0.62, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(handleCurve, 64, 0.125, 24, false);

    // 3. Knurled top grip sleeve along the crown of the handle
    const gripCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.36, 1.51, 0),
      new THREE.Vector3(-0.18, 1.55, 0),
      new THREE.Vector3(0, 1.565, 0),
      new THREE.Vector3(0.18, 1.55, 0),
      new THREE.Vector3(0.36, 1.51, 0),
    ]);
    const gripGeo = new THREE.TubeGeometry(gripCurve, 32, 0.133, 24, false);

    // 4. Machined bevelled collar ring for front optical emblem
    const bezelGeo = new THREE.TorusGeometry(0.37, 0.045, 20, 48);
    const innerRingGeo = new THREE.TorusGeometry(0.28, 0.018, 16, 48);
    const emberHaloGeo = new THREE.TorusGeometry(0.21, 0.016, 16, 48);
    const baseRimGeo = new THREE.TorusGeometry(0.58, 0.024, 16, 64);

    return {
      bodyGeo,
      handleGeo,
      gripGeo,
      bezelGeo,
      innerRingGeo,
      emberHaloGeo,
      baseRimGeo,
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const exp = stageStore.state.modelExplode.kettlebell || explode;
    if (reticleRef.current) {
      reticleRef.current.rotation.z += delta * (0.45 + hoverIntensity * 1.1);
    }
    if (coreRingRef.current) {
      const mat = coreRingRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1.9 + Math.sin(t * 3.0) * 0.45 + hoverIntensity * 0.8;
    }
    if (handleGroupRef.current) {
      handleGroupRef.current.position.y = THREE.MathUtils.lerp(
        handleGroupRef.current.position.y,
        exp * 0.42,
        0.12
      );
    }
    if (lensGroupRef.current) {
      lensGroupRef.current.position.z = THREE.MathUtils.lerp(
        lensGroupRef.current.position.z,
        0.88 + exp * 0.55,
        0.12
      );
    }
  });

  return (
    <group>
      {/* Main cast-obsidian sculpted bell */}
      <mesh geometry={geometries.bodyGeo} material={mats.obsidian} castShadow receiveShadow />

      {/* Machined champagne bronze base stability ring */}
      <mesh
        geometry={geometries.baseRimGeo}
        material={mats.bronze}
        position={[0, -0.88, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      />

      {/* Recessed shoulder collar plate */}
      <mesh position={[0, 0.74, 0]} material={mats.titanium}>
        <cylinderGeometry args={[0.42, 0.5, 0.08, 48]} />
      </mesh>

      {/* Handle & Grip Assembly (lifts upward in explode mode) */}
      <group ref={handleGroupRef}>
        <mesh geometry={geometries.handleGeo} material={mats.titanium} />
        <mesh geometry={geometries.gripGeo} material={mats.knurlSteel} />
        {/* Twin anodized bronze handle collars */}
        <mesh position={[-0.56, 0.78, 0]} rotation={[0, 0, 0.35]} material={mats.bronze}>
          <cylinderGeometry args={[0.155, 0.165, 0.12, 32]} />
        </mesh>
        <mesh position={[0.56, 0.78, 0]} rotation={[0, 0, -0.35]} material={mats.bronze}>
          <cylinderGeometry args={[0.155, 0.165, 0.12, 32]} />
        </mesh>
        {/* Top precision balance cap */}
        <mesh position={[0, 1.56, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.bronze}>
          <cylinderGeometry args={[0.136, 0.136, 0.12, 24]} />
        </mesh>
      </group>

      {/* Front Kinetic Optical Core & Sapphire Lens */}
      <group ref={lensGroupRef} position={[0, -0.08, 0.88]}>
        {/* Outer machined bronze bezel */}
        <mesh geometry={geometries.bezelGeo} material={mats.bronze} />
        {/* Inner titanium flange */}
        <mesh geometry={geometries.innerRingGeo} material={mats.titanium} position={[0, 0, 0.02]} />
        {/* Pulsing kinetic ember ring */}
        <mesh
          ref={coreRingRef}
          geometry={geometries.emberHaloGeo}
          material={mats.emberCore}
          position={[0, 0, 0.03]}
        />
        {/* Rotating reticle ticks */}
        <group ref={reticleRef} position={[0, 0, 0.04]}>
          {[0, 1, 2, 3].map((i) => (
            <mesh
              key={i}
              rotation={[0, 0, (i * Math.PI) / 2]}
              position={[
                Math.cos((i * Math.PI) / 2) * 0.25,
                Math.sin((i * Math.PI) / 2) * 0.25,
                0,
              ]}
              material={mats.chrome}
            >
              <boxGeometry args={[0.06, 0.015, 0.015]} />
            </mesh>
          ))}
        </group>
        {/* Deep dark core backing plate */}
        <mesh position={[0, 0, -0.02]} rotation={[Math.PI / 2, 0, 0]} material={mats.carbon}>
          <cylinderGeometry args={[0.33, 0.33, 0.04, 36]} />
        </mesh>
        {/* Sapphire domed glass lens */}
        <mesh position={[0, 0, 0.03]} scale={[1, 1, 0.35]} material={mats.sapphireGlass}>
          <sphereGeometry args={[0.32, 32, 32]} />
        </mesh>
      </group>

      {/* Rear milled calibration badge */}
      <mesh position={[0, -0.08, -0.88]} rotation={[-Math.PI / 2, 0, 0]} material={mats.titanium}>
        <cylinderGeometry args={[0.26, 0.28, 0.06, 32]} />
      </mesh>
    </group>
  );
}
