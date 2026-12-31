"use client";

import * as THREE from "three";

interface MaterialBundle {
  obsidian: THREE.MeshPhysicalMaterial;
  obsidianMatte: THREE.MeshPhysicalMaterial;
  titanium: THREE.MeshPhysicalMaterial;
  chrome: THREE.MeshPhysicalMaterial;
  bronze: THREE.MeshPhysicalMaterial;
  knurlSteel: THREE.MeshPhysicalMaterial;
  carbon: THREE.MeshPhysicalMaterial;
  emberCore: THREE.MeshStandardMaterial;
  goldEmissive: THREE.MeshStandardMaterial;
  sapphireGlass: THREE.MeshPhysicalMaterial;
  calibrationRingTex: THREE.CanvasTexture;
}

let cachedBundle: MaterialBundle | null = null;

function createKnurlTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#4a4a4a";
  ctx.fillRect(0, 0, size, size);

  const step = 16;
  for (let y = -size; y < size * 2; y += step) {
    for (let x = -size; x < size * 2; x += step) {
      ctx.fillStyle = "#d8d8d8";
      ctx.beginPath();
      ctx.moveTo(x, y - step * 0.36);
      ctx.lineTo(x + step * 0.36, y);
      ctx.lineTo(x, y + step * 0.36);
      ctx.lineTo(x - step * 0.36, y);
      ctx.closePath();
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 2.5);
  tex.anisotropy = 4;
  return tex;
}

function createBrushedMetalTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#888888";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 650; i++) {
    const y = Math.random() * size;
    const alpha = 0.06 + Math.random() * 0.14;
    const bright = Math.random() > 0.5 ? 230 : 40;
    ctx.strokeStyle = `rgba(${bright},${bright},${bright},${alpha})`;
    ctx.lineWidth = 0.7 + Math.random() * 1.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y + (Math.random() - 0.5) * 3);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createCarbonTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#141211";
  ctx.fillRect(0, 0, size, size);

  const cell = 16;
  for (let y = 0; y < size; y += cell) {
    for (let x = 0; x < size; x += cell) {
      const shift = ((x + y) / cell) % 2 === 0;
      const grad = ctx.createLinearGradient(x, y, x + cell, y + cell);
      if (shift) {
        grad.addColorStop(0, "#35302c");
        grad.addColorStop(1, "#110f0e");
      } else {
        grad.addColorStop(0, "#110f0e");
        grad.addColorStop(1, "#2b2724");
      }
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, cell - 1, cell - 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function createCalibrationRingTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = "#151210";
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = "rgba(218, 170, 110, 0.72)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, 212, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(232, 223, 213, 0.25)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 174, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 72; i++) {
    const angle = (i / 72) * Math.PI * 2;
    const major = i % 6 === 0;
    const r1 = major ? 182 : 194;
    const r2 = 206;
    ctx.strokeStyle = major
      ? "rgba(229, 190, 141, 0.85)"
      : "rgba(229, 190, 141, 0.28)";
    ctx.lineWidth = major ? 2.5 : 1;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
    ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
    ctx.stroke();
  }

  ctx.fillStyle = "rgba(232, 223, 213, 0.75)";
  ctx.font = "600 18px monospace";
  ctx.textAlign = "center";
  ctx.fillText("KRONOS // CALIBRATED", cx, cy - 118);
  ctx.fillStyle = "rgba(212, 163, 115, 0.9)";
  ctx.font = "600 15px monospace";
  ctx.fillText("SPEC-01 · 215K PSI", cx, cy + 132);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function getStudioMaterials(): MaterialBundle {
  if (cachedBundle) return cachedBundle;

  const knurlTex = createKnurlTexture();
  const brushedTex = createBrushedMetalTexture();
  const carbonTex = createCarbonTexture();
  const calibrationRingTex = createCalibrationRingTexture();

  cachedBundle = {
    obsidian: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#141110"),
      metalness: 0.74,
      roughness: 0.28,
      roughnessMap: brushedTex,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
    }),
    obsidianMatte: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#110e0d"),
      metalness: 0.35,
      roughness: 0.58,
      bumpMap: brushedTex,
      bumpScale: 0.004,
      clearcoat: 0.15,
      clearcoatRoughness: 0.45,
    }),
    titanium: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#68635e"),
      metalness: 0.95,
      roughness: 0.24,
      roughnessMap: brushedTex,
      bumpMap: brushedTex,
      bumpScale: 0.005,
      clearcoat: 0.25,
      clearcoatRoughness: 0.2,
    }),
    chrome: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#d9d4cd"),
      metalness: 0.98,
      roughness: 0.14,
      clearcoat: 0.3,
    }),
    bronze: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#cf9b61"),
      metalness: 0.94,
      roughness: 0.22,
      roughnessMap: brushedTex,
      clearcoat: 0.38,
      clearcoatRoughness: 0.18,
    }),
    knurlSteel: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#2f2b28"),
      metalness: 0.92,
      roughness: 0.36,
      bumpMap: knurlTex,
      bumpScale: 0.022,
    }),
    carbon: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1b1715"),
      map: carbonTex,
      bumpMap: carbonTex,
      bumpScale: 0.012,
      metalness: 0.42,
      roughness: 0.38,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
    }),
    emberCore: new THREE.MeshStandardMaterial({
      color: new THREE.Color("#ff6b3d"),
      emissive: new THREE.Color("#ff4c1e"),
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.1,
      toneMapped: false,
    }),
    goldEmissive: new THREE.MeshStandardMaterial({
      color: new THREE.Color("#f0c188"),
      emissive: new THREE.Color("#d98b44"),
      emissiveIntensity: 1.55,
      roughness: 0.2,
      toneMapped: false,
    }),
    sapphireGlass: new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#cbb59d"),
      metalness: 0.15,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.2,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    }),
    calibrationRingTex,
  };

  return cachedBundle;
}
