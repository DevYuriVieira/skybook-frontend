import * as THREE from 'three';

export type AircraftVariant = 'A380' | 'B777';

export interface FuselageStation {
  z: number;
  halfWidth: number;
  yBottom: number;
  yTop: number;
}

export const NOSE_TIP_Z = -24.4;
export const NOSE_BARREL_Z = -12.4;
export const NOSE_SPLIT_Z = -16.2;
export const TAIL_BARREL_Z = 11.5;
export const TAIL_SPLIT_Z = 14.2;
export const TAIL_TIP_Z = 26.8;

function smootherstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

/**
 * Purely convex, C2-smooth aerospace super-ellipsoid nose & tail lofting for A380-800 & B777-300ER.
 * Separate longitudinal taper horizons for belly, beam width, and upper-deck crown produce a true
 * widebody aerodynamic profile: blunt rounded radome apex, sleek windshield sweep, proud convex
 * A380 double-deck forehead (or streamlined B777 single-deck crown), and tangent-continuous barrel join.
 */
export function interpolateStationAtZ(variant: AircraftVariant, z: number): FuselageStation {
  const isB777 = variant === 'B777';
  const rxFull = isB777 ? 3.24 : 3.56;
  const yBotFull = isB777 ? -2.94 : -3.16;
  const yTopFull = isB777 ? 3.04 : 4.32;
  const yTip = isB777 ? -0.82 : -1.04;

  if (z <= NOSE_TIP_Z) {
    return { z: NOSE_TIP_Z, halfWidth: 0.001, yBottom: yTip - 0.001, yTop: yTip + 0.001 };
  }

  const zCrownEnd = isB777 ? -14.8 : NOSE_BARREL_Z;
  if (z < zCrownEnd) {
    const zWidthEnd = isB777 ? -15.6 : -15.4;
    const zBellyEnd = isB777 ? -17.8 : -17.4;

    const sW = Math.min(1, (z - NOSE_TIP_Z) / (zWidthEnd - NOSE_TIP_Z));
    const sB = Math.min(1, (z - NOSE_TIP_Z) / (zBellyEnd - NOSE_TIP_Z));
    const sC = Math.min(1, (z - NOSE_TIP_Z) / (zCrownEnd - NOSE_TIP_Z));

    // Pure convex super-ellipsoidal curves (1 - (1 - s)^p)^q: smooth blunt radome at s=0, zero slope at s=1
    const fWidth = Math.pow(1 - Math.pow(1 - sW, 1.95), 0.5);
    const fBelly = Math.pow(1 - Math.pow(1 - sB, 2.2), 0.5);
    const fCrown = isB777
      ? Math.pow(1 - Math.pow(1 - sC, 1.82), 0.55)
      : Math.pow(1 - Math.pow(1 - sC, 1.72), 0.56);

    return {
      z,
      halfWidth: Math.max(0.001, rxFull * fWidth),
      yBottom: yTip + (yBotFull - yTip) * fBelly,
      yTop: yTip + (yTopFull - yTip) * fCrown,
    };
  }

  if (z <= TAIL_BARREL_Z) {
    return { z, halfWidth: rxFull, yBottom: yBotFull, yTop: yTopFull };
  }

  const u = Math.min(1, (z - TAIL_BARREL_Z) / (TAIL_TIP_Z - TAIL_BARREL_Z));
  const su = smootherstep(u);
  const yApuBot = isB777 ? 1.62 : 1.78;
  const yApuTop = isB777 ? 2.04 : 2.36;
  const rxApu = isB777 ? 0.2 : 0.22;

  return {
    z,
    halfWidth: THREE.MathUtils.lerp(rxFull, rxApu, Math.pow(su, 1.35)),
    yBottom: THREE.MathUtils.lerp(yBotFull, yApuBot, Math.pow(su, 1.15)),
    yTop: THREE.MathUtils.lerp(yTopFull, yApuTop, Math.pow(su, 1.65)),
  };
}

/**
 * C-infinity smooth ovoid cross-section evaluator shared identically by the fuselage mesh,
 * analytical surface normals, and the 6-pane cockpit windshield surface projection.
 */
