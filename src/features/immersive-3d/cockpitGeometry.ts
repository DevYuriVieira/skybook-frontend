import * as THREE from 'three';
import {
  evalFuselageNormal,
  interpolateStationAtZ,
  mergeBufferGeometries,
  NOSE_BARREL_Z,
  NOSE_TIP_Z,
  type AircraftVariant,
} from './airbusGeometry';

function smootherstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * c * (c * (c * 6 - 15) + 10);
}

function solveSurfacePointAndNormal(
  variant: AircraftVariant,
  x: number,
  y: number,
  outwardOffset = 0
): { pos: [number, number, number]; normal: [number, number, number] } {
  const absX = Math.abs(x);
  let lo = NOSE_TIP_Z + 0.02;
  let hi = NOSE_BARREL_Z;

  for (let iter = 0; iter < 24; iter += 1) {
    const mid = (lo + hi) * 0.5;
    const st = interpolateStationAtZ(variant, mid);
    if (y >= st.yTop || y <= st.yBottom) {
      lo = mid;
      continue;
    }
    const cy = (st.yTop + st.yBottom) * 0.5;
    const ry = Math.max(0.001, (st.yTop - st.yBottom) * 0.5);
    const sinT = Math.max(-1, Math.min(1, (y - cy) / ry));
    const cosT = Math.sqrt(Math.max(0, 1 - sinT * sinT));
    const barrelBlend = smootherstep((mid - NOSE_TIP_Z) / 6.5);
    const ovoidFactor = (variant === 'A380' ? 0.055 : 0.015) * barrelBlend;
    const surfaceAbsX = st.halfWidth * cosT * (1 - ovoidFactor * sinT);

    if (surfaceAbsX < absX) lo = mid;
    else hi = mid;
  }

  const z = (lo + hi) * 0.5;
  const st = interpolateStationAtZ(variant, z);
  const cy = (st.yTop + st.yBottom) * 0.5;
  const ry = Math.max(0.01, (st.yTop - st.yBottom) * 0.5);
  const sinT = Math.max(-0.998, Math.min(0.998, (y - cy) / ry));
  const baseTheta = Math.asin(sinT);
  const theta = x >= 0 ? baseTheta : Math.PI - baseTheta;
  const normal = evalFuselageNormal(variant, z, theta);

  return {
    pos: [
      x + normal[0] * outwardOffset,
      y + normal[1] * outwardOffset,
      z + normal[2] * outwardOffset,
    ],
    normal,
  };
}

/**
 * Exact surface solver matching `evalFuselageSurface` down to 1e-6m.
 * Projects a frontal (x, y) coordinate onto the exact 3D nose skin z*(x, y) and offsets
 * along the exact continuous analytical outward normal `evalFuselageNormal`.
 */
export function projectFrontXYToNoseSurface(
  variant: AircraftVariant,
  x: number,
  y: number,
  outwardOffset = 0
): [number, number, number] {
  return solveSurfacePointAndNormal(variant, x, y, outwardOffset).pos;
}

interface PaneQuad2D {
  x0Top: number;
  x0Bot: number;
  x1Top: number;
  x1Bot: number;
  yBot0: number;
  yBot1: number;
  yTop0: number;
  yTop1: number;
  arch: number;
}

