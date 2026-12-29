import * as THREE from 'three';

export const NEON_BRAND_DOMAIN = 'floworkos.com';
export const NEON_CTA_HEADLINE = 'PLEASE LIKE, COMMENT & SUBSCRIBE';

export interface NeonPlankPlacement {
  x: number;
  z: number;
  rotY: number;
}

export interface NeonPlanksSpec {
  domainText: string;
  ctaHeadline: string;
  channelText: string;
  leftPlank: NeonPlankPlacement;
  rightPlank: NeonPlankPlacement;
}

/**
 * Pure helper returning normalized display copy for both mandatory 3D neon planks.
 */
export function normalizeNeonChannelName(raw?: string): string {
  const trimmed = (raw ?? '').trim();
  const safe = trimmed.length > 0 ? trimmed : 'FLOW KIDS TV';
  return safe.toUpperCase().slice(0, 32);
}

/**
 * Pure helper computing balanced opposite-flank arena coordinates scaled safely to any map size.
 */
export function computeNeonPlanksLayout(terrainSize: number): {
  leftPlank: NeonPlankPlacement;
  rightPlank: NeonPlankPlacement;
} {
  const half = Math.max(24, terrainSize / 2);
  const spreadX = Math.min(20, Math.max(11, half * 0.34));
  const depthZ = -Math.min(24, Math.max(12, half * 0.38));
  return {
    leftPlank: { x: -spreadX, z: depthZ, rotY: 0.38 },
    rightPlank: { x: spreadX, z: depthZ, rotY: -0.38 },
  };
}

export function buildNeonPlanksSpec(terrainSize: number, channelName?: string): NeonPlanksSpec {
  const layout = computeNeonPlanksLayout(terrainSize);
  return {
    domainText: NEON_BRAND_DOMAIN,
    ctaHeadline: NEON_CTA_HEADLINE,
    channelText: normalizeNeonChannelName(channelName),
    leftPlank: layout.leftPlank,
    rightPlank: layout.rightPlank,
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function fitFontSize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  startPx: number,
  minPx: number,
  weight = '900',
): number {
  let px = startPx;
  while (px > minPx) {
    ctx.font = `${weight} ${px}px "Arial Black", "Segoe UI", system-ui, sans-serif`;
    if (ctx.measureText(text).width <= maxWidth) return px;
    px -= 2;
  }
  return minPx;
}

function paintNeonDomainCanvas(canvas: HTMLCanvasElement): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#071324');
  bg.addColorStop(0.5, '#040914');
  bg.addColorStop(1, '#081a2f');
  drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 30);
  ctx.fillStyle = bg;
  ctx.fill();

  ctx.save();
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 24);
  ctx.clip();
  ctx.fillStyle = 'rgba(0, 240, 255, 0.04)';
  for (let y = 14; y < h - 14; y += 8) {
    ctx.fillRect(14, y, w - 28, 2);
  }
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, 18, 18, w - 36, h - 36, 22);
  ctx.strokeStyle = '#00e5ff';
  ctx.lineWidth = 10;
  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 28;
  ctx.stroke();

  ctx.strokeStyle = '#d8ffff';
  ctx.lineWidth = 3.5;
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.restore();

  const corners = [
    [42, 42],
    [w - 42, 42],
    [42, h - 42],
    [w - 42, h - 42],
  ];
  for (const [cx, cy] of corners) {
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fillStyle = '#38bdf8';
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = 14;
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  const text = NEON_BRAND_DOMAIN;
  const px = fitFontSize(ctx, text, w - 130, 120, 48, '900');
  ctx.font = `900 ${px}px "Arial Black", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.save();
  ctx.shadowColor = '#00e5ff';
  ctx.shadowBlur = 38;
  ctx.fillStyle = '#22d3ee';
  ctx.fillText(text, w / 2, h / 2 + 2);
  ctx.shadowColor = '#0284c7';
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#67e8f9';
  ctx.fillText(text, w / 2, h / 2 + 2);
  ctx.shadowBlur = 4;
  ctx.fillStyle = '#f0fdff';
  ctx.fillText(text, w / 2, h / 2 + 2);
  ctx.restore();
}

function paintNeonCtaCanvas(canvas: HTMLCanvasElement, channelName: string): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const ch = normalizeNeonChannelName(channelName);

  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#1e0826');
  bg.addColorStop(0.5, '#0b0614');
  bg.addColorStop(1, '#220b1f');
  drawRoundedRect(ctx, 8, 8, w - 16, h - 16, 30);
  ctx.fillStyle = bg;
  ctx.fill();

  ctx.save();
  drawRoundedRect(ctx, 14, 14, w - 28, h - 28, 24);
  ctx.clip();
  ctx.fillStyle = 'rgba(255, 43, 214, 0.04)';
  for (let y = 14; y < h - 14; y += 8) {
    ctx.fillRect(14, y, w - 28, 2);
  }
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, 18, 18, w - 36, h - 36, 22);
  ctx.strokeStyle = '#ff2bd6';
  ctx.lineWidth = 10;
  ctx.shadowColor = '#ff2bd6';
  ctx.shadowBlur = 28;
  ctx.stroke();
  ctx.strokeStyle = '#ffd9f9';
  ctx.lineWidth = 3.5;
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.restore();

  const topLine = NEON_CTA_HEADLINE;
  const topPx = fitFontSize(ctx, topLine, w - 136, 46, 24, '900');
  ctx.font = `900 ${topPx}px "Arial Black", "Segoe UI", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.save();
  ctx.shadowColor = '#ff2bd6';
  ctx.shadowBlur = 26;
  ctx.fillStyle = '#f472b6';
  ctx.fillText(topLine, w / 2, h * 0.36);
  ctx.shadowBlur = 6;
  ctx.fillStyle = '#fff5fb';
  ctx.fillText(topLine, w / 2, h * 0.36);
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#f59e0b';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.moveTo(96, h * 0.53);
  ctx.lineTo(w - 96, h * 0.53);
  ctx.stroke();
  ctx.restore();

  const chPx = fitFontSize(ctx, ch, w - 120, 80, 32, '900');
  ctx.font = `900 ${chPx}px "Arial Black", "Segoe UI", system-ui, sans-serif`;
  ctx.save();
  ctx.shadowColor = '#f59e0b';
  ctx.shadowBlur = 32;
  ctx.fillStyle = '#fbbf24';
  ctx.fillText(ch, w / 2, h * 0.74);
  ctx.shadowBlur = 6;
  ctx.fillStyle = '#fffbeb';
  ctx.fillText(ch, w / 2, h * 0.74);
  ctx.restore();
}

