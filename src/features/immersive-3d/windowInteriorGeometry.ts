import * as THREE from 'three';

export const WINDOW_BAY_X = [-1.06, 0, 1.06] as const;
export const WINDOW_WIDTH = 0.72;
export const WINDOW_HEIGHT = 0.92;
export const WINDOW_CORNER_RADIUS = 0.255;

/**
 * Traces a smooth widebody "squircle" aircraft window contour using cubic Bezier shoulder curves
 * rather than harsh quarter-circle fillets, avoiding sharp curvature transitions at tangency points.
 */
export function createSquirclePath(
  cx: number,
  cy: number,
  width: number,
  height: number,
  radius: number,
  clockwise = false
): THREE.Path {
  const path = new THREE.Path();
  const hw = width * 0.5;
  const hh = height * 0.5;
  const r = Math.min(radius, hw - 0.01, hh - 0.01);
  const k = r * 0.58;

  if (!clockwise) {
    path.moveTo(cx - hw + r, cy - hh);
    path.lineTo(cx + hw - r, cy - hh);
    path.bezierCurveTo(cx + hw - r + k, cy - hh, cx + hw, cy - hh + r - k, cx + hw, cy - hh + r);
    path.lineTo(cx + hw, cy + hh - r);
    path.bezierCurveTo(cx + hw, cy + hh - r + k, cx + hw - r + k, cy + hh, cx + hw - r, cy + hh);
    path.lineTo(cx - hw + r, cy + hh);
    path.bezierCurveTo(cx - hw + r - k, cy + hh, cx - hw, cy + hh - r + k, cx - hw, cy + hh - r);
    path.lineTo(cx - hw, cy - hh + r);
    path.bezierCurveTo(cx - hw, cy - hh + r - k, cx - hw + r - k, cy - hh, cx - hw + r, cy - hh);
  } else {
    path.moveTo(cx - hw + r, cy - hh);
    path.bezierCurveTo(cx - hw + r - k, cy - hh, cx - hw, cy - hh + r - k, cx - hw, cy - hh + r);
    path.lineTo(cx - hw, cy + hh - r);
    path.bezierCurveTo(cx - hw, cy + hh - r + k, cx - hw + r - k, cy + hh, cx - hw + r, cy + hh);
    path.lineTo(cx + hw - r, cy + hh);
    path.bezierCurveTo(cx + hw - r + k, cy + hh, cx + hw, cy + hh - r + k, cx + hw, cy + hh - r);
    path.lineTo(cx + hw, cy - hh + r);
    path.bezierCurveTo(cx + hw, cy - hh + r - k, cx + hw - r + k, cy - hh, cx + hw - r, cy - hh);
    path.lineTo(cx - hw + r, cy - hh);
  }

  return path;
}

export function createSquircleShape(
  cx: number,
  cy: number,
  width: number,
  height: number,
  radius: number
): THREE.Shape {
  const shape = new THREE.Shape();
  shape.curves = createSquirclePath(cx, cy, width, height, radius, false).curves;
  return shape;
}

function buildSquircleRingGeo(
  outerW: number,
  outerH: number,
  outerR: number,
  innerW: number,
  innerH: number,
  innerR: number,
  depth: number,
  bevelThickness: number,
  bevelSize: number
): THREE.ExtrudeGeometry {
  const ring = createSquircleShape(0, 0, outerW, outerH, outerR);
  ring.holes.push(createSquirclePath(0, 0, innerW, innerH, innerR, true));

  return new THREE.ExtrudeGeometry(ring, {
    depth,
    bevelEnabled: bevelThickness > 0 && bevelSize > 0,
    bevelThickness,
    bevelSize,
    bevelSegments: 4,
    curveSegments: 24,
  });
}

function buildPleatedShadeGeo(width: number, height: number): THREE.BufferGeometry {
  const segsY = 36;
  const geo = new THREE.PlaneGeometry(width, height, 1, segsY);
  // Shift pivot to the top edge (y = 0 at top, y = -height at bottom) for downward unfolding
  geo.translate(0, -height * 0.5, 0);
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i += 1) {
    const y = pos.getY(i);
    const v = -y / height;
    const tri = Math.abs(((v * 18) % 2) - 1);
    const pleat = (tri - 0.5) * 0.022;
    pos.setZ(i, pleat);
  }
  pos.needsUpdate = true;
  const faceted = geo.toNonIndexed();
  faceted.computeVertexNormals();
  geo.dispose();
  return faceted;
}

