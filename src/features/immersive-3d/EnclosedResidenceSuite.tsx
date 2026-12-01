import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import { getAirbusTextures } from './airbusTextures';

interface EnclosedResidenceSuiteProps {
  encloseCeiling: boolean;
  showWalls?: boolean;
}

export function EnclosedResidenceSuite({
  encloseCeiling,
  showWalls = encloseCeiling,
}: EnclosedResidenceSuiteProps) {
  const textures = useMemo(() => getAirbusTextures(), []);

  return (
    <group position={[0, -0.2, -13.1]}>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[6.1, 0.06, 7.8]} />
        <meshStandardMaterial map={textures.woodMap} color="#593f2b" roughness={0.52} />
      </mesh>

      {encloseCeiling && (
        <mesh position={[0, 2.12, 0]} receiveShadow>
          <boxGeometry args={[6.1, 0.12, 7.8]} />
          <meshStandardMaterial color="#e8dfd2" roughness={0.58} />
        </mesh>
      )}

      {showWalls && (
        <>
          <mesh position={[-3.06, 1.06, -1.45]} receiveShadow>
            <boxGeometry args={[0.14, 2.12, 3.6]} />
            <meshStandardMaterial color="#f1e9db" roughness={0.5} />
          </mesh>
          <pointLight position={[-1.4, 1.82, 0.2]} intensity={2.1} distance={9} color="#ffe7c2" />
        </>
      )}

      <mesh position={[-0.46, 1.04, -1.9]} receiveShadow>
        <boxGeometry args={[0.1, 2.08, 3.3]} />
        <meshStandardMaterial map={textures.woodMap} color="#3d2b1d" roughness={0.42} metalness={0.12} />
      </mesh>
      <mesh position={[0.46, 1.04, 0.1]} receiveShadow>
        <boxGeometry args={[0.1, 2.08, 7.3]} />
        <meshStandardMaterial map={textures.woodMap} color="#3d2b1d" roughness={0.42} metalness={0.12} />
      </mesh>

      <mesh position={[-0.38, 0.08, 0.1]}>
        <boxGeometry args={[0.04, 0.04, 6.8]} />
        <meshStandardMaterial color="#ffe0a6" emissive="#f5be67" emissiveIntensity={2.0} />
      </mesh>
      <mesh position={[0.38, 0.08, 0.1]}>
        <boxGeometry args={[0.04, 0.04, 6.8]} />
        <meshStandardMaterial color="#ffe0a6" emissive="#f5be67" emissiveIntensity={2.0} />
      </mesh>
      <mesh position={[0, 2.02, 0.1]}>
        <boxGeometry args={[0.8, 0.05, 6.9]} />
        <meshStandardMaterial color="#fff1d6" emissive="#f0c784" emissiveIntensity={1.6} />
      </mesh>

      <group position={[-1.92, 0, -1.45]}>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[1.8, 0.05, 2.34]} />
          <meshStandardMaterial color="#ffd894" emissive="#f0b65a" emissiveIntensity={2.0} />
        </mesh>
        <RoundedBox args={[1.74, 0.28, 2.26]} radius={0.06} smoothness={1} position={[0, 0.23, 0]} receiveShadow>
          <meshStandardMaterial map={textures.leatherMap} color="#f0e7d8" roughness={0.78} />
        </RoundedBox>
        <RoundedBox args={[1.78, 0.14, 1.54]} radius={0.05} smoothness={1} position={[0, 0.41, 0.28]}>
          <meshStandardMaterial map={textures.leatherMap} color="#fbf8f3" roughness={0.82} />
        </RoundedBox>
        <mesh position={[0, 0.47, 0.78]}>
          <boxGeometry args={[1.79, 0.05, 0.44]} />
          <meshStandardMaterial map={textures.leatherMap} color="#c9a56b" roughness={0.58} />
        </mesh>
        {[-0.42, 0.42].map((px) => (
          <group key={px}>
            <RoundedBox args={[0.64, 0.16, 0.36]} radius={0.05} smoothness={1} position={[px, 0.46, -0.76]}>
              <meshStandardMaterial color="#ffffff" roughness={0.75} />
            </RoundedBox>
            <RoundedBox args={[0.56, 0.14, 0.28]} radius={0.05} smoothness={1} position={[px, 0.54, -0.52]} rotation={[0.3, 0, 0]}>
              <meshStandardMaterial color="#f6efe2" roughness={0.78} />
            </RoundedBox>
          </group>
        ))}
        <mesh position={[0, 0.82, -1.16]}>
          <boxGeometry args={[1.92, 1.15, 0.14]} />
          <meshStandardMaterial map={textures.leatherMap} color="#e5d5bc" roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.42, -1.1]}>
          <boxGeometry args={[1.86, 0.04, 0.06]} />
          <meshStandardMaterial color="#ffe4b5" emissive="#f4c472" emissiveIntensity={1.9} />
        </mesh>
        <mesh position={[1.12, 0.22, -0.86]}>
          <boxGeometry args={[0.42, 0.44, 0.42]} />
          <meshStandardMaterial map={textures.woodMap} color="#453020" roughness={0.42} />
        </mesh>
        <mesh position={[1.12, 0.56, -0.86]}>
          <sphereGeometry args={[0.11, 14, 14]} />
          <meshStandardMaterial color="#fff3dc" emissive="#ffd18a" emissiveIntensity={2.0} />
        </mesh>
        {[-0.48, 0.46].map((wz) => (
          <group key={wz} position={[-1.12, 1.05, wz]} rotation={[0, Math.PI / 2, 0]}>
            <mesh scale={[0.27, 0.36, 1]}>
              <torusGeometry args={[1, 0.15, 10, 24]} />
              <meshStandardMaterial color="#dfd1bc" roughness={0.38} />
            </mesh>
            <mesh position={[0, 0, 0.04]} scale={[0.24, 0.33, 1]}>
              <circleGeometry args={[1, 24]} />
              <meshStandardMaterial color="#8cc3f2" emissive="#76b4ec" emissiveIntensity={1.1} />
            </mesh>
          </group>
        ))}
      </group>

      <group position={[-1.98, 0, 1.65]}>
        <mesh position={[0, 0.06, 0]} receiveShadow>
          <boxGeometry args={[1.9, 0.08, 2.25]} />
          <meshStandardMaterial map={textures.travertineMap} color="#e7decb" roughness={0.28} />
        </mesh>

        <mesh position={[0, 1.06, -1.08]} receiveShadow>
          <boxGeometry args={[1.95, 2.08, 0.1]} />
          <meshStandardMaterial map={textures.travertineMap} color="#e8dfd0" roughness={0.26} metalness={0.06} />
        </mesh>

        <mesh position={[-0.94, 1.06, 0]} receiveShadow>
          <boxGeometry args={[0.12, 2.08, 2.25]} />
          <meshStandardMaterial map={textures.travertineMap} color="#ece4d5" roughness={0.28} />
        </mesh>

        <mesh position={[0.92, 1.06, 0.35]} receiveShadow>
          <boxGeometry args={[0.12, 2.08, 1.5]} />
          <meshStandardMaterial map={textures.woodMap} color="#1c1815" roughness={0.36} metalness={0.14} />
        </mesh>

        <group position={[-0.86, 1.12, 0.08]} rotation={[0, Math.PI / 2, 0]}>
          <mesh scale={[0.29, 0.38, 1]}>
            <torusGeometry args={[1, 0.14, 10, 24]} />
            <meshStandardMaterial color="#dfd3bf" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.03]} scale={[0.26, 0.35, 1]}>
            <circleGeometry args={[1, 24]} />
            <meshStandardMaterial color="#a8d5f7" emissive="#8bc3f2" emissiveIntensity={1.2} />
          </mesh>
        </group>

        <mesh position={[0.42, 1.04, -0.22]}>
          <boxGeometry args={[0.03, 1.92, 1.65]} />
          <meshStandardMaterial color="#dceef8" roughness={0.08} metalness={0.18} transparent opacity={0.24} />
        </mesh>
        <mesh position={[0.42, 1.02, 0.56]}>
          <cylinderGeometry args={[0.018, 0.018, 0.42, 10]} />
          <meshStandardMaterial color="#cfd4dc" metalness={0.92} roughness={0.16} />
        </mesh>

        <mesh position={[0, 2.08, 0]} receiveShadow>
          <boxGeometry args={[2.0, 0.08, 2.3]} />
          <meshStandardMaterial color="#efe8dc" roughness={0.48} />
        </mesh>

        <mesh position={[-0.12, 1.9, -0.42]}>
          <cylinderGeometry args={[0.24, 0.26, 0.04, 16]} />
          <meshStandardMaterial color="#18181b" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[-0.12, 1.96, -0.72]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.65, 8]} />
          <meshStandardMaterial color="#18181b" metalness={0.85} roughness={0.22} />
        </mesh>
        <mesh position={[-0.12, 1.08, -1.0]}>
          <boxGeometry args={[0.14, 0.3, 0.06]} />
          <meshStandardMaterial color="#27272a" metalness={0.88} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}
