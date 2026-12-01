import { useEffect, useMemo, useRef, useState } from 'react';
import { type ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { SkyAtmosphere } from './AtmosphericSkyAndClouds';
import { getCabinTextures } from './pbrTextures';
import type { WindowSide } from './sceneConfig';
import {
  WINDOW_BAY_X,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
  buildWindowInteriorGeometries,
} from './windowInteriorGeometry';

export type WindowShadeMode = 'open' | 'half' | 'tinted';

interface AirbusWindowInteriorProps {
  visible: boolean;
  atmosphere: SkyAtmosphere;
  shadeMode: WindowShadeMode;
  wallZ?: number;
  side?: WindowSide;
  onCycleShade: () => void;
}

const PILLAR_X = [-0.53, 0.53] as const;
const FLUTE_OFFSETS = [-0.105, -0.07, -0.035, 0, 0.035, 0.07, 0.105] as const;

export function AirbusWindowInterior({
  visible,
  atmosphere,
  shadeMode,
  wallZ = 3.85,
  side = 'port',
  onCycleShade,
}: AirbusWindowInteriorProps) {
  const textures = useMemo(() => getCabinTextures(), []);
  const geos = useMemo(() => buildWindowInteriorGeometries(), []);
  const [hoveredHero, setHoveredHero] = useState(false);

  const shadeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const barRefs = useRef<Array<THREE.Mesh | null>>([]);
  const tintMatRefs = useRef<Array<THREE.MeshPhysicalMaterial | null>>([]);

  useEffect(() => {
    return () => {
      geos.dispose();
      document.body.style.cursor = 'auto';
    };
  }, [geos]);

  useEffect(() => {
    document.body.style.cursor = visible && hoveredHero ? 'pointer' : 'auto';
  }, [visible, hoveredHero]);

  useFrame((_, rawDelta) => {
    if (!visible) {
      return;
    }
    const dt = Math.min(rawDelta, 0.05);
    const step = 1 - Math.exp(-dt * 8.0);
    const targetScaleY = shadeMode === 'half' ? 0.50 : 0.004;
    const targetTintOpacity = shadeMode === 'tinted' ? 0.66 : 0.02;
    const shadeTopY = WINDOW_HEIGHT * 0.5 + 0.02;
    const shadeHeight = WINDOW_HEIGHT - 0.02;

    for (let i = 0; i < WINDOW_BAY_X.length; i += 1) {
      const shade = shadeRefs.current[i];
      if (shade) {
        const nextScale = THREE.MathUtils.lerp(shade.scale.y, targetScaleY, step);
        shade.scale.y = Math.abs(nextScale - targetScaleY) < 0.002 ? targetScaleY : nextScale;
        shade.visible = shade.scale.y > 0.015;
        const bar = barRefs.current[i];
        if (bar) {
          bar.visible = shade.scale.y > 0.035;
          bar.position.y = shadeTopY - shade.scale.y * shadeHeight;
        }
      }
      const tintMat = tintMatRefs.current[i];
      if (tintMat) {
        tintMat.opacity = THREE.MathUtils.lerp(tintMat.opacity, targetTintOpacity, step);
      }
    }
  });

  if (!visible) {
    return null;
  }

  const isSunset = atmosphere === 'sunset';
  const isNight = atmosphere === 'night';
  const sconceIntensity = isNight ? 1.95 : isSunset ? 1.55 : 0.92;
  const skySpillIntensity = isNight ? 0.72 : isSunset ? 1.55 : 0.85;
  const skySpillColor = isNight ? '#7aa4de' : isSunset ? '#ff9d56' : '#c6e2ff';

  const handleHeroClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onCycleShade();
  };

  return (
    <group
      position={[side === 'starboard' ? 3.12 : -3.12, 1.82, wallZ]}
      rotation={[0, side === 'starboard' ? -Math.PI / 2 : Math.PI / 2, 0]}
    >
      {/* Sculpted triple-bay widebody ivory leather cabin sidewall */}
      <mesh geometry={geos.wallGeo} receiveShadow>
        <meshStandardMaterial
          map={textures.fabricMap}
          bumpMap={textures.fabricBump}
          bumpScale={0.008}
          color="#ddd3c2"
          roughness={0.56}
          metalness={0.04}
        />
      </mesh>

      {/* Curved upper overhead stowage valence & warm recessed amber LED cove lighting */}
      <mesh geometry={geos.ceilingValenceGeo} receiveShadow>
        <meshStandardMaterial
          map={textures.fabricMap}
          color="#e5dccb"
          roughness={0.52}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 0.59, 0.34]}>
        <boxGeometry args={[5.9, 0.028, 0.035]} />
        <meshStandardMaterial
          color="#ffdfb0"
          emissive={isNight || isSunset ? '#ff9f4a' : '#ffcf86'}
          emissiveIntensity={isNight ? 3.1 : isSunset ? 2.4 : 1.35}
          roughness={0.2}
        />
      </mesh>

      {/* Window reveal assemblies: bevel, champagne brass bezel, rubber seal, multi-pane & shade */}
      {WINDOW_BAY_X.map((bx, idx) => {
        const isHero = idx === 1;
        return (
          <group key={bx} position={[bx, 0, 0]}>
            <mesh geometry={geos.outerBezelGeo} position={[0, 0, 0.19]} receiveShadow>
              <meshStandardMaterial
                color={hoveredHero && isHero ? '#efe6d6' : '#e6dccb'}
                roughness={0.34}
                metalness={0.08}
              />
            </mesh>
            <mesh geometry={geos.brassTrimGeo} position={[0, 0, 0.31]}>
              <meshStandardMaterial color="#d2b47c" metalness={0.82} roughness={0.22} />
            </mesh>
            <mesh geometry={geos.gasketGeo} position={[0, 0, 0.03]}>
              <meshStandardMaterial color="#232832" roughness={0.78} metalness={0.08} />
            </mesh>

            {/* Outer curved pressure pane */}
            <mesh geometry={geos.paneGeo} position={[0, 0, 0.025]}>
              <meshPhysicalMaterial
                color="#e4f2ff"
                roughness={0.05}
                metalness={0.06}
                clearcoat={1}
                clearcoatRoughness={0.04}
                transparent
                opacity={0.08}
                depthWrite={false}
              />
            </mesh>

            {/* Electrochromic smart-tint middle layer */}
            <mesh geometry={geos.paneGeo} position={[0, 0, 0.065]}>
              <meshPhysicalMaterial
                ref={(el) => {
                  tintMatRefs.current[idx] = el;
                }}
                color={isNight ? '#040a18' : isSunset ? '#1f163b' : '#0b254a'}
                roughness={0.08}
                metalness={0.14}
                clearcoat={0.85}
                transparent
                opacity={0.02}
                depthWrite={false}
              />
            </mesh>

            {/* Inner scratch pane + clickable hero hotspot */}
            <mesh
              geometry={geos.paneGeo}
              position={[0, 0, 0.115]}
              onClick={isHero ? handleHeroClick : undefined}
              onPointerOver={isHero ? () => setHoveredHero(true) : undefined}
              onPointerOut={isHero ? () => setHoveredHero(false) : undefined}
            >
              <meshPhysicalMaterial
                color="#ffffff"
                roughness={0.04}
                metalness={0.04}
                clearcoat={1}
                clearcoatRoughness={0.03}
                transparent
                opacity={0.04}
                depthWrite={false}
              />
            </mesh>

            {/* Authentic frosted bottom cabin-pressure breather vent pinhole on hero pane */}
            {isHero && (
              <mesh position={[0, -0.34, 0.12]}>
                <ringGeometry args={[0.008, 0.015, 20]} />
                <meshStandardMaterial
                  color="#eef5ff"
                  roughness={0.4}
                  transparent
                  opacity={0.42}
                  depthWrite={false}
                />
              </mesh>
            )}

            {/* Upper recessed shade valance bar tucked cleanly behind upper bezel arch */}
            <mesh position={[0, WINDOW_HEIGHT * 0.5 + 0.035, 0.168]}>
              <boxGeometry args={[WINDOW_WIDTH - 0.06, 0.024, 0.034]} />
              <meshStandardMaterial color="#d2b47c" metalness={0.78} roughness={0.26} />
            </mesh>

            {/* Animated pleated motorized blind + brushed champagne pull rod */}
            <mesh
              ref={(el) => {
                shadeRefs.current[idx] = el;
              }}
              visible={false}
              geometry={geos.shadePanelGeo}
              position={[0, WINDOW_HEIGHT * 0.5 + 0.02, 0.165]}
              scale={[1, 0.004, 1]}
              onClick={isHero ? handleHeroClick : undefined}
              onPointerOver={isHero ? () => setHoveredHero(true) : undefined}
              onPointerOut={isHero ? () => setHoveredHero(false) : undefined}
            >
              <meshStandardMaterial
                color="#dfd3c2"
                roughness={0.58}
                metalness={0.04}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh
              ref={(el) => {
                barRefs.current[idx] = el;
              }}
              visible={false}
              position={[0, WINDOW_HEIGHT * 0.5 + 0.015, 0.172]}
            >
              <boxGeometry args={[WINDOW_WIDTH - 0.03, 0.022, 0.032]} />
              <meshStandardMaterial color="#ccb07a" metalness={0.85} roughness={0.22} />
            </mesh>
          </group>
        );
      })}

      {/* Fluted dark walnut architectural mullions & brushed brass inlays between bays */}
      {PILLAR_X.map((px) => (
        <group key={px} position={[px, 0, 0.255]}>
          <mesh>
            <boxGeometry args={[0.25, 1.18, 0.045]} />
            <meshStandardMaterial map={textures.woodMap} color="#402b1c" roughness={0.42} metalness={0.08} />
          </mesh>
          {FLUTE_OFFSETS.map((fx) => (
            <mesh key={fx} position={[fx, 0, 0.024]}>
              <cylinderGeometry args={[0.011, 0.011, 1.15, 8]} />
              <meshStandardMaterial map={textures.woodMap} color="#543824" roughness={0.38} metalness={0.1} />
            </mesh>
          ))}
          {[-0.128, 0.128].map((tx) => (
            <mesh key={tx} position={[tx, 0, 0.02]}>
              <boxGeometry args={[0.012, 1.18, 0.032]} />
              <meshStandardMaterial color="#cfae74" metalness={0.84} roughness={0.22} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Illuminated First-Suite alabaster & brass reading sconce on forward walnut pillar */}
      <group position={[0.53, 0.06, 0.305]}>
        <mesh>
          <boxGeometry args={[0.072, 0.22, 0.024]} />
          <meshStandardMaterial color="#cba96d" metalness={0.86} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.02, 0.045]}>
          <cylinderGeometry args={[0.032, 0.036, 0.145, 16]} />
          <meshStandardMaterial
            color="#fff3dc"
            emissive="#ffbd6b"
            emissiveIntensity={isNight ? 2.2 : isSunset ? 1.85 : 0.95}
            roughness={0.32}
          />
        </mesh>
        <mesh position={[0, 0.095, 0.045]}>
          <cylinderGeometry args={[0.034, 0.034, 0.014, 16]} />
          <meshStandardMaterial color="#cba96d" metalness={0.86} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.055, 0.045]}>
          <cylinderGeometry args={[0.038, 0.032, 0.014, 16]} />
          <meshStandardMaterial color="#cba96d" metalness={0.86} roughness={0.2} />
        </mesh>
      </group>

      {/* Sculpted dark-walnut window console ledge, brass bullnose trim & under-ledge glow */}
      <mesh position={[0, -0.58, 0.44]} receiveShadow castShadow>
        <boxGeometry args={[5.4, 0.068, 0.48]} />
        <meshStandardMaterial map={textures.woodMap} color="#452e1e" roughness={0.32} metalness={0.1} />
      </mesh>
      <mesh position={[0, -0.58, 0.684]}>
        <boxGeometry args={[5.4, 0.024, 0.016]} />
        <meshStandardMaterial color="#cfb077" metalness={0.86} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.625, 0.44]}>
        <boxGeometry args={[5.2, 0.018, 0.04]} />
        <meshStandardMaterial
          color="#ffd8a4"
          emissive={isNight || isSunset ? '#ff9843' : '#f7ca82'}
          emissiveIntensity={isNight ? 2.25 : isSunset ? 1.75 : 0.95}
        />
      </mesh>

      {/* Suite lower-left cream leather bolster armrest */}
      <mesh position={[-0.64, -0.56, 0.72]} rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[0.075, 0.44, 6, 12]} />
        <meshStandardMaterial
          map={textures.fabricMap}
          color="#dfd4c2"
          roughness={0.48}
          metalness={0.04}
        />
      </mesh>

      {/* First-Suite signature brass coaster & crystal champagne flute on forward sill */}
      <group position={[0.52, -0.546, 0.56]}>
        <mesh position={[0, 0.005, 0]}>
          <cylinderGeometry args={[0.052, 0.054, 0.009, 24]} />
          <meshStandardMaterial color="#c9a86d" metalness={0.88} roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.013, 0]}>
          <cylinderGeometry args={[0.032, 0.035, 0.006, 20]} />
          <meshPhysicalMaterial color="#eef6ff" roughness={0.04} clearcoat={1} transparent opacity={0.55} />
        </mesh>
        <mesh position={[0, 0.068, 0]}>
          <cylinderGeometry args={[0.0045, 0.0065, 0.11, 12]} />
          <meshPhysicalMaterial color="#eef6ff" roughness={0.04} clearcoat={1} transparent opacity={0.6} />
        </mesh>
        <mesh position={[0, 0.175, 0]}>
          <cylinderGeometry args={[0.028, 0.008, 0.115, 20, 1, true]} />
          <meshPhysicalMaterial
            color="#f5fbff"
            roughness={0.03}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.02}
            transparent
            opacity={0.34}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, 0.165, 0]}>
          <cylinderGeometry args={[0.024, 0.01, 0.072, 18]} />
          <meshStandardMaterial
            color="#f3c669"
            emissive="#8a5a14"
            emissiveIntensity={0.25}
            roughness={0.12}
            transparent
            opacity={0.78}
          />
        </mesh>
      </group>

      {/* Warm interior sconce wash + outside sky-spill light kissing the window reveal */}
      <pointLight position={[0.53, 0.12, 0.85]} intensity={sconceIntensity} distance={3.8} color="#ffca84" />
      <pointLight
        position={[0, 0.04, -0.22]}
        intensity={skySpillIntensity}
        distance={2.8}
        color={skySpillColor}
      />
    </group>
  );
}