function buildProjectedQuadPatch(
  variant: AircraftVariant,
  side: 1 | -1,
  q: PaneQuad2D,
  outwardOffset: number,
  uSteps = 8,
  vSteps = 6
): THREE.BufferGeometry {
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  const rowLen = uSteps + 1;

  for (let iv = 0; iv <= vSteps; iv += 1) {
    const v = iv / vSteps;
    const xStart = THREE.MathUtils.lerp(q.x0Bot, q.x0Top, v);
    const xEnd = THREE.MathUtils.lerp(q.x1Bot, q.x1Top, v);
    for (let iu = 0; iu <= uSteps; iu += 1) {
      const u = iu / uSteps;
      const absX = THREE.MathUtils.lerp(xStart, xEnd, u);
      const yBot = THREE.MathUtils.lerp(q.yBot0, q.yBot1, u);
      const yTop = THREE.MathUtils.lerp(q.yTop0, q.yTop1, u) + Math.sin(u * Math.PI) * q.arch;
      const y = THREE.MathUtils.lerp(yBot, yTop, v);
      const { pos, normal } = solveSurfacePointAndNormal(variant, side * absX, y, outwardOffset);
      positions.push(pos[0], pos[1], pos[2]);
      normals.push(normal[0], normal[1], normal[2]);
      uvs.push(u, v);
    }
  }

  for (let iv = 0; iv < vSteps; iv += 1) {
    for (let iu = 0; iu < uSteps; iu += 1) {
      const a = iv * rowLen + iu;
      const b = a + 1;
      const c = (iv + 1) * rowLen + iu;
      const d = c + 1;
      if (side === 1) indices.push(a, c, b, b, c, d);
      else indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

function expandPaneBorder(p: PaneQuad2D, padX: number, padY: number): PaneQuad2D {
  return {
    x0Top: Math.max(0.035, p.x0Top - padX),
    x0Bot: Math.max(0.035, p.x0Bot - padX),
    x1Top: p.x1Top + padX,
    x1Bot: p.x1Bot + padX,
    yBot0: p.yBot0 - padY,
    yBot1: p.yBot1 - padY,
    yTop0: p.yTop0 + padY,
    yTop1: p.yTop1 + padY,
    arch: p.arch,
  };
}

/**
 * Builds 6 INDIVIDUAL sculpted cockpit window panes (3 port, 3 starboard) with crisp WHITE
 * fuselage structural pillars between every pane — matching the real Airbus A380-800 front photo:
 * mid-nose mezzanine placement below the tall convex white double-deck forehead, slanted radial
 * pillars, and the signature gentle downward-sweeping Airbus eyebrow visor arch.
 */
export function buildCockpitWindshieldGeo(variant: AircraftVariant = 'A380') {
  const isB777 = variant === 'B777';

  const panes: PaneQuad2D[] = isB777
    ? [
        // Boeing 777-300ER: 6 crisp level-sill panes with signature subtle Boeing aft-window upward kick
        { x0Top: 0.065, x0Bot: 0.065, x1Top: 0.68, x1Bot: 0.74, yBot0: 0.56, yBot1: 0.55, yTop0: 1.04, yTop1: 1.05, arch: 0.012 },
        { x0Top: 0.81, x0Bot: 0.87, x1Top: 1.40, x1Bot: 1.48, yBot0: 0.55, yBot1: 0.53, yTop0: 1.04, yTop1: 0.99, arch: 0.01 },
        { x0Top: 1.55, x0Bot: 1.63, x1Top: 2.04, x1Bot: 2.10, yBot0: 0.53, yBot1: 0.57, yTop0: 0.97, yTop1: 0.84, arch: 0.006 },
      ]
    : [
        // Airbus A380-800: 6 iconic level-sill mezzanine panes wrapping gracefully around the ovoid nose
        // Crisp slanted WHITE fuselage structural pillars between every individual pane
        { x0Top: 0.075, x0Bot: 0.075, x1Top: 0.74, x1Bot: 0.80, yBot0: 0.34, yBot1: 0.32, yTop0: 0.84, yTop1: 0.85, arch: 0.014 },
        { x0Top: 0.87, x0Bot: 0.93, x1Top: 1.50, x1Bot: 1.58, yBot0: 0.32, yBot1: 0.28, yTop0: 0.84, yTop1: 0.79, arch: 0.01 },
        { x0Top: 1.65, x0Bot: 1.73, x1Top: 2.18, x1Bot: 2.26, yBot0: 0.28, yBot1: 0.24, yTop0: 0.77, yTop1: 0.62, arch: 0.006 },
      ];

  const glassPatches: THREE.BufferGeometry[] = [];
  const framePatches: THREE.BufferGeometry[] = [];

  for (const side of [-1, 1] as const) {
    for (const pane of panes) {
      // Razor-thin individual rubber/metallic weatherseal gasket around each pane (keeps pillars WHITE!)
      framePatches.push(buildProjectedQuadPatch(variant, side, expandPaneBorder(pane, 0.015, 0.015), 0.014, 8, 6));
      glassPatches.push(buildProjectedQuadPatch(variant, side, pane, 0.025, 8, 6));
    }
  }

  return {
    glassGeo: mergeBufferGeometries(glassPatches, true),
    frameGeo: mergeBufferGeometries(framePatches, true),
  };
}

/**
 * Builds twin surface-conforming parked windshield wiper blades directly below the two
 * center pilot windshields (keeping the glossy white radome seamless and stripe-free).
 */
export function buildNoseDetailsGeo(variant: AircraftVariant = 'A380') {
  const isB777 = variant === 'B777';
  const parts: THREE.BufferGeometry[] = [];

  const wiperY = isB777 ? 0.49 : 0.28;
  for (const side of [-1, 1] as const) {
    parts.push(
      buildProjectedQuadPatch(
        variant,
        side,
        {
          x0Top: 0.15,
          x0Bot: 0.15,
          x1Top: 0.64,
          x1Bot: 0.64,
          yBot0: wiperY - 0.015,
          yBot1: wiperY - 0.034,
          yTop0: wiperY + 0.011,
          yTop1: wiperY - 0.008,
          arch: 0,
        },
        0.032,
        5,
        2
      )
    );
  }

  return mergeBufferGeometries(parts, true);
}
