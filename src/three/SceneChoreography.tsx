"use client";

import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GYM_CLASSES, type ModelId } from "@/lib/story";
import { stageStore } from "@/lib/stageStore";
import { AmbientDebris } from "./models/AmbientDebris";
import { BarbellModel } from "./models/BarbellModel";
import { CrownMonolithModel } from "./models/CrownMonolithModel";
import { DumbbellModel } from "./models/DumbbellModel";
import { KettlebellModel } from "./models/KettlebellModel";
import { SynapseCoreModel } from "./models/SynapseCoreModel";
import { TurbineModel } from "./models/TurbineModel";

interface Keyframe {
  t: number;
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function sampleKeyframes(t: number, frames: Keyframe[]) {
  if (t <= frames[0].t) return frames[0];
  if (t >= frames[frames.length - 1].t) return frames[frames.length - 1];

  for (let i = 0; i < frames.length - 1; i++) {
    const a = frames[i];
    const b = frames[i + 1];
    if (t >= a.t && t <= b.t) {
      const k = smoothstep(a.t, b.t, t);
      return {
        t,
        pos: [
          THREE.MathUtils.lerp(a.pos[0], b.pos[0], k),
          THREE.MathUtils.lerp(a.pos[1], b.pos[1], k),
          THREE.MathUtils.lerp(a.pos[2], b.pos[2], k),
        ] as [number, number, number],
        rot: [
          THREE.MathUtils.lerp(a.rot[0], b.rot[0], k),
          THREE.MathUtils.lerp(a.rot[1], b.rot[1], k),
          THREE.MathUtils.lerp(a.rot[2], b.rot[2], k),
        ] as [number, number, number],
        scale: THREE.MathUtils.lerp(a.scale, b.scale, k),
      };
    }
  }
  return frames[frames.length - 1];
}

export function SceneChoreography() {
  const { viewport } = useThree();
  const [route, setRoute] = useState(stageStore.state.route);
  const [inspectedId, setInspectedId] = useState<ModelId>(
    stageStore.state.inspectedModelId
  );
  const [explodeOverride, setExplodeOverride] = useState<boolean | null>(
    stageStore.state.explodeOverride
  );
  const [barbellTier, setBarbellTier] = useState<0 | 1 | 2>(
    stageStore.state.barbellLoadTier
  );
  const [selectedClassId, setSelectedClassId] = useState(
    stageStore.state.selectedClassId
  );

  // Refs to top-level model transform groups
  const kettleRef = useRef<THREE.Group>(null);
  const dumbbellRef = useRef<THREE.Group>(null);
  const barbellRef = useRef<THREE.Group>(null);
  const turbineRef = useRef<THREE.Group>(null);
  const synapseRef = useRef<THREE.Group>(null);
  const crownRef = useRef<THREE.Group>(null);

  // Zero-render mutation directly onto stageStore.state during 60fps scroll loop

  useEffect(() => {
    return stageStore.subscribe(() => {
      setRoute(stageStore.state.route);
      setInspectedId(stageStore.state.inspectedModelId);
      setExplodeOverride(stageStore.state.explodeOverride);
      setBarbellTier(stageStore.state.barbellLoadTier);
      setSelectedClassId(stageStore.state.selectedClassId);
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const isMobile = viewport.width < 6.4;
    // Horizontal framing anchor adapting to viewport width cleanly
    const rx = isMobile ? 0.0 : Math.min(viewport.width * 0.22, 2.25);
    const lx = isMobile ? 0.0 : -Math.min(viewport.width * 0.22, 2.25);
    const mobileY = isMobile ? 0.72 : 0.0;
    const mobileScale = isMobile ? 0.74 : 1.0;

    // Smoothly damp scroll progress & mouse
    stageStore.state.smoothProgress = THREE.MathUtils.lerp(
      stageStore.state.smoothProgress,
      stageStore.state.scrollProgress,
      Math.min(1, delta * 8.5)
    );
    const p = stageStore.state.smoothProgress;
    const mx = stageStore.state.mouseX;
    const my = stageStore.state.mouseY;

    // Subtle camera breathing when not in OrbitControls inspect mode
    if (route !== "/arsenal") {
      const cam = state.camera;
      cam.position.set(
        THREE.MathUtils.lerp(cam.position.x, mx * 0.28, 0.05),
        THREE.MathUtils.lerp(cam.position.y, my * 0.18, 0.05),
        THREE.MathUtils.lerp(cam.position.z, isMobile ? 7.8 : 6.4, 0.06)
      );
      cam.lookAt(0, 0, 0);
    }

    const applyGroup = (
      ref: React.RefObject<THREE.Group | null>,
      target: Keyframe,
      floatAmp = 0.08,
      phase = 0,
      spinY = 0
    ) => {
      if (!ref.current) return;
      const visible = target.scale > 0.015;
      ref.current.visible = visible;
      if (!visible) {
        ref.current.scale.setScalar(0.001);
        return;
      }

      const fy = Math.sin(t * 1.45 + phase) * floatAmp;
      const px = target.pos[0] + mx * 0.14;
      const py = target.pos[1] + fy + my * 0.1;
      const pz = target.pos[2];

      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, px, 0.12);
      ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, py, 0.12);
      ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, pz, 0.12);

      ref.current.rotation.x = THREE.MathUtils.lerp(
        ref.current.rotation.x,
        target.rot[0] - my * 0.16,
        0.1
      );
      ref.current.rotation.y = THREE.MathUtils.lerp(
        ref.current.rotation.y,
        target.rot[1] + mx * 0.24 + spinY,
        0.1
      );
      ref.current.rotation.z = THREE.MathUtils.lerp(
        ref.current.rotation.z,
        target.rot[2],
        0.1
      );

      const s = THREE.MathUtils.lerp(
        ref.current.scale.x,
        target.scale * mobileScale,
        0.12
      );
      ref.current.scale.setScalar(s);
    };

    // =========================================================================
    // ROUTE 1: MAIN 6-CHAPTER CONTINUOUS MOTION-GRAPHICS STORY ("/")
    // =========================================================================
    if (route === "/") {
      // 1. KETTLEBELL ("OBSIDIAN CORE") — Hero in Ch 1, sweeps across screen to Ch 2 handoff, joins Finale Halo
      const kettleKF = sampleKeyframes(p, [
        { t: 0.0, pos: [rx, mobileY - 0.12, 0.25], rot: [0.08, -0.45, 0.04], scale: 1.12 },
        { t: 0.1, pos: [rx * 0.92, mobileY - 0.02, 0.25], rot: [0.14, -0.15, -0.05], scale: 1.1 },
        { t: 0.18, pos: [lx * 0.45, 0.65, -1.2], rot: [-0.35, 1.1, -0.35], scale: 0.72 },
        { t: 0.26, pos: [lx * 2.4, 3.4, -3.8], rot: [-0.6, 2.2, -0.5], scale: 0.005 },
        { t: 0.84, pos: [rx - 1.15, 2.6, -4.4], rot: [0.15, 0.4, 0.1], scale: 0.005 },
        { t: 0.95, pos: [rx - 1.05, 1.5, -3.1], rot: [0.2, 0.5, 0.08], scale: 0.28 },
        { t: 1.0, pos: [rx - 1.05, 1.5, -3.1], rot: [0.2, 0.5, 0.08], scale: 0.28 },
      ]);
      applyGroup(kettleRef, kettleKF, 0.075, 0.2, Math.sin(t * 0.55) * 0.18);

      // 2. DUMBBELL ("HEX TITANIUM") — Flies up from bottom-right crossing Ch 1->2, docks left in Ch 2, explodes open
      const dumbbellKF = sampleKeyframes(p, [
        { t: 0.0, pos: [rx + 3.2, -4.2, -2.5], rot: [0.8, -0.8, 0.5], scale: 0.005 },
        { t: 0.11, pos: [rx + 2.4, -3.2, -1.8], rot: [0.6, -0.5, 0.3], scale: 0.005 },
        { t: 0.17, pos: [0.25, -0.75, 0.45], rot: [0.42, 1.2, -0.15], scale: 0.92 },
        { t: 0.25, pos: [lx, mobileY + 0.02, 0.28], rot: [0.32, 0.62, -0.26], scale: 1.08 },
        { t: 0.32, pos: [lx * 1.15, 0.25, -0.1], rot: [0.28, 1.1, -0.22], scale: 1.02 },
        { t: 0.4, pos: [lx * 2.5, 3.6, -3.5], rot: [-0.45, 2.4, 0.4], scale: 0.005 },
        { t: 0.85, pos: [rx + 1.85, 2.8, -4.2], rot: [0.2, -0.4, 0.15], scale: 0.005 },
        { t: 0.95, pos: [rx + 1.55, 1.4, -3.0], rot: [0.25, -0.45, 0.22], scale: 0.27 },
        { t: 1.0, pos: [rx + 1.55, 1.4, -3.0], rot: [0.25, -0.45, 0.22], scale: 0.27 },
      ]);
      applyGroup(dumbbellRef, dumbbellKF, 0.08, 1.4, Math.sin(t * 0.6) * 0.14);

      // 3. BARBELL ("APEX MONOLITH") — Rises diagonally into Ch 3 on right, loads calibrated plates sequentially
      const barbellKF = sampleKeyframes(p, [
        { t: 0.0, pos: [lx - 3.0, -4.0, -2.5], rot: [0.4, 0.9, 0.5], scale: 0.005 },
        { t: 0.28, pos: [rx + 2.8, -3.8, -2.2], rot: [0.35, -1.2, 0.4], scale: 0.005 },
        { t: 0.36, pos: [0.3, -0.8, 0.2], rot: [0.28, -0.8, 0.28], scale: 0.82 },
        { t: 0.43, pos: [rx * 0.88, mobileY - 0.04, 0.05], rot: [0.24, -0.52, 0.22], scale: 0.94 },
        { t: 0.5, pos: [rx * 0.72, 0.12, -0.1], rot: [0.22, -0.35, 0.18], scale: 0.9 },
        { t: 0.58, pos: [lx * 2.3, 3.3, -4.2], rot: [0.4, 1.1, -0.3], scale: 0.005 },
        { t: 0.86, pos: [rx - 1.3, -1.8, -4.5], rot: [0.15, 0.3, 0.18], scale: 0.005 },
        { t: 0.95, pos: [rx - 1.1, -1.2, -3.2], rot: [0.22, -0.35, 0.24], scale: 0.24 },
        { t: 1.0, pos: [rx - 1.1, -1.2, -3.2], rot: [0.22, -0.35, 0.24], scale: 0.24 },
      ]);
      applyGroup(barbellRef, barbellKF, 0.06, 2.3, Math.sin(t * 0.4) * 0.08);

      // 4. TURBINE ("CHRONO VORTEX") — Rolls in across Ch 3->4, docks left in Ch 4, blades accelerated by scroll velocity
      const turbineKF = sampleKeyframes(p, [
        { t: 0.0, pos: [rx + 3.5, 3.0, -3.0], rot: [0.2, 0.8, 0], scale: 0.005 },
        { t: 0.47, pos: [rx + 3.2, 2.4, -2.5], rot: [0.2, -0.8, 0], scale: 0.005 },
        { t: 0.54, pos: [0.05, 0.55, 0.35], rot: [0.16, 0.15, 0.1], scale: 0.96 },
        { t: 0.61, pos: [lx, mobileY + 0.04, 0.22], rot: [0.14, 0.48, 0.04], scale: 1.04 },
        { t: 0.68, pos: [lx * 0.95, 0.1, 0.1], rot: [0.22, 0.62, -0.05], scale: 1.0 },
        { t: 0.76, pos: [lx * 2.4, 3.6, -3.6], rot: [1.35, 0.4, 0.2], scale: 0.005 },
        { t: 0.86, pos: [rx + 2.2, -1.5, -4.4], rot: [0.12, -0.3, 0], scale: 0.005 },
        { t: 0.95, pos: [rx + 1.65, -1.2, -3.1], rot: [0.15, -0.45, 0], scale: 0.25 },
        { t: 1.0, pos: [rx + 1.65, -1.2, -3.1], rot: [0.15, -0.45, 0], scale: 0.25 },
      ]);
      applyGroup(turbineRef, turbineKF, 0.07, 3.1, Math.sin(t * 0.45) * 0.12);

      // 5. SYNAPSE CORE — Descends from upper space into Ch 5 right dock, tri-axis gimbals unfold
      const synapseKF = sampleKeyframes(p, [
        { t: 0.0, pos: [rx, 4.8, -3.0], rot: [0, 0, 0], scale: 0.005 },
        { t: 0.65, pos: [rx * 0.8, 4.2, -2.5], rot: [0.2, -0.5, 0.1], scale: 0.005 },
        { t: 0.72, pos: [0.35, 1.05, 0.3], rot: [0.14, -0.2, 0.08], scale: 0.95 },
        { t: 0.79, pos: [rx, mobileY + 0.02, 0.22], rot: [0.12, -0.32, 0.05], scale: 1.08 },
        { t: 0.85, pos: [rx * 0.88, 0.18, 0.05], rot: [0.18, -0.1, -0.05], scale: 1.0 },
        { t: 0.92, pos: [rx - 0.15, 2.25, -3.3], rot: [0.15, 0.2, 0], scale: 0.26 },
        { t: 1.0, pos: [rx - 0.05, 2.15, -3.2], rot: [0.15, 0.2, 0], scale: 0.26 },
      ]);
      applyGroup(synapseRef, synapseKF, 0.085, 4.2, 0);

      // 6. CROWN OF KRONOS — Rises majestically in Ch 6 finale surrounded by the united 5 artifacts!
      const crownKF = sampleKeyframes(p, [
        { t: 0.0, pos: [rx, -4.6, -2.0], rot: [0.2, 0, 0], scale: 0.005 },
        { t: 0.81, pos: [rx, -3.8, -1.8], rot: [0.22, -0.8, 0], scale: 0.005 },
        { t: 0.88, pos: [rx * 0.85, -0.95, 0.1], rot: [0.14, -0.35, 0], scale: 0.92 },
        { t: 0.95, pos: [rx, mobileY - 0.08, 0.35], rot: [0.12, 0.0, 0], scale: 1.1 },
        { t: 1.0, pos: [rx, mobileY - 0.08, 0.35], rot: [0.12, 0.0, 0], scale: 1.1 },
      ]);
      applyGroup(crownRef, crownKF, 0.06, 5.1, t * 0.25);

      // Mechanical animations driven directly by chapter scroll position
      // Dumbbell opens cleanly across Chapter 2 (p = 0.19 .. 0.31)
      const ch2Explode =
        smoothstep(0.18, 0.24, p) * (1 - smoothstep(0.28, 0.34, p)) * 0.92;
      // Kettlebell gently vents core near end of Ch 1
      const ch1Explode = smoothstep(0.06, 0.13, p) * (1 - smoothstep(0.14, 0.2, p)) * 0.35;
      // Synapse core unfolds rings in Ch 5
      const ch5Explode = smoothstep(0.73, 0.79, p) * (1 - smoothstep(0.84, 0.89, p)) * 0.55;
      // Barbell plate loading progress across Ch 3 (p = 0.35 -> 0.48)
      const ch3Load = smoothstep(0.35, 0.48, p);

      stageStore.state.modelExplode.kettlebell = explodeOverride ? 0.95 : ch1Explode;
      stageStore.state.modelExplode.dumbbell = explodeOverride ? 1.0 : ch2Explode;
      stageStore.state.modelExplode.barbell = explodeOverride ? 0.85 : 0;
      stageStore.state.modelExplode.turbine = explodeOverride ? 0.95 : 0;
      stageStore.state.modelExplode.synapse = explodeOverride ? 0.95 : ch5Explode;
      stageStore.state.modelExplode.crown = explodeOverride ? 0.95 : 0;
      stageStore.state.barbellLoadProgress = p < 0.34 ? 0.3 : p > 0.53 ? 1 : ch3Load;
    }

    // =========================================================================
    // ROUTE 2: INTERACTIVE 3D ARSENAL INSPECTOR ("/arsenal")
    // =========================================================================
    else if (route === "/arsenal") {
      const targetPos: [number, number, number] = [rx * 0.65, mobileY, 0.45];
      const hiddenPos: [number, number, number] = [0, -5, -6];

      const isTarget = (id: ModelId) => inspectedId === id;
      const exp = explodeOverride ? 0.95 : 0;

      applyGroup(
        kettleRef,
        isTarget("kettlebell")
          ? { t: 0, pos: targetPos, rot: [0.1, -0.3, 0], scale: 1.25 }
          : { t: 0, pos: hiddenPos, rot: [0, 0, 0], scale: 0.001 },
        0.05,
        0.2,
        0
      );
      applyGroup(
        dumbbellRef,
        isTarget("dumbbell")
          ? { t: 0, pos: targetPos, rot: [0.25, 0.5, -0.18], scale: 1.22 }
          : { t: 0, pos: hiddenPos, rot: [0, 0, 0], scale: 0.001 },
        0.05,
        1.1,
        0
      );
      applyGroup(
        barbellRef,
        isTarget("barbell")
          ? { t: 0, pos: targetPos, rot: [0.2, -0.48, 0.16], scale: 1.05 }
          : { t: 0, pos: hiddenPos, rot: [0, 0, 0], scale: 0.001 },
        0.04,
        2.0,
        0
      );
      applyGroup(
        turbineRef,
        isTarget("turbine")
          ? { t: 0, pos: targetPos, rot: [0.12, 0.35, 0], scale: 1.18 }
          : { t: 0, pos: hiddenPos, rot: [0, 0, 0], scale: 0.001 },
        0.05,
        2.8,
        0
      );
      applyGroup(
        synapseRef,
        isTarget("synapse")
          ? { t: 0, pos: targetPos, rot: [0.12, -0.25, 0], scale: 1.2 }
          : { t: 0, pos: hiddenPos, rot: [0, 0, 0], scale: 0.001 },
        0.06,
        3.6,
        0
      );
      applyGroup(
        crownRef,
        isTarget("crown")
          ? { t: 0, pos: targetPos, rot: [0.14, 0, 0], scale: 1.24 }
          : { t: 0, pos: hiddenPos, rot: [0, 0, 0], scale: 0.001 },
        0.05,
        4.4,
        t * 0.25
      );

      stageStore.state.modelExplode = {
        kettlebell: exp,
        dumbbell: exp,
        barbell: exp,
        turbine: exp,
        synapse: exp,
        crown: exp,
      };
      stageStore.state.barbellLoadProgress = 1;
    }

    // =========================================================================
    // ROUTE 3: THE ARENA ("/arena") — Tactical Multi-Artifact Formation
    // =========================================================================
    else if (route === "/arena") {
      applyGroup(
        kettleRef,
        { t: 0, pos: [-2.6, 1.5, -2.5], rot: [0.15, 0.4, 0], scale: 0.56 },
        0.1,
        0,
        t * 0.2
      );
      applyGroup(
        dumbbellRef,
        { t: 0, pos: [2.5, 1.65, -2.6], rot: [0.3, -0.5, 0.2], scale: 0.58 },
        0.1,
        1.4,
        -t * 0.18
      );
      applyGroup(
        barbellRef,
        { t: 0, pos: [0, -1.55, -2.2], rot: [0.22, -0.2, 0.08], scale: 0.72 },
        0.06,
        2.1,
        Math.sin(t * 0.3) * 0.12
      );
      applyGroup(
        turbineRef,
        { t: 0, pos: [rx + 0.6, -0.1, -1.4], rot: [0.12, -0.45, 0], scale: 0.74 },
        0.09,
        3.2,
        0
      );
      applyGroup(
        synapseRef,
        { t: 0, pos: [lx - 0.6, -0.05, -1.4], rot: [0.14, 0.42, 0], scale: 0.74 },
        0.1,
        4.1,
        0
      );
      applyGroup(
        crownRef,
        { t: 0, pos: [0, 1.8, -3.5], rot: [0.12, 0, 0], scale: 0.5 },
        0.08,
        5.0,
        t * 0.3
      );
      stageStore.state.modelExplode = {
        kettlebell: 0,
        dumbbell: 0,
        barbell: 0,
        turbine: 0,
        synapse: 0,
        crown: 0,
      };
      stageStore.state.barbellLoadProgress = 1;
    }

    // =========================================================================
    // ROUTE 4: INITIATION ("/initiate") — Crown + Selected Class Artifact
    // =========================================================================
    else if (route === "/initiate") {
      const cls = GYM_CLASSES.find((c) => c.id === selectedClassId) ?? GYM_CLASSES[3];
      const classArt = cls.artifactId;
      const hidden: Keyframe = { t: 0, pos: [0, -5, -6], rot: [0, 0, 0], scale: 0.001 };

      applyGroup(
        crownRef,
        { t: 0, pos: [rx, mobileY - 0.08, 0.35], rot: [0.12, 0, 0], scale: 1.08 },
        0.06,
        0.5,
        t * 0.32
      );
      applyGroup(
        kettleRef,
        classArt === "kettlebell"
          ? { t: 0, pos: [rx - 1.5, 1.05, -1.6], rot: [0.15, 0.35, 0], scale: 0.64 }
          : hidden,
        0.09,
        1.1,
        t * 0.25
      );
      applyGroup(
        dumbbellRef,
        classArt === "dumbbell"
          ? { t: 0, pos: [rx - 1.5, 1.05, -1.6], rot: [0.28, 0.45, -0.2], scale: 0.62 }
          : hidden,
        0.09,
        1.8,
        t * 0.2
      );
      applyGroup(
        barbellRef,
        classArt === "barbell"
          ? { t: 0, pos: [rx - 1.25, 1.25, -1.8], rot: [0.22, -0.42, 0.25], scale: 0.56 }
          : hidden,
        0.08,
        2.3,
        0
      );
      applyGroup(
        turbineRef,
        classArt === "turbine"
          ? { t: 0, pos: [rx - 1.4, 1.1, -1.6], rot: [0.15, -0.4, 0], scale: 0.65 }
          : hidden,
        0.09,
        3.1,
        0
      );
      applyGroup(
        synapseRef,
        classArt === "synapse"
          ? { t: 0, pos: [rx - 1.4, 1.1, -1.6], rot: [0.12, -0.3, 0], scale: 0.66 }
          : hidden,
        0.09,
        4.0,
        0
      );
      stageStore.state.modelExplode = {
        kettlebell: 0,
        dumbbell: 0,
        barbell: 0,
        turbine: 0,
        synapse: 0.25,
        crown: 0.15,
      };
      stageStore.state.barbellLoadProgress = 1;
    }
  });

  return (
    <>
      <AmbientDebris />

      {route === "/arsenal" && (
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          minDistance={3.2}
          maxDistance={9.5}
          target={[viewport.width < 6.4 ? 0 : Math.min(viewport.width * 0.22, 2.25) * 0.65, 0, 0.45]}
          dampingFactor={0.07}
          enableDamping
        />
      )}

      <group ref={kettleRef} visible={false}>
        <KettlebellModel />
      </group>

      <group ref={dumbbellRef} visible={false}>
        <DumbbellModel />
      </group>

      <group ref={barbellRef} visible={false}>
        <BarbellModel loadTier={barbellTier} />
      </group>

      <group ref={turbineRef} visible={false}>
        <TurbineModel />
      </group>

      <group ref={synapseRef} visible={false}>
        <SynapseCoreModel />
      </group>

      <group ref={crownRef} visible={false}>
        <CrownMonolithModel />
      </group>
    </>
  );
}
