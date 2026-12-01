import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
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
  interpolateStationAtZ,
  projectFrontXYToNoseSurface,
  type AircraftVariant,
} from './airbusGeometry';
import { getAirbusTextures } from './airbusTextures';
import type { SkyAtmosphere } from './AtmosphericSkyAndClouds';

interface AirbusA380ModelProps {
  roofOpen: boolean;
  windowFocusMode: boolean;
  aircraftVariant?: AircraftVariant;
  atmosphere?: SkyAtmosphere;
}

const FLAP_FAIRINGS: Array<[number, number, number]> = [
  [5.8, -2.02, 5.2],
  [9.8, -1.62, 5.5],
  [14.2, -1.1, 6.2],
  [18.8, -0.5, 7.6],
  [23.2, 0.12, 9.2],
];

const A380_ENGINE_POSITIONS: Array<[number, number, number]> = [
  [9.4, -2.65, -2.2],
  [16.8, -1.78, 2.35],
];

const B777_ENGINE_POSITIONS: Array<[number, number, number]> = [[10.6, -2.46, -1.6]];

export function AirbusA380Model({
  roofOpen,
  windowFocusMode,
  aircraftVariant = 'A380',
  atmosphere = 'day',
}: AirbusA380ModelProps) {
  const roofRef = useRef<THREE.Group | null>(null);
  const roofMatRef = useRef<THREE.MeshPhysicalMaterial | null>(null);
  const fanRefs = useRef<Array<THREE.Group | null>>([]);
  const beaconMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const strobeMatRefs = useRef<Array<THREE.MeshStandardMaterial | null>>([]);

  const isB777 = aircraftVariant === 'B777';
  const isSunset = atmosphere === 'sunset';
  const isNight = atmosphere === 'night';
  const textures = useMemo(() => getAirbusTextures(), []);

  const geos = useMemo(() => {
    const fuselage = buildA380FuselageSplit(aircraftVariant);
    const cockpit = buildCockpitWindshieldGeo(aircraftVariant);
    return {
      ...fuselage,
      cockpitGlassGeo: cockpit.glassGeo,
      cockpitFrameGeo: cockpit.frameGeo,
      noseDetailsGeo: buildNoseDetailsGeo(aircraftVariant),
      rightWing: buildA380Wing(1, aircraftVariant),
      leftWing: buildA380Wing(-1, aircraftVariant),
      rightStab: buildA380HorizontalStab(1),
      leftStab: buildA380HorizontalStab(-1),
      tailFin: buildA380TailFin(),
      wingtipFence: buildA380WingtipFence(),
      rightRakedTip: buildB777RakedWingtip(1),
      leftRakedTip: buildB777RakedWingtip(-1),
      nacelle: buildA380EngineNacelle(),
    };
  }, [aircraftVariant]);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((geometry) => geometry.dispose());
    };
  }, [geos]);

  useFrame(({ clock }, delta) => {
    const dt = Math.min(delta, 0.05);
    const openShell = roofOpen || windowFocusMode;
    const step = 1 - Math.exp(-dt * (openShell ? 5.2 : 9.5));
    if (roofRef.current) {
      const targetY = openShell ? 8.5 : 0;
      const nextY = THREE.MathUtils.lerp(roofRef.current.position.y, targetY, step);
      roofRef.current.position.y = Math.abs(nextY - targetY) < 0.03 ? targetY : nextY;
      roofRef.current.visible = !windowFocusMode && roofRef.current.position.y < 8.1;
    }
    if (roofMatRef.current) {
      const targetOpacity = openShell ? 0 : 1;
      const nextOpacity = THREE.MathUtils.lerp(roofMatRef.current.opacity, targetOpacity, step);
      roofMatRef.current.opacity = Math.abs(nextOpacity - targetOpacity) < 0.005 ? targetOpacity : nextOpacity;
      const needsBlend = roofMatRef.current.opacity < 0.99;
      if (roofMatRef.current.transparent !== needsBlend) {
        roofMatRef.current.transparent = needsBlend;
        roofMatRef.current.needsUpdate = true;
      }
    }
    fanRefs.current.forEach((fan) => {
      if (fan) {
        fan.rotation.z += dt * 14;
      }
    });
    if (beaconMatRef.current) {
      const pulse = Math.sin(clock.getElapsedTime() * 4.5) > 0.72;
      beaconMatRef.current.emissiveIntensity = pulse ? 3.2 : 0.35;
    }
    const strobeCycle = clock.getElapsedTime() % 1.8;
    const strobeOn = (strobeCycle >= 0 && strobeCycle < 0.07) || (strobeCycle >= 0.15 && strobeCycle < 0.22);
    strobeMatRefs.current.forEach((mat) => {
      if (mat) {
        mat.emissiveIntensity = strobeOn ? 4.4 : 0.12;
      }
    });
  });

  const enginePositions = isB777 ? B777_ENGINE_POSITIONS : A380_ENGINE_POSITIONS;
  const engineScale = isB777 ? 1.18 : 1.0;
  const wingtipPosX = isB777 ? 28.4 : 27.6;
  const wingtipPosY = isB777 ? 1.25 : 0.92;
  const wingtipPosZ = isB777 ? 11.55 : 9.6;

  const noseChinStation = useMemo(() => interpolateStationAtZ(aircraftVariant, -20.8), [aircraftVariant]);
  const pitotPosR = useMemo(
    () => projectFrontXYToNoseSurface(aircraftVariant, isB777 ? 1.56 : 1.66, isB777 ? 0.04 : -0.18, 0.022),
    [aircraftVariant, isB777]
  );
  const pitotPosL = useMemo(
    () => projectFrontXYToNoseSurface(aircraftVariant, isB777 ? -1.56 : -1.66, isB777 ? 0.04 : -0.18, 0.022),
    [aircraftVariant, isB777]
  );

  return (
    <group>
      <mesh geometry={geos.lowerHullGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#ffffff"
          map={textures.fuselageMap}
          metalness={0.08}
          roughness={0.28}
          clearcoat={0.42}
          clearcoatRoughness={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh
        position={[0, isB777 ? -2.26 : -2.42, -0.2]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={isB777 ? [1.06, 1.0, 0.38] : [1.18, 1.0, 0.44]}
        receiveShadow
      >
        <capsuleGeometry args={[3.15, 11.5, 10, 20]} />
        <meshStandardMaterial color="#efede8" metalness={0.26} roughness={0.26} />
      </mesh>

      <mesh position={[0, isB777 ? 1.84 : 2.08, 26.85]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.18, 0.24, 0.55, 14]} />
        <meshStandardMaterial color="#3f4654" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Flush 6-pane curved flight deck windshield with white pillars, radome seam, wipers & landing lights */}
      <group visible={!windowFocusMode}>
        <mesh geometry={geos.cockpitFrameGeo}>
          <meshStandardMaterial color="#2a3342" metalness={0.32} roughness={0.44} side={THREE.DoubleSide} />
        </mesh>
        <mesh geometry={geos.cockpitGlassGeo}>
          <meshPhysicalMaterial
            color="#0e1e30"
            emissive={isNight ? '#0a1c38' : '#071220'}
            emissiveIntensity={isNight ? 0.34 : isSunset ? 0.28 : 0.12}
            metalness={0.45}
            roughness={0.06}
            clearcoat={1.0}
            clearcoatRoughness={0.04}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh geometry={geos.noseDetailsGeo}>
          <meshStandardMaterial color="#3c4452" metalness={0.55} roughness={0.38} side={THREE.DoubleSide} />
        </mesh>

        {/* Surface-mounted pitot-static / AOA probes on port and starboard lower nose cheeks */}
        {[pitotPosL, pitotPosR].map((pos, idx) => (
          <mesh key={idx} position={pos} rotation={[0, idx === 0 ? -0.28 : 0.28, 0]}>
            <boxGeometry args={[0.024, 0.024, 0.16]} />
            <meshStandardMaterial color="#8f9aa8" metalness={0.86} roughness={0.22} />
          </mesh>
        ))}

        {/* Wing-root leading-edge landing light lenses embedded cleanly at the inner root */}
        {([-1, 1] as const).map((side) => (
          <mesh key={side} position={[side * (isB777 ? 4.0 : 4.2), -1.72, -5.65]}>
            <sphereGeometry args={[0.11, 10, 10]} />
            <meshStandardMaterial
              color="#fffaf0"
              emissive="#ffe7b3"
              emissiveIntensity={isNight ? 4.2 : isSunset ? 3.5 : 2.3}
            />
          </mesh>
        ))}

        {/* Under-nose chin dual taxi & landing headlight cluster mounted flush on lower belly */}
        {[-0.18, 0.18].map((lx) => (
          <mesh key={lx} position={[lx, noseChinStation.yBottom + 0.04, -20.8]}>
            <sphereGeometry args={[0.095, 10, 10]} />
            <meshStandardMaterial
              color="#fffef5"
              emissive="#ffe8b0"
              emissiveIntensity={isNight ? 4.4 : isSunset ? 3.8 : 2.6}
            />
          </mesh>
        ))}
      </group>

      {/* Dorsal anti-collision beacon */}
      <mesh position={[0, isB777 ? 3.04 : 4.26, -6.5]}>
        <sphereGeometry args={[0.13, 10, 10]} />
        <meshStandardMaterial
          ref={beaconMatRef}
          color="#ff3344"
          emissive="#ff2a3c"
          emissiveIntensity={2.5}
        />
      </mesh>

      <mesh position={[0, -0.32, -1.2]} receiveShadow>
        <boxGeometry args={[isB777 ? 5.95 : 6.35, 0.22, 30.8]} />
        <meshStandardMaterial map={textures.carpetMap} color="#ece3d5" roughness={0.85} />
      </mesh>

      <mesh position={[-1.08, -0.2, -0.3]} receiveShadow>
        <boxGeometry args={[0.7, 0.02, 27.6]} />
        <meshStandardMaterial map={textures.woodMap} color="#9e7849" roughness={0.52} />
      </mesh>
      <mesh position={[1.08, -0.2, -0.3]} receiveShadow>
        <boxGeometry args={[0.7, 0.02, 27.6]} />
        <meshStandardMaterial map={textures.woodMap} color="#9e7849" roughness={0.52} />
      </mesh>

      {[-3.05, 3.05].map((rawX) => {
        const wallX = isB777 ? rawX * 0.96 : rawX * 1.042;
        if (windowFocusMode) {
          return null;
        }
        return (
          <group key={rawX}>
            <mesh position={[wallX, 0.45, -1.2]}>
              <boxGeometry args={[0.16, 1.4, 30.2]} />
              <meshStandardMaterial color="#f1e9db" roughness={0.52} />
            </mesh>
            <mesh position={[wallX * 0.96, 1.08, -1.2]}>
              <boxGeometry args={[0.05, 0.04, 29.8]} />
              <meshStandardMaterial
                color={isNight || isSunset ? '#ffd8a8' : '#ffe8c2'}
                emissive={isNight || isSunset ? '#ff9f4d' : '#f4c77b'}
                emissiveIntensity={isNight ? 2.6 : isSunset ? 2.2 : 1.35}
              />
            </mesh>
          </group>
        );
      })}

      {!windowFocusMode &&
        (isB777 ? [-0.6, 6.15] : [-9.1, 0.6, 6.4]).map((zPos) => (
          <group key={zPos} position={[0, 0.62, zPos]}>
            <mesh position={[isB777 ? -1.96 : -2.15, 0, 0]}>
              <boxGeometry args={[isB777 ? 1.24 : 1.55, 1.85, 0.16]} />
              <meshStandardMaterial map={textures.woodMap} color="#543e2d" roughness={0.44} />
            </mesh>
            <mesh position={[isB777 ? 1.96 : 2.15, 0, 0]}>
              <boxGeometry args={[isB777 ? 1.24 : 1.55, 1.85, 0.16]} />
              <meshStandardMaterial map={textures.woodMap} color="#543e2d" roughness={0.44} />
            </mesh>
          </group>
        ))}

      <mesh geometry={geos.rightWing} castShadow receiveShadow>
        <meshStandardMaterial map={textures.wingMap} metalness={0.38} roughness={0.26} />
      </mesh>
      <mesh geometry={geos.leftWing} castShadow receiveShadow>
        <meshStandardMaterial map={textures.wingMap} metalness={0.38} roughness={0.26} />
      </mesh>

      <mesh geometry={geos.rightStab} receiveShadow>
        <meshStandardMaterial map={textures.wingMap} metalness={0.36} roughness={0.26} />
      </mesh>
      <mesh geometry={geos.leftStab} receiveShadow>
        <meshStandardMaterial map={textures.wingMap} metalness={0.36} roughness={0.26} />
      </mesh>

      <mesh geometry={geos.tailFin} castShadow receiveShadow>
        <meshStandardMaterial map={textures.tailMap} metalness={0.34} roughness={0.24} />
      </mesh>

      {([-1, 1] as const).map((side, sideIdx) => (
        <group key={side}>
          {isB777 ? (
            <mesh geometry={side === 1 ? geos.rightRakedTip : geos.leftRakedTip} castShadow>
              <meshStandardMaterial color="#182032" metalness={0.45} roughness={0.28} />
            </mesh>
          ) : (
            <mesh geometry={geos.wingtipFence} position={[side * 27.6, 0.92, 9.6]}>
              <meshStandardMaterial color="#182032" metalness={0.48} roughness={0.26} />
            </mesh>
          )}

          {/* Wingtip aviation navigation lights: Port = Red, Starboard = Green */}
          <mesh position={[side * wingtipPosX, wingtipPosY, wingtipPosZ]}>
            <sphereGeometry args={[0.14, 10, 10]} />
            <meshStandardMaterial
              color={side === -1 ? '#ff3848' : '#26f088'}
              emissive={side === -1 ? '#ff2035' : '#18e070'}
              emissiveIntensity={isNight ? 3.8 : 2.8}
            />
          </mesh>
          <mesh position={[side * wingtipPosX, wingtipPosY + 0.05, wingtipPosZ + 0.16]}>
            <sphereGeometry args={[0.11, 8, 8]} />
            <meshStandardMaterial
              ref={(el) => {
                strobeMatRefs.current[sideIdx] = el;
              }}
              color="#ffffff"
              emissive="#eef7ff"
              emissiveIntensity={0.12}
            />
          </mesh>

          {FLAP_FAIRINGS.map(([fx, fy, fz]) => (
            <mesh key={fx} position={[side * fx * (isB777 ? 0.94 : 1), fy, fz]} rotation={[Math.PI / 2, 0, 0]}>
              <capsuleGeometry args={[0.2, 1.75, 4, 8]} />
              <meshStandardMaterial color="#dedcd6" metalness={0.35} roughness={0.28} />
            </mesh>
          ))}

          {enginePositions.map(([ex, ey, ez], eIdx) => (
            <group key={ex} position={[side * ex, ey, ez]} scale={[engineScale, engineScale, engineScale]}>
              <mesh position={[0, 1.18, 1.15]} rotation={[0.14, 0, 0]}>
                <boxGeometry args={[0.36, 1.25, 3.6]} />
                <meshStandardMaterial color="#dcdad4" metalness={0.4} roughness={0.26} />
              </mesh>

              <mesh geometry={geos.nacelle} castShadow receiveShadow>
                <meshStandardMaterial color="#f6f4ef" metalness={0.3} roughness={0.22} side={THREE.DoubleSide} />
              </mesh>

              <mesh position={[0, 0, -2.05]}>
                <torusGeometry args={[1.14, 0.085, 10, 24]} />
                <meshStandardMaterial color="#cfd5df" metalness={0.9} roughness={0.16} />
              </mesh>

              <mesh position={[0, 0, 1.85]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.82, 0.56, 1.35, 18]} />
                <meshStandardMaterial color="#3c4352" metalness={0.78} roughness={0.32} />
              </mesh>
              <mesh position={[0, 0, 2.75]} rotation={[Math.PI / 2, 0, 0]}>
                <coneGeometry args={[0.36, 1.15, 16]} />
                <meshStandardMaterial color="#2a303d" metalness={0.82} roughness={0.28} />
              </mesh>

              <group
                ref={(el) => {
                  fanRefs.current[sideIdx * 2 + eIdx] = el;
                }}
                position={[0, 0, -1.42]}
              >
                <mesh position={[0, 0, -0.02]} rotation={[0, Math.PI, 0]}>
                  <circleGeometry args={[1.0, 24]} />
                  <meshStandardMaterial map={textures.fanMap} metalness={0.72} roughness={0.34} side={THREE.DoubleSide} />
                </mesh>
                <mesh position={[0, 0, -0.24]} rotation={[-Math.PI / 2, 0, 0]}>
                  <coneGeometry args={[0.26, 0.42, 14]} />
                  <meshStandardMaterial color="#1a1f2b" metalness={0.5} roughness={0.35} />
                </mesh>
              </group>
            </group>
          ))}
        </group>
      ))}

      <group ref={roofRef}>
        <mesh geometry={geos.upperRoofGeo} castShadow receiveShadow>
          <meshPhysicalMaterial
            ref={roofMatRef}
            color="#ffffff"
            map={textures.fuselageMap}
            metalness={0.08}
            roughness={0.28}
            clearcoat={0.42}
            clearcoatRoughness={0.22}
            transparent={roofOpen || windowFocusMode}
            opacity={roofOpen || windowFocusMode ? 0 : 1}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>
    </group>
  );
}