export interface NeonPlanksRig {
  group: THREE.Group;
  domainPlank: THREE.Group;
  ctaPlank: THREE.Group;
  domainGlowMat: THREE.MeshBasicMaterial;
  ctaGlowMat: THREE.MeshBasicMaterial;
  ctaCanvas: HTMLCanvasElement;
  ctaTexture: THREE.CanvasTexture;
  lastChannelText: string;
  updateChannelName: (rawName?: string) => void;
  updatePlacement: (terrainSize: number, getGroundY: (x: number, z: number) => number) => void;
  updatePulse: (elapsed: number) => void;
  dispose: () => void;
}

const BOARD_W = 16.5;
const BOARD_H = 4.6;
const POLE_H = 5.4;

function buildBillboardFrame(
  texture: THREE.CanvasTexture,
  rimColor: string,
): { group: THREE.Group; glowMat: THREE.MeshBasicMaterial } {
  const group = new THREE.Group();

  const poleMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.75,
    roughness: 0.35,
  });
  const baseMat = new THREE.MeshStandardMaterial({
    color: '#0f172a',
    metalness: 0.4,
    roughness: 0.7,
  });

  const poleOffsetX = BOARD_W * 0.34;
  for (const sx of [-poleOffsetX, poleOffsetX]) {
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.3, POLE_H + 2.2, 10),
      poleMat,
    );
    pole.position.set(sx, (POLE_H - 1.8) * 0.5 + 0.6, 0);
    pole.castShadow = true;
    group.add(pole);

    const footing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.68, 0.75, 10),
      baseMat,
    );
    footing.position.set(sx, 0.15, 0);
    group.add(footing);
  }

  const truss = new THREE.Mesh(
    new THREE.BoxGeometry(BOARD_W * 0.78, 0.32, 0.38),
    poleMat,
  );
  truss.position.set(0, POLE_H + BOARD_H * 0.25, 0);
  group.add(truss);

  const boardCenterY = POLE_H + BOARD_H * 0.5 - 0.15;
  const casing = new THREE.Mesh(
    new THREE.BoxGeometry(BOARD_W + 0.42, BOARD_H + 0.42, 0.46),
    new THREE.MeshStandardMaterial({
      color: '#090d16',
      metalness: 0.65,
      roughness: 0.28,
    }),
  );
  casing.position.set(0, boardCenterY, 0);
  group.add(casing);

  const faceMat = new THREE.MeshBasicMaterial({
    map: texture,
    toneMapped: false,
  });
  const frontFace = new THREE.Mesh(new THREE.PlaneGeometry(BOARD_W, BOARD_H), faceMat);
  frontFace.position.set(0, boardCenterY, 0.25);
  group.add(frontFace);

  const backFace = new THREE.Mesh(new THREE.PlaneGeometry(BOARD_W, BOARD_H), faceMat);
  backFace.position.set(0, boardCenterY, -0.25);
  backFace.rotation.y = Math.PI;
  group.add(backFace);

  const glowMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(rimColor),
    transparent: true,
    opacity: 0.96,
    toneMapped: false,
  });
  const barThick = 0.16;
  const topBar = new THREE.Mesh(new THREE.BoxGeometry(BOARD_W + 0.64, barThick, 0.58), glowMat);
  topBar.position.set(0, boardCenterY + BOARD_H * 0.5 + 0.26, 0);
  const botBar = new THREE.Mesh(new THREE.BoxGeometry(BOARD_W + 0.64, barThick, 0.58), glowMat);
  botBar.position.set(0, boardCenterY - BOARD_H * 0.5 - 0.26, 0);
  const leftBar = new THREE.Mesh(new THREE.BoxGeometry(barThick, BOARD_H + 0.64, 0.58), glowMat);
  leftBar.position.set(-(BOARD_W * 0.5 + 0.26), boardCenterY, 0);
  const rightBar = new THREE.Mesh(new THREE.BoxGeometry(barThick, BOARD_H + 0.64, 0.58), glowMat);
  rightBar.position.set(BOARD_W * 0.5 + 0.26, boardCenterY, 0);
  group.add(topBar, botBar, leftBar, rightBar);

  return { group, glowMat };
}

