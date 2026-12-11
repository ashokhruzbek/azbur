import * as THREE from 'three';
import type { Materials } from './materials';

/** Scale: 1 mm = 0.01 THREE units */
const S = 0.01;

/** Build a THREE.Shape from rect [u0,u1] x [v0,v1] with optional rectangular holes */
function rectShape(
  u0: number, u1: number, v0: number, v1: number,
  holes: [number, number, number, number][] = []
): THREE.Shape {
  const sh = new THREE.Shape();
  // x=v, y=u as spec says
  sh.moveTo(v0 * S, u0 * S);
  sh.lineTo(v1 * S, u0 * S);
  sh.lineTo(v1 * S, u1 * S);
  sh.lineTo(v0 * S, u1 * S);
  sh.closePath();
  for (const [hu0, hu1, hv0, hv1] of holes) {
    const h = new THREE.Path();
    h.moveTo(hv0 * S, hu0 * S);
    h.lineTo(hv1 * S, hu0 * S);
    h.lineTo(hv1 * S, hu1 * S);
    h.lineTo(hv0 * S, hu1 * S);
    h.closePath();
    sh.holes.push(h);
  }
  return sh;
}

/** Rounded rect shape for seals */
function roundedRectShape(u0: number, u1: number, v0: number, v1: number, r: number): THREE.Shape {
  const sh = new THREE.Shape();
  const uscale = S, vscale = S;
  const x0 = v0 * vscale, x1 = v1 * vscale;
  const y0 = u0 * uscale, y1 = u1 * uscale;
  const rr = r * S;
  sh.moveTo(x0 + rr, y0);
  sh.lineTo(x1 - rr, y0);
  sh.quadraticCurveTo(x1, y0, x1, y0 + rr);
  sh.lineTo(x1, y1 - rr);
  sh.quadraticCurveTo(x1, y1, x1 - rr, y1);
  sh.lineTo(x0 + rr, y1);
  sh.quadraticCurveTo(x0, y1, x0, y1 - rr);
  sh.lineTo(x0, y0 + rr);
  sh.quadraticCurveTo(x0, y0, x0 + rr, y0);
  sh.closePath();
  return sh;
}

/** I-shape for polyamide thermal break: wider at ends, narrow at middle */
function thermalBreakShape(uStart: number, uEnd: number, v0: number, v1: number): THREE.Shape {
  // flanges at u start and end, web in middle
  const flangeH = 2.5 * S, webThin = 1.5 * S;
  const uc = ((uStart + uEnd) / 2) * S;
  const us = uStart * S, ue = uEnd * S;
  const vl = v0 * S, vr = v1 * S;
  const vcl = (v0 + flangeH) * S, vcr = (v1 - flangeH) * S;

  const sh = new THREE.Shape();
  sh.moveTo(vl, us);
  sh.lineTo(vr, us);
  sh.lineTo(vr, us + flangeH * S);
  sh.lineTo(vcr, us + flangeH * S);
  sh.lineTo(vcr, ue - flangeH * S);
  sh.lineTo(vr, ue - flangeH * S);
  sh.lineTo(vr, ue);
  sh.lineTo(vl, ue);
  sh.lineTo(vl, ue - flangeH * S);
  sh.lineTo(vcl, ue - flangeH * S);
  sh.lineTo(vcl, us + flangeH * S);
  sh.lineTo(vl, us + flangeH * S);
  sh.closePath();
  return sh;
}

