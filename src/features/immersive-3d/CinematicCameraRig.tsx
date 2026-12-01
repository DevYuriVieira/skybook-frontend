import { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { CHAPTERS, WINDOW_ZONES, type SceneChapter, type WindowSide, type WindowZone } from './sceneConfig';

interface CinematicCameraRigProps {
  chapter: SceneChapter;
  focusPoint: [number, number, number] | null;
  windowZone?: WindowZone;
  windowSide?: WindowSide;
}

interface CameraArcState {
  active: boolean;
  elapsed: number;
  duration: number;
  startPos: THREE.Vector3;
  midPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startLook: THREE.Vector3;
  endLook: THREE.Vector3;
  startFov: number;
  endFov: number;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function evaluateQuadraticBezier(
  out: THREE.Vector3,
  p0: THREE.Vector3,
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  u: number
): THREE.Vector3 {
  const inv = 1 - u;
  out.set(
    inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x,
    inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y,
    inv * inv * p0.z + 2 * inv * u * p1.z + u * u * p2.z
  );
  return out;
}

export function CinematicCameraRig({
  chapter,
  focusPoint,
  windowZone = 'wing',
  windowSide = 'port',
}: CinematicCameraRigProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const prevChapterRef = useRef<SceneChapter>(chapter);
  const scratchPosRef = useRef(new THREE.Vector3());
  const parallaxRef = useRef(new THREE.Vector2(0, 0));

  const animRef = useRef<CameraArcState>({
    active: false,
    elapsed: 0,
    duration: 0.9,
    startPos: new THREE.Vector3(...CHAPTERS.CRUISE.position),
    midPos: new THREE.Vector3(...CHAPTERS.CRUISE.position),
    endPos: new THREE.Vector3(...CHAPTERS.CRUISE.position),
    startLook: new THREE.Vector3(...CHAPTERS.CRUISE.target),
    endLook: new THREE.Vector3(...CHAPTERS.CRUISE.target),
    startFov: CHAPTERS.CRUISE.fov,
    endFov: CHAPTERS.CRUISE.fov,
  });

  useEffect(() => {
    const prev = prevChapterRef.current;
    prevChapterRef.current = chapter;

    const def = CHAPTERS[chapter];
    const anim = animRef.current;
    const endPos = new THREE.Vector3(...def.position);
    const endLook = new THREE.Vector3(...def.target);
    const currentLook = controlsRef.current
      ? controlsRef.current.target.clone()
      : anim.endLook.clone();

    let startPos = camera.position.clone();
    let startLook = currentLook;
    let duration = 0.9;
    const midPos = startPos.clone().add(endPos).multiplyScalar(0.5);

    if (chapter === 'WINDOW_PASS') {
      const zoneSpec = WINDOW_ZONES[windowZone];
      const sideSign = windowSide === 'starboard' ? 1 : -1;
      const absCamX = Math.abs(zoneSpec.position[0]);
      const absTargetX = Math.abs(zoneSpec.target[0]);
      parallaxRef.current.set(0, 0);
      endPos.set(sideSign * absCamX, zoneSpec.position[1], zoneSpec.position[2]);
      endLook.set(sideSign * absTargetX, zoneSpec.target[1], zoneSpec.target[2]);
      startPos = new THREE.Vector3(
        sideSign * (absCamX - 0.32),
        zoneSpec.position[1] + 0.05,
        zoneSpec.position[2] - 0.14
      );
      startLook = endLook.clone();
      camera.position.copy(startPos);
      if (controlsRef.current) {
        controlsRef.current.target.copy(startLook);
        controlsRef.current.update();
      }
      midPos.copy(startPos).add(endPos).multiplyScalar(0.5);
      duration = 0.5;
    } else if (prev === 'WINDOW_PASS') {
      if (chapter === 'CRUISE') {
        startPos = new THREE.Vector3(28, 15.5, -24);
        startLook = new THREE.Vector3(0, 0.6, 1.5);
      } else {
        startPos = new THREE.Vector3(-1.2, 11.5, 2.2);
        startLook = new THREE.Vector3(0, 0.4, -2.0);
      }
      camera.position.copy(startPos);
      if (controlsRef.current) {
        controlsRef.current.target.copy(startLook);
        controlsRef.current.update();
      }
      midPos.copy(startPos).add(endPos).multiplyScalar(0.5);
      if (chapter === 'RESIDENCE_BEDROOM') {
        midPos.set(endPos.x, Math.max(startPos.y, endPos.y, 8.2), -11.8);
      }
      duration = 0.85;
    } else if (prev === 'CRUISE' || chapter === 'CRUISE') {
      midPos.y = Math.max(startPos.y, endPos.y) + 6.0;
    } else if (chapter === 'RESIDENCE_BEDROOM') {
      midPos.y = Math.max(startPos.y, endPos.y, 8.2);
      midPos.x = endPos.x;
      midPos.z = startPos.z > -11 ? -11.8 : (startPos.z + endPos.z) * 0.5;
    } else if (Math.abs(startPos.z - endPos.z) > 3.5) {
      midPos.y = Math.max(startPos.y, endPos.y, 7.2);
    }

    anim.startPos.copy(startPos);
    anim.midPos.copy(midPos);
    anim.endPos.copy(endPos);
    anim.startLook.copy(startLook);
    anim.endLook.copy(endLook);
    anim.startFov = camera instanceof THREE.PerspectiveCamera ? camera.fov : def.fov;
    anim.endFov = def.fov;
    anim.elapsed = 0;
    anim.duration = duration;
    anim.active = true;
  }, [chapter, camera, windowZone, windowSide]);

  useEffect(() => {
    if (!focusPoint || chapter === 'CRUISE' || chapter === 'WINDOW_PASS') {
      return;
    }
    const [x, y, z] = focusPoint;
    const anim = animRef.current;
    const startPos = anim.active ? anim.startPos.clone() : camera.position.clone();
    const startLook = anim.active
      ? anim.startLook.clone()
      : controlsRef.current
        ? controlsRef.current.target.clone()
        : anim.endLook.clone();

    const endPos = new THREE.Vector3(x * 0.9 + (x < 0 ? -3.1 : 3.1), 4.6, z + 3.8);
    const endLook = new THREE.Vector3(x, y + 0.4, z);
    const midPos = startPos.clone().add(endPos).multiplyScalar(0.5);

    if (Math.abs(startPos.x) > 12 || Math.abs(startPos.z) > 30) {
      midPos.y = Math.max(startPos.y, endPos.y) + 6.0;
    } else if (Math.abs(startPos.z - endPos.z) > 3.5 || endPos.z < -10) {
      midPos.y = Math.max(startPos.y, endPos.y, 7.2);
    }

    anim.startPos.copy(startPos);
    anim.midPos.copy(midPos);
    anim.endPos.copy(endPos);
    anim.startLook.copy(startLook);
    anim.endLook.copy(endLook);
    anim.startFov = camera instanceof THREE.PerspectiveCamera ? camera.fov : 36;
    anim.endFov = 36;
    anim.elapsed = 0;
    anim.duration = 0.85;
    anim.active = true;
  }, [focusPoint, chapter, camera]);

  useFrame(({ pointer }, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const anim = animRef.current;
    if (!anim.active) {
      if (chapter === 'WINDOW_PASS' && controlsRef.current) {
        const zoneSpec = WINDOW_ZONES[windowZone];
        const sideSign = windowSide === 'starboard' ? 1 : -1;
        const absCamX = Math.abs(zoneSpec.position[0]);
        const absTargetX = Math.abs(zoneSpec.target[0]);
        const step = 1 - Math.exp(-dt * 4.5);
        const px = THREE.MathUtils.lerp(parallaxRef.current.x, THREE.MathUtils.clamp(pointer.x, -1, 1), step);
        const py = THREE.MathUtils.lerp(parallaxRef.current.y, THREE.MathUtils.clamp(pointer.y, -1, 1), step);
        parallaxRef.current.set(px, py);

        camera.position.set(
          sideSign * (absCamX + Math.abs(px) * 0.04),
          zoneSpec.position[1] + py * 0.075,
          zoneSpec.position[2] + sideSign * px * 0.14
        );
        controlsRef.current.target.set(
          sideSign * absTargetX,
          zoneSpec.target[1] + py * 0.85,
          zoneSpec.target[2] + sideSign * px * 1.35
        );
        controlsRef.current.update();
      }
      return;
    }

    anim.elapsed += dt;
    const rawT = Math.min(1, anim.elapsed / Math.max(0.05, anim.duration));
    const u = easeInOutCubic(rawT);

    evaluateQuadraticBezier(scratchPosRef.current, anim.startPos, anim.midPos, anim.endPos, u);
    camera.position.copy(scratchPosRef.current);

    if (controlsRef.current) {
      controlsRef.current.target.lerpVectors(anim.startLook, anim.endLook, u);
      controlsRef.current.update();
    }

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = THREE.MathUtils.lerp(anim.startFov, anim.endFov, u);
      if (Math.abs(nextFov - camera.fov) > 0.01) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }

    if (rawT >= 1) {
      anim.active = false;
    }
  });

  const lockOrbit = chapter === 'WINDOW_PASS';

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      enablePan={!lockOrbit}
      enableRotate={!lockOrbit}
      enableZoom={!lockOrbit}
      minDistance={1.8}
      maxDistance={46}
      maxPolarAngle={Math.PI * 0.495}
      onStart={() => {
        animRef.current.active = false;
      }}
    />
  );
}
