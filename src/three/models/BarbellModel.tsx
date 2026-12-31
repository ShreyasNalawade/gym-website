"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { stageStore } from "@/lib/stageStore";
import { getStudioMaterials } from "../materials";

interface ModelProps {
  explode?: number;
  loadTier?: 0 | 1 | 2;
  loadProgress?: number;
  hoverIntensity?: number;
}

function createCalibratedPlateGeo(outerRadius: number, width: number) {
  const half = width / 2;
  const pts = [
    new THREE.Vector2(0.082, -half * 0.65),
    new THREE.Vector2(0.24, -half * 0.65),
    new THREE.Vector2(0.28, -half * 0.45),
    new THREE.Vector2(outerRadius - 0.14, -half * 0.45),
    new THREE.Vector2(outerRadius - 0.08, -half),
    new THREE.Vector2(outerRadius - 0.015, -half),
    new THREE.Vector2(outerRadius, -half * 0.85),
    new THREE.Vector2(outerRadius, half * 0.85),
    new THREE.Vector2(outerRadius - 0.015, half),
    new THREE.Vector2(outerRadius - 0.08, half),
    new THREE.Vector2(outerRadius - 0.14, half * 0.45),
    new THREE.Vector2(0.28, half * 0.45),
    new THREE.Vector2(0.24, half * 0.65),
    new THREE.Vector2(0.082, half * 0.65),
  ];
  const geo = new THREE.LatheGeometry(pts, 56);
  geo.rotateZ(Math.PI / 2);
  return geo;
}

/**
 * ART-03 // APEX MONOLITH — Olympic Calibrated Competition Barbell
 * 215K PSI knurled steel shaft, needle-bearing bronze sleeve hubs,
 * modular 25kg/20kg/15kg competition plates with kinetic lockjaw collars.
 */