/** Create mesh from shape + extrude depth, with [cap, side] materials */
function extruded(
  shape: THREE.Shape,
  depth: number,
  capMat: THREE.Material,
  sideMat: THREE.Material
): THREE.Mesh {
  const geo = new THREE.ExtrudeGeometry(shape, { depth: depth * S, steps: 1, bevelEnabled: false });
  const mesh = new THREE.Mesh(geo, [capMat, sideMat]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Window height (mm) — extrude depth */
const WIN_H = 900;
const WIN_W = 700; // used for glass width positioning

export function buildWindowGeometry(mat: Materials): {
  group: THREE.Group;
  glassMeshes: THREE.Mesh[];
  parts: Record<string, THREE.Mesh | THREE.Group>;
} {
  const group = new THREE.Group();
  const parts: Record<string, THREE.Mesh | THREE.Group> = {};

  // ─── FRAME outer aluminium ───────────────────────────────────
  const frameOuterAlu = extruded(
    rectShape(0, 26, 0, 50, [[2, 24, 2, 22], [2, 24, 24, 48]]),
    WIN_H, mat.aluCap, mat.aluSide
  );
  frameOuterAlu.name = 'frame_alu_outer';

  // ─── FRAME inner aluminium ────────────────────────────────────
  const frameInnerAlu = extruded(
    rectShape(38, 64, 0, 50, [[40, 62, 2, 22], [40, 62, 24, 48]]),
    WIN_H, mat.aluCap, mat.aluSide
  );
  frameInnerAlu.name = 'frame_alu_inner';

  const frameAlu = new THREE.Group();
  frameAlu.add(frameOuterAlu, frameInnerAlu);
  parts['frame_alu'] = frameAlu;

  // ─── FRAME thermal breaks (polyamide) ────────────────────────
  const frameThermal1 = extruded(thermalBreakShape(26, 38, 5, 11), WIN_H, mat.polyamideCap, mat.polyamideSide);
  const frameThermal2 = extruded(thermalBreakShape(26, 38, 39, 45), WIN_H, mat.polyamideCap, mat.polyamideSide);
  const frameThermal = new THREE.Group();
  frameThermal.add(frameThermal1, frameThermal2);
  parts['thermal'] = frameThermal;

  // ─── FRAME insulation foam ────────────────────────────────────
  const frameFoam = extruded(rectShape(27, 37, 12, 38), WIN_H, mat.foamCap, mat.foamSide);
  parts['foam'] = frameFoam;

  // ─── SEALS between frame and sash ─────────────────────────────
  const seal1 = extruded(roundedRectShape(3, 9, 50, 56, 1.5), WIN_H, mat.sealCap, mat.sealSide);
  const seal2 = extruded(roundedRectShape(28, 36, 50, 56, 1.5), WIN_H, mat.sealCap, mat.sealSide);
  const seal3 = extruded(roundedRectShape(55, 61, 50, 56, 1.5), WIN_H, mat.sealCap, mat.sealSide);
  const seals = new THREE.Group();
  seals.add(seal1, seal2, seal3);
  parts['seal'] = seals;

  // ─── SASH outer aluminium ─────────────────────────────────────
  const sashOuterBody = extruded(
    rectShape(2, 26, 54, 80, [[4, 24, 56, 78]]),
    WIN_H, mat.aluCap, mat.aluSide
  );
  const sashOuterLip = extruded(
    rectShape(2, 10, 80, 98, [[4, 8, 82, 96]]),
    WIN_H, mat.aluCap, mat.aluSide
  );
  // ─── SASH inner aluminium ─────────────────────────────────────
  const sashInnerAlu = extruded(
    rectShape(38, 64, 54, 80, [[40, 62, 56, 78]]),
    WIN_H, mat.aluCap, mat.aluSide
  );
  const sashAlu = new THREE.Group();
  sashAlu.add(sashOuterBody, sashOuterLip, sashInnerAlu);
  parts['sash_alu'] = sashAlu;

  // ─── SASH thermal breaks ──────────────────────────────────────
  const sashT1 = extruded(thermalBreakShape(26, 38, 57, 62), WIN_H, mat.polyamideCap, mat.polyamideSide);
  const sashT2 = extruded(thermalBreakShape(26, 38, 72, 77), WIN_H, mat.polyamideCap, mat.polyamideSide);
  (parts['thermal'] as THREE.Group).add(sashT1, sashT2);

  // ─── SASH foam ────────────────────────────────────────────────
  const sashFoam = extruded(rectShape(27, 37, 63, 71), WIN_H, mat.foamCap, mat.foamSide);
  (parts['foam'] as THREE.Mesh).removeFromParent();
  const foamGroup = new THREE.Group();
  foamGroup.add(frameFoam, sashFoam);
  parts['foam'] = foamGroup;

  // ─── BEAD (shtapik) ───────────────────────────────────────────
  const beadGeo = extruded(
    rectShape(52, 64, 80, 98, [[54, 62, 82, 96]]),
    WIN_H, mat.aluCap, mat.aluSide
  );
  parts['bead'] = beadGeo;

  // ─── GLASS PANES (3 panes) ────────────────────────────────────
  // Glass extends from v=82 upward; depth = WIN_H; thickness 4mm each
  const glassMeshes: THREE.Mesh[] = [];
  const glassUs = [[13, 17], [29, 33], [45, 49]] as [number, number][];
  for (const [gu0, gu1] of glassUs) {
    const glassGeo = new THREE.BoxGeometry(
      (gu1 - gu0) * S,  // thickness (u axis = y in world)
      WIN_H * S,         // height
      (WIN_W - 82) * S   // width (v axis)
    );
    const glassMesh = new THREE.Mesh(glassGeo, [
      mat.glassEdge, mat.glassEdge,  // left/right
      mat.glassFace, mat.glassFace,  // top/bottom
      mat.glassEdge, mat.glassEdge,  // front/back
    ]);
    // Position: center in u-axis = (gu0+gu1)/2 * S,  center in v-axis mid of [82,98+(WIN_W-98)]
    glassMesh.position.set(
      (82 + (WIN_W - 82) / 2) * S,  // x (v)
      ((gu0 + gu1) / 2) * S,         // y (u)
      (WIN_H / 2) * S                // z
    );
    glassMesh.name = 'glass';
    glassMeshes.push(glassMesh);
  }
  const glassGroup = new THREE.Group();
  for (const g of glassMeshes) glassGroup.add(g);
  parts['glass'] = glassGroup;

  // ─── SPACER frames ────────────────────────────────────────────
  // Two spacers: u 17.5-28.5 and u 33.5-44.5, v 85-93
  const makeSpacerOutline = (u0: number, u1: number): THREE.Mesh => {
    const wallT = 1;
    const outer = rectShape(u0, u1, 85, 93);
    const inner = new THREE.Path();
    inner.moveTo((85 + wallT) * S, (u0 + wallT) * S);
    inner.lineTo((93 - wallT) * S, (u0 + wallT) * S);
    inner.lineTo((93 - wallT) * S, (u1 - wallT) * S);
    inner.lineTo((85 + wallT) * S, (u1 - wallT) * S);
    inner.closePath();
    outer.holes.push(inner);
    return extruded(outer, WIN_H, mat.spacerCap, mat.spacerSide);
  };
  const sp1 = makeSpacerOutline(17.5, 28.5);
  const sp2 = makeSpacerOutline(33.5, 44.5);
  const spacerGroup = new THREE.Group();
  spacerGroup.add(sp1, sp2);
  parts['spacer'] = spacerGroup;

  // ─── SEALANT / butyl ──────────────────────────────────────────
  const sl1 = extruded(rectShape(17, 29, 82, 85), WIN_H, mat.sealantCap, mat.sealantSide);
  const sl2 = extruded(rectShape(33, 45, 82, 85), WIN_H, mat.sealantCap, mat.sealantSide);
  const sealantGroup = new THREE.Group();
  sealantGroup.add(sl1, sl2);
  parts['sealant'] = sealantGroup;

  // ─── GLASS EPDM seals ─────────────────────────────────────────
  const gs1 = extruded(roundedRectShape(10, 13, 88, 98, 1), WIN_H, mat.sealCap, mat.sealSide);
  const gs2 = extruded(roundedRectShape(49, 52, 88, 98, 1), WIN_H, mat.sealCap, mat.sealSide);
  (parts['seal'] as THREE.Group).add(gs1, gs2);

  // ─── Add all to group ─────────────────────────────────────────
  for (const p of Object.values(parts)) group.add(p);

  // Center the model
  const box = new THREE.Box3().setFromObject(group);
  const center = new THREE.Vector3();
  box.getCenter(center);
  group.position.sub(center);

  return { group, glassMeshes, parts };
}