/**
 * Builds the two mandatory glowing 3D neon billboard planks mounted on every map:
 *   1. "floworkos.com" (cyan/blue neon glow)
 *   2. "PLEASE LIKE, COMMENT & SUBSCRIBE" + customizable channel name (magenta/gold neon glow)
 */
export function createNeonPlanksRig(initialChannelName?: string): NeonPlanksRig {
  const group = new THREE.Group();
  group.name = 'mandatory_neon_planks';

  const domainCanvas = document.createElement('canvas');
  domainCanvas.width = 1024;
  domainCanvas.height = 288;
  paintNeonDomainCanvas(domainCanvas);
  const domainTex = new THREE.CanvasTexture(domainCanvas);
  domainTex.colorSpace = THREE.SRGBColorSpace;
  domainTex.anisotropy = 4;

  const ctaCanvas = document.createElement('canvas');
  ctaCanvas.width = 1024;
  ctaCanvas.height = 288;
  const startChannel = normalizeNeonChannelName(initialChannelName);
  paintNeonCtaCanvas(ctaCanvas, startChannel);
  const ctaTexture = new THREE.CanvasTexture(ctaCanvas);
  ctaTexture.colorSpace = THREE.SRGBColorSpace;
  ctaTexture.anisotropy = 4;

  const left = buildBillboardFrame(domainTex, '#00e5ff');
  left.group.name = 'neon_plank_floworkos';
  const right = buildBillboardFrame(ctaTexture, '#ff2bd6');
  right.group.name = 'neon_plank_cta';

  group.add(left.group, right.group);

  let lastChannelText = startChannel;

  const updateChannelName = (rawName?: string) => {
    const next = normalizeNeonChannelName(rawName);
    if (next === lastChannelText) return;
    lastChannelText = next;
    paintNeonCtaCanvas(ctaCanvas, next);
    ctaTexture.needsUpdate = true;
  };

  const updatePlacement = (terrainSize: number, getGroundY: (x: number, z: number) => number) => {
    const { leftPlank, rightPlank } = computeNeonPlanksLayout(terrainSize);
    left.group.position.set(leftPlank.x, getGroundY(leftPlank.x, leftPlank.z), leftPlank.z);
    left.group.rotation.y = leftPlank.rotY;

    right.group.position.set(rightPlank.x, getGroundY(rightPlank.x, rightPlank.z), rightPlank.z);
    right.group.rotation.y = rightPlank.rotY;
  };

  const updatePulse = (elapsed: number) => {
    left.glowMat.opacity = 0.86 + Math.sin(elapsed * 3.1) * 0.14;
    right.glowMat.opacity = 0.86 + Math.sin(elapsed * 3.1 + 1.4) * 0.14;
  };

  const dispose = () => {
    domainTex.dispose();
    ctaTexture.dispose();
    group.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
      const mat = m.material;
      if (Array.isArray(mat)) {
        mat.forEach((mm) => mm.dispose());
      } else if (mat) {
        mat.dispose();
      }
    });
  };

  return {
    group,
    domainPlank: left.group,
    ctaPlank: right.group,
    domainGlowMat: left.glowMat,
    ctaGlowMat: right.glowMat,
    ctaCanvas,
    ctaTexture,
    get lastChannelText() {
      return lastChannelText;
    },
    updateChannelName,
    updatePlacement,
    updatePulse,
    dispose,
  };
}
