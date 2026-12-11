import * as THREE from 'three';
import type { ProfileColor } from './types';

/** Canvas-based hatch texture for cut faces (engineering drawing style) */
function makeHatchTexture(size = 128): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#c0c0c0'; // cut aluminium face — always silver
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#888888';
  ctx.lineWidth = 1;
  const step = 10;
  for (let i = -size; i < size * 2; i += step) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + size, size); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function buildMaterials(color: ProfileColor) {
  const hatch = makeHatchTexture();

  /* Profile side colors per preset */
  const sideColors: Record<ProfileColor, number> = {
    silver:    0xd4d4d4,
    white:     0xf5f5f5,
    anthracite:0x3a3a3a,
    wood:      0x8b5e3c,
  };
  const sideColor = sideColors[color];

  /* Aluminium */
  const aluCap = new THREE.MeshStandardMaterial({
    map: hatch, roughness: 0.6, metalness: 0.3, side: THREE.FrontSide,
  });
  const aluSide = new THREE.MeshStandardMaterial({
    color: sideColor, roughness: 0.35, metalness: 0.65,
  });

  /* Polyamide thermal break */
  const polyamideCap = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9, metalness: 0 });
  const polyamideSide = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.9, metalness: 0 });

  /* Foam */
  const foamCap = new THREE.MeshStandardMaterial({ color: 0xffd580, roughness: 1, metalness: 0 });
  const foamSide = new THREE.MeshStandardMaterial({ color: 0xffcc44, roughness: 1, metalness: 0 });

  /* EPDM seal */
  const sealCap = new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 1, metalness: 0 });
  const sealSide = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 1, metalness: 0 });

  /* Glass - transparent */
  const glassFace = new THREE.MeshPhysicalMaterial({
    color: 0xaad4c0, roughness: 0, metalness: 0,
    transmission: 0.9, transparent: true, opacity: 0.22,
    depthWrite: false, side: THREE.DoubleSide,
  });
  const glassEdge = new THREE.MeshStandardMaterial({
    color: 0x5faa80, roughness: 0.1, metalness: 0,
    transparent: true, opacity: 0.55, depthWrite: false,
  });

  /* Spacer (distansion ramka) */
  const spacerCap = new THREE.MeshStandardMaterial({ color: 0xb0b0b0, roughness: 0.5, metalness: 0.5 });
  const spacerSide = new THREE.MeshStandardMaterial({ color: 0x999999, roughness: 0.5, metalness: 0.5 });

  /* Sealant / butyl */
  const sealantCap = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.9, metalness: 0 });
  const sealantSide = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.9, metalness: 0 });

  return {
    aluCap, aluSide,
    polyamideCap, polyamideSide,
    foamCap, foamSide,
    sealCap, sealSide,
    glassFace, glassEdge,
    spacerCap, spacerSide,
    sealantCap, sealantSide,

    updateColor(newColor: ProfileColor) {
      const c = sideColors[newColor];
      aluSide.color.setHex(c);
      aluSide.needsUpdate = true;
    },

    setXRay(on: boolean) {
      const aluOpacity = on ? 0.12 : 1;
      [aluCap, aluSide].forEach(m => {
        m.transparent = on;
        m.opacity = aluOpacity;
        m.depthWrite = !on;
        m.needsUpdate = true;
      });
    },

    dispose() {
      [aluCap, aluSide, polyamideCap, polyamideSide,
       foamCap, foamSide, sealCap, sealSide,
       glassFace, glassEdge, spacerCap, spacerSide,
       sealantCap, sealantSide].forEach(m => m.dispose());
      hatch.dispose();
    },
  };
}

export type Materials = ReturnType<typeof buildMaterials>;
