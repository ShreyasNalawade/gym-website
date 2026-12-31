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

function createPolygonPlateGeo(
  sides: number,
  radius: number,
  depth: number,
  bevelSize = 0.03
) {
  const shape = new THREE.Shape();
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2 + Math.PI / sides;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  // Center bore cutout for authentic mechanical assembly
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.145, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments: 4,
  });
  geo.center();
  return geo;
}

/**
 * ART-02 // HEX TITANIUM — CNC 12-Sided Championship Dumbbell
 * Features multi-tiered extruded bevel plates, ergonomic diamond-knurled spindle,
 * and full mechanical exploded-view animation on scroll.
 */
export function DumbbellModel({ explode = 0, hoverIntensity = 0 }: ModelProps) {
  const mats = useMemo(() => getStudioMaterials(), []);

  const leftInnerRef = useRef<THREE.Group>(null);
  const leftMidRef = useRef<THREE.Group>(null);
  const leftOuterRef = useRef<THREE.Group>(null);
  const rightInnerRef = useRef<THREE.Group>(null);
  const rightMidRef = useRef<THREE.Group>(null);
  const rightOuterRef = useRef<THREE.Group>(null);
  const coreRodRef = useRef<THREE.Mesh>(null);

  const geometries = useMemo(() => {
    // Ergonomic flared spindle handle
    const handlePts = [
      new THREE.Vector2(0.115, -0.52),
      new THREE.Vector2(0.125, -0.34),
      new THREE.Vector2(0.148, 0.0),
      new THREE.Vector2(0.125, 0.34),
      new THREE.Vector2(0.115, 0.52),
    ];
    const handleGeo = new THREE.LatheGeometry(handlePts, 40);
    handleGeo.rotateZ(Math.PI / 2);

    const innerPlateGeo = createPolygonPlateGeo(12, 0.78, 0.16, 0.032);
    const midPlateGeo = createPolygonPlateGeo(12, 0.72, 0.14, 0.028);
    const outerPlateGeo = createPolygonPlateGeo(12, 0.61, 0.11, 0.025);

    innerPlateGeo.rotateY(Math.PI / 2);
    midPlateGeo.rotateY(Math.PI / 2);
    outerPlateGeo.rotateY(Math.PI / 2);

    return {
      handleGeo,
      innerPlateGeo,
      midPlateGeo,
      outerPlateGeo,
    };
  }, []);

  useFrame((state) => {
    const e = THREE.MathUtils.clamp(
      stageStore.state.modelExplode.dumbbell || explode,
      0,
      1.4
    );
    const t = state.clock.elapsedTime;

    if (leftInnerRef.current)
      leftInnerRef.current.position.x = THREE.MathUtils.lerp(
        leftInnerRef.current.position.x,
        -0.66 - e * 0.25,
        0.12
      );
    if (leftMidRef.current)
      leftMidRef.current.position.x = THREE.MathUtils.lerp(
        leftMidRef.current.position.x,
        -0.88 - e * 0.56,
        0.12
      );
    if (leftOuterRef.current)
      leftOuterRef.current.position.x = THREE.MathUtils.lerp(
        leftOuterRef.current.position.x,
        -1.08 - e * 0.92,
        0.12
      );

    if (rightInnerRef.current)
      rightInnerRef.current.position.x = THREE.MathUtils.lerp(
        rightInnerRef.current.position.x,
        0.66 + e * 0.25,
        0.12
      );
    if (rightMidRef.current)
      rightMidRef.current.position.x = THREE.MathUtils.lerp(
        rightMidRef.current.position.x,
        0.88 + e * 0.56,
        0.12
      );
    if (rightOuterRef.current)
      rightOuterRef.current.position.x = THREE.MathUtils.lerp(
        rightOuterRef.current.position.x,
        1.08 + e * 0.92,
        0.12
      );

    if (coreRodRef.current) {
      const m = coreRodRef.current.material as THREE.MeshStandardMaterial;
      m.emissiveIntensity =
        1.4 + e * 1.4 + Math.sin(t * 2.5) * 0.35 + hoverIntensity * 0.5;
    }
  });

  const renderSideCaps = (side: -1 | 1) => (
    <>
      <mesh
        position={[side * 0.14, 0, 0]}
        rotation={[0, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
        material={mats.bronze}
      >
        <torusGeometry args={[0.32, 0.022, 16, 36]} />
      </mesh>
      <mesh
        position={[side * 0.16, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={mats.titanium}
      >
        <cylinderGeometry args={[0.2, 0.22, 0.06, 12]} />
      </mesh>
      <mesh
        position={[side * 0.2, 0, 0]}
        rotation={[0, 0, Math.PI / 2]}
        material={mats.emberCore}
      >
        <cylinderGeometry args={[0.075, 0.075, 0.03, 6]} />
      </mesh>
    </>
  );

  return (
    <group>
      {/* Internal glowing tension core axle (revealed on explode!) */}
      <mesh ref={coreRodRef} rotation={[0, 0, Math.PI / 2]} material={mats.emberCore}>
        <cylinderGeometry args={[0.085, 0.085, 2.35, 24]} />
      </mesh>

      {/* Titanium inner structural axle */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.titanium}>
        <cylinderGeometry args={[0.115, 0.115, 2.25, 32]} />
      </mesh>

      {/* Ergonomic diamond-knurled flared handle */}
      <mesh geometry={geometries.handleGeo} material={mats.knurlSteel} />

      {/* Twin bronze grip lock collars */}
      <mesh position={[-0.51, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.bronze}>
        <cylinderGeometry args={[0.155, 0.145, 0.08, 32]} />
      </mesh>
      <mesh position={[0.51, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.bronze}>
        <cylinderGeometry args={[0.145, 0.155, 0.08, 32]} />
      </mesh>

      {/* LEFT HEAD TIERS */}
      <group ref={leftInnerRef} position={[-0.66, 0, 0]}>
        <mesh geometry={geometries.innerPlateGeo} material={mats.obsidian} />
        <mesh rotation={[0, Math.PI / 2, 0]} position={[0.1, 0, 0]} material={mats.bronze}>
          <torusGeometry args={[0.52, 0.014, 12, 24]} />
        </mesh>
      </group>
      <group ref={leftMidRef} position={[-0.88, 0, 0]}>
        <mesh geometry={geometries.midPlateGeo} material={mats.titanium} />
      </group>
      <group ref={leftOuterRef} position={[-1.08, 0, 0]}>
        <mesh geometry={geometries.outerPlateGeo} material={mats.obsidianMatte} />
        {renderSideCaps(-1)}
      </group>

      {/* RIGHT HEAD TIERS */}
      <group ref={rightInnerRef} position={[0.66, 0, 0]}>
        <mesh geometry={geometries.innerPlateGeo} material={mats.obsidian} />
        <mesh rotation={[0, Math.PI / 2, 0]} position={[-0.1, 0, 0]} material={mats.bronze}>
          <torusGeometry args={[0.52, 0.014, 12, 24]} />
        </mesh>
      </group>
      <group ref={rightMidRef} position={[0.88, 0, 0]}>
        <mesh geometry={geometries.midPlateGeo} material={mats.titanium} />
      </group>
      <group ref={rightOuterRef} position={[1.08, 0, 0]}>
        <mesh geometry={geometries.outerPlateGeo} material={mats.obsidianMatte} />
        {renderSideCaps(1)}
      </group>
    </group>
  );
}