export function evalFuselageSurface(
  variant: AircraftVariant,
  z: number,
  theta: number
): [number, number, number] {
  const st = interpolateStationAtZ(variant, z);
  const cy = (st.yTop + st.yBottom) * 0.5;
  const ry = Math.max(0.001, (st.yTop - st.yBottom) * 0.5);
  const rx = st.halfWidth;
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);

  // Subtle egg-ovoid shape matching the real A380 front profile (full lower cheeks, rounded upper crown)
  const barrelBlend = smootherstep((z - NOSE_TIP_Z) / 6.5);
  const ovoidFactor = (variant === 'A380' ? 0.055 : 0.015) * barrelBlend;
  const x = rx * cosT * (1 - ovoidFactor * sinT);
  const y = cy + ry * sinT;
  return [x, y, z];
}

/**
 * Continuous analytical outward surface normal on the fuselage.
 * Used identically across noseFullGeo, cabinLowerGeo, tailFullGeo, and upperRoofGeo so seam
 * normals match bit-for-bit with zero visible shading discontinuity!
 */
export function evalFuselageNormal(
  variant: AircraftVariant,
  z: number,
  theta: number
): [number, number, number] {
  if (z <= NOSE_TIP_Z + 0.005) {
    return [0, 0, -1];
  }
  const epsZ = 0.015;
  const epsT = 0.01;
  const z0 = Math.max(NOSE_TIP_Z + 0.001, z - epsZ);
  const z1 = Math.min(TAIL_TIP_Z - 0.001, z + epsZ);

  const pZ0 = evalFuselageSurface(variant, z0, theta);
  const pZ1 = evalFuselageSurface(variant, z1, theta);
  const pT0 = evalFuselageSurface(variant, z, theta - epsT);
  const pT1 = evalFuselageSurface(variant, z, theta + epsT);

  const dzx = pZ1[0] - pZ0[0];
  const dzy = pZ1[1] - pZ0[1];
  const dzz = pZ1[2] - pZ0[2];
  const dtx = pT1[0] - pT0[0];
  const dty = pT1[1] - pT0[1];
  const dtz = pT1[2] - pT0[2];

  // Cross product (dT x dZ) points outward from the fuselage axis
  let nx = dty * dzz - dtz * dzy;
  let ny = dtz * dzx - dtx * dzz;
  let nz = dtx * dzy - dty * dzx;

  const st = interpolateStationAtZ(variant, z);
  const [px, py] = evalFuselageSurface(variant, z, theta);
  const cy = (st.yTop + st.yBottom) * 0.5;
  if (nx * px + ny * (py - cy) < 0) {
    nx = -nx;
    ny = -ny;
    nz = -nz;
  }

  const len = Math.hypot(nx, ny, nz) || 1;
  return [nx / len, ny / len, nz / len];
}

function buildZoneStations(
  variant: AircraftVariant,
  zStart: number,
  zEnd: number,
  steps: number,
  clusterStart = false
): FuselageStation[] {
  const list: FuselageStation[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps;
    const f = clusterStart ? 1 - Math.cos(u * Math.PI * 0.5) : u;
    list.push(interpolateStationAtZ(variant, zStart + (zEnd - zStart) * f));
  }
  return list;
}

export function mergeBufferGeometries(geos: THREE.BufferGeometry[], preserveNormals = false): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  let vertexOffset = 0;

  for (const g of geos) {
    const posAttr = g.getAttribute('position');
    const normAttr = g.getAttribute('normal');
    const uvAttr = g.getAttribute('uv');
    const idxAttr = g.getIndex();
    for (let i = 0; i < posAttr.count; i += 1) {
      positions.push(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
      if (preserveNormals && normAttr) {
        normals.push(normAttr.getX(i), normAttr.getY(i), normAttr.getZ(i));
      }
      uvs.push(uvAttr ? uvAttr.getX(i) : 0, uvAttr ? uvAttr.getY(i) : 0);
    }
    if (idxAttr) {
      for (let i = 0; i < idxAttr.count; i += 1) {
        indices.push(idxAttr.getX(i) + vertexOffset);
      }
    }
    vertexOffset += posAttr.count;
    g.dispose();
  }

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  merged.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  merged.setIndex(indices);
  if (preserveNormals && normals.length === positions.length) {
    merged.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  } else {
    merged.computeVertexNormals();
  }
  return merged;
}