function buildCurvedCeilingValenceGeo(spanWidth: number): THREE.BufferGeometry {
  // 2D cross-section in local (Y, Z) extruded along local X to form a widebody overhead stowage arch
  const profile = new THREE.Shape();
  profile.moveTo(0.22, 0.58);
  profile.quadraticCurveTo(0.42, 0.66, 0.58, 0.86);
  profile.quadraticCurveTo(0.84, 1.18, 1.38, 1.32);
  profile.lineTo(1.38, 1.56);
  profile.quadraticCurveTo(0.72, 1.44, 0.36, 1.06);
  profile.lineTo(0.22, 0.72);
  profile.closePath();

  const geo = new THREE.ExtrudeGeometry(profile, {
    depth: spanWidth,
    bevelEnabled: false,
    curveSegments: 20,
  });
  // Map extrude axis (+Z) -> (-X), shape (+X) -> (+Z in cabin), shape (+Y) -> (+Y up)
  geo.translate(0, 0, -spanWidth * 0.5);
  geo.rotateY(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

export interface WindowInteriorGeometries {
  wallGeo: THREE.ExtrudeGeometry;
  outerBezelGeo: THREE.ExtrudeGeometry;
  brassTrimGeo: THREE.ExtrudeGeometry;
  gasketGeo: THREE.ExtrudeGeometry;
  paneGeo: THREE.ShapeGeometry;
  shadePanelGeo: THREE.BufferGeometry;
  ceilingValenceGeo: THREE.BufferGeometry;
  dispose: () => void;
}

export function buildWindowInteriorGeometries(): WindowInteriorGeometries {
  const wallOuter = new THREE.Shape();
  wallOuter.moveTo(-3.0, -1.25);
  wallOuter.lineTo(3.0, -1.25);
  wallOuter.lineTo(3.0, 1.25);
  wallOuter.lineTo(-3.0, 1.25);
  wallOuter.closePath();

  for (const bx of WINDOW_BAY_X) {
    wallOuter.holes.push(
      createSquirclePath(bx, 0, WINDOW_WIDTH, WINDOW_HEIGHT, WINDOW_CORNER_RADIUS, true)
    );
  }

  const wallGeo = new THREE.ExtrudeGeometry(wallOuter, {
    depth: 0.22,
    bevelEnabled: true,
    bevelThickness: 0.045,
    bevelSize: 0.035,
    bevelSegments: 4,
    curveSegments: 24,
  });

  const outerBezelGeo = buildSquircleRingGeo(
    WINDOW_WIDTH + 0.14,
    WINDOW_HEIGHT + 0.14,
    WINDOW_CORNER_RADIUS + 0.045,
    WINDOW_WIDTH - 0.015,
    WINDOW_HEIGHT - 0.015,
    WINDOW_CORNER_RADIUS - 0.006,
    0.11,
    0.032,
    0.028
  );

  const brassTrimGeo = buildSquircleRingGeo(
    WINDOW_WIDTH + 0.04,
    WINDOW_HEIGHT + 0.04,
    WINDOW_CORNER_RADIUS + 0.014,
    WINDOW_WIDTH - 0.005,
    WINDOW_HEIGHT - 0.005,
    WINDOW_CORNER_RADIUS - 0.002,
    0.03,
    0.007,
    0.007
  );

  const gasketGeo = buildSquircleRingGeo(
    WINDOW_WIDTH + 0.004,
    WINDOW_HEIGHT + 0.004,
    WINDOW_CORNER_RADIUS + 0.002,
    WINDOW_WIDTH - 0.045,
    WINDOW_HEIGHT - 0.045,
    WINDOW_CORNER_RADIUS - 0.018,
    0.055,
    0,
    0
  );

  const paneGeo = new THREE.ShapeGeometry(
    createSquircleShape(0, 0, WINDOW_WIDTH - 0.02, WINDOW_HEIGHT - 0.02, WINDOW_CORNER_RADIUS - 0.008),
    24
  );

  const shadePanelGeo = buildPleatedShadeGeo(WINDOW_WIDTH - 0.01, WINDOW_HEIGHT - 0.02);
  const ceilingValenceGeo = buildCurvedCeilingValenceGeo(6.0);

  return {
    wallGeo,
    outerBezelGeo,
    brassTrimGeo,
    gasketGeo,
    paneGeo,
    shadePanelGeo,
    ceilingValenceGeo,
    dispose: () => {
      wallGeo.dispose();
      outerBezelGeo.dispose();
      brassTrimGeo.dispose();
      gasketGeo.dispose();
      paneGeo.dispose();
      shadePanelGeo.dispose();
      ceilingValenceGeo.dispose();
    },
  };
}