export function BarbellModel({
  explode = 0,
  loadTier = 2,
  loadProgress = 1,
  hoverIntensity = 0,
}: ModelProps) {
  const mats = useMemo(() => getStudioMaterials(), []);

  const leftP1 = useRef<THREE.Group>(null);
  const leftP2 = useRef<THREE.Group>(null);
  const leftP3 = useRef<THREE.Group>(null);
  const leftCollar = useRef<THREE.Group>(null);

  const rightP1 = useRef<THREE.Group>(null);
  const rightP2 = useRef<THREE.Group>(null);
  const rightP3 = useRef<THREE.Group>(null);
  const rightCollar = useRef<THREE.Group>(null);

  const geometries = useMemo(() => {
    const plate25 = createCalibratedPlateGeo(0.92, 0.115);
    const plate20 = createCalibratedPlateGeo(0.88, 0.095);
    const plate15 = createCalibratedPlateGeo(0.82, 0.085);
    const decalRing = new THREE.RingGeometry(0.32, 0.62, 48);
    decalRing.rotateY(Math.PI / 2);
    return { plate25, plate20, plate15, decalRing };
  }, []);

  useFrame(() => {
    const lp = THREE.MathUtils.clamp(
      stageStore.state.route === "/" ? stageStore.state.barbellLoadProgress : loadProgress,
      0,
      1
    );
    const exp = (stageStore.state.modelExplode.barbell || explode) * 0.45;

    // Tier targets: 0 = 1 pair, 1 = 2 pairs, 2 = 3 pairs
    const p2Target = loadTier >= 1 ? THREE.MathUtils.clamp((lp - 0.25) / 0.4, 0, 1) : 0;
    const p3Target = loadTier >= 2 ? THREE.MathUtils.clamp((lp - 0.55) / 0.4, 0, 1) : 0;
    const p1Target = THREE.MathUtils.clamp(lp / 0.35, 0, 1);

    const setPlatePos = (
      ref: React.RefObject<THREE.Group | null>,
      side: -1 | 1,
      dockDist: number,
      slideFactor: number,
      extraSpread: number
    ) => {
      if (!ref.current) return;
      const targetX = side * (dockDist + (1 - slideFactor) * 0.95 + extraSpread);
      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetX, 0.12);
      const s = THREE.MathUtils.lerp(ref.current.scale.x, slideFactor > 0.05 ? 1 : 0.001, 0.14);
      ref.current.scale.setScalar(s);
    };

    setPlatePos(leftP1, -1, 1.32, p1Target, exp * 0.4);
    setPlatePos(rightP1, 1, 1.32, p1Target, exp * 0.4);

    setPlatePos(leftP2, -1, 1.44, p2Target, exp * 0.9);
    setPlatePos(rightP2, 1, 1.44, p2Target, exp * 0.9);

    setPlatePos(leftP3, -1, 1.55, p3Target, exp * 1.4);
    setPlatePos(rightP3, 1, 1.55, p3Target, exp * 1.4);

    const collarBase =
      loadTier === 2 ? 1.66 : loadTier === 1 ? 1.54 : 1.42;
    const collarSlide = THREE.MathUtils.clamp((lp - 0.1) / 0.85, 0.4, 1);
    if (leftCollar.current) {
      leftCollar.current.position.x = THREE.MathUtils.lerp(
        leftCollar.current.position.x,
        -(collarBase + (1 - collarSlide) * 0.45 + exp * 1.9),
        0.12
      );
    }
    if (rightCollar.current) {
      rightCollar.current.position.x = THREE.MathUtils.lerp(
        rightCollar.current.position.x,
        collarBase + (1 - collarSlide) * 0.45 + exp * 1.9,
        0.12
      );
    }
  });

  const renderCalibrationDecal = (side: -1 | 1, offset: number) => (
    <mesh position={[side * offset, 0, 0]} rotation={[0, side > 0 ? 0 : Math.PI, 0]}>
      <primitive object={geometries.decalRing} attach="geometry" />
      <meshStandardMaterial
        map={mats.calibrationRingTex}
        roughness={0.32}
        metalness={0.65}
        side={THREE.DoubleSide}
      />
    </mesh>
  );

  const renderLockjawCollar = (side: -1 | 1) => (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.bronze}>
        <cylinderGeometry args={[0.145, 0.145, 0.11, 32]} />
      </mesh>
      <mesh position={[side * 0.02, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.emberCore}>
        <cylinderGeometry args={[0.15, 0.15, 0.018, 32]} />
      </mesh>
      <mesh position={[0, 0.155, 0]} material={mats.titanium}>
        <boxGeometry args={[0.08, 0.06, 0.08]} />
      </mesh>
    </group>
  );

  return (
    <group scale={0.92 + hoverIntensity * 0.03}>
      {/* Main 215K PSI spring-steel shaft */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.chrome}>
        <cylinderGeometry args={[0.044, 0.044, 2.36, 32]} />
      </mesh>

      {/* Center & outer diamond-knurled grip zones */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.knurlSteel}>
        <cylinderGeometry args={[0.0465, 0.0465, 0.42, 32]} />
      </mesh>
      <mesh position={[-0.68, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.knurlSteel}>
        <cylinderGeometry args={[0.0465, 0.0465, 0.62, 32]} />
      </mesh>
      <mesh position={[0.68, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.knurlSteel}>
        <cylinderGeometry args={[0.0465, 0.0465, 0.62, 32]} />
      </mesh>

      {/* Machined bronze bearing shoulders */}
      {[-1.18, 1.18].map((x, idx) => (
        <group key={idx} position={[x, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={mats.bronze}>
            <cylinderGeometry args={[0.105, 0.105, 0.09, 32]} />
          </mesh>
          <mesh
            position={[x > 0 ? 0.54 : -0.54, 0, 0]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.titanium}
          >
            <cylinderGeometry args={[0.078, 0.078, 1.05, 32]} />
          </mesh>
        </group>
      ))}

      {/* LEFT SLEEVE PLATES */}
      <group ref={leftP1} position={[-1.32, 0, 0]}>
        <mesh geometry={geometries.plate25} material={mats.obsidian} />
        {renderCalibrationDecal(-1, 0.025)}
      </group>
      <group ref={leftP2} position={[-1.44, 0, 0]}>
        <mesh geometry={geometries.plate20} material={mats.titanium} />
        <mesh rotation={[0, Math.PI / 2, 0]} position={[-0.024, 0, 0]} material={mats.bronze}>
          <torusGeometry args={[0.66, 0.014, 12, 48]} />
        </mesh>
      </group>
      <group ref={leftP3} position={[-1.55, 0, 0]}>
        <mesh geometry={geometries.plate15} material={mats.bronze} />
        {renderCalibrationDecal(-1, 0.022)}
      </group>
      <group ref={leftCollar} position={[-1.66, 0, 0]}>
        {renderLockjawCollar(-1)}
      </group>

      {/* RIGHT SLEEVE PLATES */}
      <group ref={rightP1} position={[1.32, 0, 0]}>
        <mesh geometry={geometries.plate25} material={mats.obsidian} />
        {renderCalibrationDecal(1, 0.025)}
      </group>
      <group ref={rightP2} position={[1.44, 0, 0]}>
        <mesh geometry={geometries.plate20} material={mats.titanium} />
        <mesh rotation={[0, Math.PI / 2, 0]} position={[0.024, 0, 0]} material={mats.bronze}>
          <torusGeometry args={[0.66, 0.014, 12, 48]} />
        </mesh>
      </group>
      <group ref={rightP3} position={[1.55, 0, 0]}>
        <mesh geometry={geometries.plate15} material={mats.bronze} />
        {renderCalibrationDecal(1, 0.022)}
      </group>
      <group ref={rightCollar} position={[1.66, 0, 0]}>
        {renderLockjawCollar(1)}
      </group>
    </group>
  );
}
