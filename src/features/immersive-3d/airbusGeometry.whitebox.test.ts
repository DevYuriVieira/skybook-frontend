import type * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import {
  buildA380EngineNacelle,
  buildA380FuselageSplit,
  buildA380HorizontalStab,
  buildA380TailFin,
  buildA380Wing,
  buildA380WingtipFence,
  buildB777RakedWingtip,
  buildCockpitWindshieldGeo,
  buildNoseDetailsGeo,
  evalFuselageNormal,
  projectFrontXYToNoseSurface,
} from './airbusGeometry';

function assertValidGeometry(geo: THREE.BufferGeometry, minVertices = 12) {
  const pos = geo.getAttribute('position');
  const norm = geo.getAttribute('normal');
  expect(pos).toBeDefined();
  expect(pos.count).toBeGreaterThanOrEqual(minVertices);
  for (let i = 0; i < pos.count * 3; i += 1) {
    expect(Number.isFinite(pos.array[i])).toBe(true);
  }
  if (norm) {
    expect(norm.count).toBe(pos.count);
    for (let i = 0; i < norm.count * 3; i += 1) {
      expect(Number.isFinite(norm.array[i])).toBe(true);
    }
  }
  geo.computeBoundingBox();
  expect(geo.boundingBox).not.toBeNull();
  return geo.boundingBox!;
}

describe('Airbus A380 & Boeing 777 procedural 3D geometry white-box invariants', () => {
  it('builds finite A380 and B777 lofted fuselage halves and cockpit windshield glazing', () => {
    const a380 = buildA380FuselageSplit('A380');
    const b777 = buildA380FuselageSplit('B777');
    assertValidGeometry(a380.lowerHullGeo, 100);
    assertValidGeometry(a380.upperRoofGeo, 100);
    assertValidGeometry(b777.lowerHullGeo, 100);
    assertValidGeometry(b777.upperRoofGeo, 100);

    const a380Glass = buildCockpitWindshieldGeo('A380');
    const b777Glass = buildCockpitWindshieldGeo('B777');
    const box = assertValidGeometry(a380Glass.glassGeo, 20);
    assertValidGeometry(a380Glass.frameGeo, 20);
    assertValidGeometry(b777Glass.glassGeo, 20);
    assertValidGeometry(b777Glass.frameGeo, 20);
    expect(box.min.z).toBeLessThan(-19);
    expect(box.max.y).toBeGreaterThan(0);

    const [px, py, pz] = projectFrontXYToNoseSurface('A380', 0.45, 0.55, 0.03);
    expect(Number.isFinite(px)).toBe(true);
    expect(Number.isFinite(py)).toBe(true);
    expect(pz).toBeLessThan(-20);

    const noseDetails = buildNoseDetailsGeo('A380');
    assertValidGeometry(noseDetails, 12);
    const [topNx, topNy, topNz] = evalFuselageNormal('A380', -20, Math.PI / 2);
    expect(topNy).toBeGreaterThan(0.5);
    expect(topNz).toBeLessThan(0);
    expect(Math.abs(topNx)).toBeLessThan(0.05);

    a380.lowerHullGeo.dispose();
    a380.upperRoofGeo.dispose();
    b777.lowerHullGeo.dispose();
    b777.upperRoofGeo.dispose();
    a380Glass.glassGeo.dispose();
    a380Glass.frameGeo.dispose();
    b777Glass.glassGeo.dispose();
    b777Glass.frameGeo.dispose();
    noseDetails.dispose();
  });

  it('builds symmetric port/starboard wings and scales B777 wingspan cleanly', () => {
    const rightA380 = buildA380Wing(1, 'A380');
    const leftA380 = buildA380Wing(-1, 'A380');
    const rightB777 = buildA380Wing(1, 'B777');

    const boxR = assertValidGeometry(rightA380, 50);
    const boxL = assertValidGeometry(leftA380, 50);
    const boxB = assertValidGeometry(rightB777, 50);

    expect(boxR.min.x).toBeGreaterThan(2);
    expect(boxL.max.x).toBeLessThan(-2);
    expect(boxR.max.x).toBeCloseTo(Math.abs(boxL.min.x), 3);
    expect(boxB.max.x).toBeLessThan(boxR.max.x);

    rightA380.dispose();
    leftA380.dispose();
    rightB777.dispose();
  });

  it('builds empennage stabilizers, vertical tail fin, wingtips, and engine nacelles', () => {
    const stabR = buildA380HorizontalStab(1);
    const stabL = buildA380HorizontalStab(-1);
    const fin = buildA380TailFin();
    const fence = buildA380WingtipFence();
    const rakedR = buildB777RakedWingtip(1);
    const rakedL = buildB777RakedWingtip(-1);
    const engine = buildA380EngineNacelle();

    assertValidGeometry(stabR);
    assertValidGeometry(stabL);
    const finBox = assertValidGeometry(fin);
    assertValidGeometry(fence);
    assertValidGeometry(rakedR);
    assertValidGeometry(rakedL);
    assertValidGeometry(engine);

    expect(finBox.max.y).toBeGreaterThan(13);

    stabR.dispose();
    stabL.dispose();
    fin.dispose();
    fence.dispose();
    rakedR.dispose();
    rakedL.dispose();
    engine.dispose();
  });
});