function buildLoftedHullArc(
  stations: FuselageStation[],
  angleStart: number,
  angleEnd: number,
  radialSteps: number,
  variant: AircraftVariant
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const rowLen = radialSteps + 1;

  for (let i = 0; i < stations.length; i += 1) {
    const st = stations[i];
    const u = (st.z - NOSE_TIP_Z) / (TAIL_TIP_Z - NOSE_TIP_Z);
    for (let j = 0; j <= radialSteps; j += 1) {
      const f = j / radialSteps;
      const theta = angleStart + (angleEnd - angleStart) * f;
      const [x, y, z] = evalFuselageSurface(variant, st.z, theta);
      const [nx, ny, nz] = evalFuselageNormal(variant, st.z, theta);
      positions.push(x, y, z);
      normals.push(nx, ny, nz);
      uvs.push(u, (theta + Math.PI) / (Math.PI * 2));
    }
  }

  for (let i = 0; i < stations.length - 1; i += 1) {
    for (let j = 0; j < radialSteps; j += 1) {
      const a = i * rowLen + j;
      const b = a + 1;
      const c = (i + 1) * rowLen + j;
      const d = c + 1;
      // Outward CCW winding (b - a) x (c - a) = dT x dZ matches evalFuselageNormal so exterior is gl_FrontFacing
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

export function buildA380FuselageSplit(variant: AircraftVariant = 'A380') {
  const noseStations = buildZoneStations(variant, NOSE_TIP_Z, NOSE_SPLIT_Z, 44, true);
  const cabinStations = buildZoneStations(variant, NOSE_SPLIT_Z, TAIL_SPLIT_Z, 28, false);
  const tailStations = buildZoneStations(variant, TAIL_SPLIT_Z, TAIL_TIP_Z, 20, false);

  // Share the exact same split-arc radial parameterization (36 + 36 = 72 segments) across nose, cabin,
  // and tail so boundary rings at NOSE_SPLIT_Z and TAIL_SPLIT_Z match vertex-for-vertex with zero T-junctions.
  const arcSteps = 36;
  const noseLowerGeo = buildLoftedHullArc(noseStations, -Math.PI - 0.14, 0.14, arcSteps, variant);
  const noseUpperGeo = buildLoftedHullArc(noseStations, 0.14, Math.PI - 0.14, arcSteps, variant);
  const cabinLowerGeo = buildLoftedHullArc(cabinStations, -Math.PI - 0.14, 0.14, arcSteps, variant);
  const tailLowerGeo = buildLoftedHullArc(tailStations, -Math.PI - 0.14, 0.14, arcSteps, variant);
  const tailUpperGeo = buildLoftedHullArc(tailStations, 0.14, Math.PI - 0.14, arcSteps, variant);

  const lowerHullGeo = mergeBufferGeometries(
    [noseLowerGeo, noseUpperGeo, cabinLowerGeo, tailLowerGeo, tailUpperGeo],
    true
  );
  const upperRoofGeo = buildLoftedHullArc(cabinStations, 0.14, Math.PI - 0.14, arcSteps, variant);
  return { lowerHullGeo, upperRoofGeo };
}

export {
  buildCockpitWindshieldGeo,
  buildNoseDetailsGeo,
  projectFrontXYToNoseSurface,
} from './cockpitGeometry';

interface AirfoilSection {
  spanPos: number;
  leZ: number;
  chord: number;
  thickness: number;
  yOffset: number;
}

function buildLoftedAirfoilSurface(
  sections: AirfoilSection[],
  side: 1 | -1,
  verticalMode = false
): THREE.BufferGeometry {
  const profileSamples = 24;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const ringLen = profileSamples + 1;

  for (let s = 0; s < sections.length; s += 1) {
    const sec = sections[s];
    const vSpan = s / (sections.length - 1);
    for (let p = 0; p <= profileSamples; p += 1) {
      const angle = (p / profileSamples) * Math.PI * 2;
      const xc = 0.5 * (1 - Math.cos(angle));
      const isUpper = angle <= Math.PI;
      const yt =
        5 *
        sec.thickness *
        (0.2969 * Math.sqrt(Math.max(0, xc)) -
          0.126 * xc -
          0.3516 * xc * xc +
          0.2843 * xc * xc * xc -
          0.1015 * xc * xc * xc * xc);
      const camber = verticalMode ? 0 : 0.022 * sec.chord * Math.sin(xc * Math.PI);
      const localThick = (isUpper ? yt : -yt * 0.72) + camber;
      const worldZ = sec.leZ + xc * sec.chord;

      if (verticalMode) positions.push(localThick, sec.spanPos, worldZ);
      else positions.push(side * sec.spanPos, sec.yOffset + localThick, worldZ);
      uvs.push(xc, vSpan);
    }
  }

  for (let s = 0; s < sections.length - 1; s += 1) {
    for (let p = 0; p < profileSamples; p += 1) {
      const a = s * ringLen + p;
      const b = a + 1;
      const c = (s + 1) * ringLen + p;
      const d = c + 1;
      if (side === 1 || verticalMode) indices.push(a, b, c, b, d, c);
      else indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildA380Wing(side: 1 | -1, variant: AircraftVariant = 'A380'): THREE.BufferGeometry {
  const spanScale = variant === 'B777' ? 0.94 : 1.0;
  const sections: AirfoilSection[] = [
    { spanPos: 2.35 * spanScale, leZ: -7.2, chord: 13.6, thickness: 1.55, yOffset: -1.95 },
    { spanPos: 6.8 * spanScale, leZ: -4.4, chord: 10.6, thickness: 1.12, yOffset: -1.62 },
    { spanPos: 12.2 * spanScale, leZ: -1.0, chord: 7.4, thickness: 0.76, yOffset: -1.05 },
    { spanPos: 20.5 * spanScale, leZ: 4.3, chord: 4.8, thickness: 0.44, yOffset: -0.05 },
    { spanPos: 27.6 * spanScale, leZ: 9.0, chord: 2.55, thickness: 0.24, yOffset: 0.92 },
  ];
  return buildLoftedAirfoilSurface(sections, side, false);
}

export function buildA380HorizontalStab(side: 1 | -1): THREE.BufferGeometry {
  const sections: AirfoilSection[] = [
    { spanPos: 0.6, leZ: 19.6, chord: 5.4, thickness: 0.46, yOffset: 1.95 },
    { spanPos: 5.2, leZ: 21.8, chord: 3.4, thickness: 0.26, yOffset: 2.35 },
    { spanPos: 10.6, leZ: 24.4, chord: 1.65, thickness: 0.14, yOffset: 2.85 },
  ];
  return buildLoftedAirfoilSurface(sections, side, false);
}

export function buildA380TailFin(): THREE.BufferGeometry {
  const sections: AirfoilSection[] = [
    { spanPos: 2.8, leZ: 14.2, chord: 11.4, thickness: 0.72, yOffset: 0 },
    { spanPos: 4.6, leZ: 16.6, chord: 9.2, thickness: 0.62, yOffset: 0 },
    { spanPos: 9.2, leZ: 20.2, chord: 6.4, thickness: 0.42, yOffset: 0 },
    { spanPos: 14.1, leZ: 24.1, chord: 3.4, thickness: 0.22, yOffset: 0 },
  ];
  return buildLoftedAirfoilSurface(sections, 1, true);
}

export function buildA380WingtipFence(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, -0.75);
  s.lineTo(1.25, -0.65);
  s.lineTo(1.85, 1.35);
  s.lineTo(0.95, 1.35);
  s.lineTo(0, 0.05);
  s.closePath();
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  geo.rotateY(-Math.PI / 2);
  geo.translate(0.05, 0, 0);
  return geo;
}

export function buildB777RakedWingtip(side: 1 | -1): THREE.BufferGeometry {
  const sections: AirfoilSection[] = [
    { spanPos: 25.95, leZ: 9.0, chord: 2.55, thickness: 0.24, yOffset: 0.92 },
    { spanPos: 28.4, leZ: 11.4, chord: 1.1, thickness: 0.12, yOffset: 1.25 },
  ];
  return buildLoftedAirfoilSurface(sections, side, false);
}

export function buildA380EngineNacelle(): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(1.06, -2.05),
    new THREE.Vector2(1.24, -1.88),
    new THREE.Vector2(1.36, -1.25),
    new THREE.Vector2(1.38, -0.2),
    new THREE.Vector2(1.28, 1.05),
    new THREE.Vector2(1.04, 1.95),
    new THREE.Vector2(0.96, 1.95),
    new THREE.Vector2(1.02, -1.85),
  ];
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.rotateX(Math.PI / 2);
  return geo;
}
