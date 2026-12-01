import { useEffect, useMemo, useRef } from 'react';
import { Environment, Lightformer } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type SkyAtmosphere = 'day' | 'sunset' | 'night';

export function nextSkyAtmosphere(current: SkyAtmosphere): SkyAtmosphere {
  if (current === 'day') return 'sunset';
  if (current === 'sunset') return 'night';
  return 'day';
}

const SKY_VERTEX_SHADER = `
varying vec3 vViewDir;

void main() {
  vec4 worldPosition = modelMatrix * vec4(position, 1.0);
  vViewDir = worldPosition.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const SKY_FRAGMENT_SHADER = `
precision mediump float;

varying vec3 vViewDir;

uniform sampler2D uNoiseMap;
uniform vec3 uZenithColor;
uniform vec3 uUpperSkyColor;
uniform vec3 uMidSkyColor;
uniform vec3 uHorizonColor;
uniform vec3 uBelowGlowColor;
uniform vec3 uBelowMidColor;
uniform vec3 uNadirColor;
uniform vec3 uSunColor;
uniform vec3 uSunCoreColor;
uniform vec3 uSunDirection;
uniform float uTime;
uniform float uIsSunset;
uniform float uIsNight;

float starHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec3 dir = normalize(vViewDir);
  float h = dir.y;
  vec3 sunDir = normalize(uSunDirection);
  float sunDot = max(dot(dir, sunDir), 0.0);

  vec2 hDir = dir.xz;
  float hLen = length(hDir);
  vec2 hDirNorm = hLen > 0.0001 ? hDir / hLen : vec2(0.0, 1.0);
  vec2 sunHoriz = normalize(sunDir.xz);
  float sunAzimuth = pow(max(dot(hDirNorm, sunHoriz), 0.0), 2.0) * smoothstep(0.0, 0.15, hLen);

  float up = max(h, 0.0);
  float down = max(-h, 0.0);

  vec3 upperSky = mix(uHorizonColor, uMidSkyColor, smoothstep(0.0, 0.13, up));
  upperSky = mix(upperSky, uUpperSkyColor, smoothstep(0.10, 0.34, up));
  upperSky = mix(upperSky, uZenithColor, smoothstep(0.30, 0.78, up));

  vec3 lowerDeck = mix(uHorizonColor, uBelowGlowColor, smoothstep(0.0, 0.10, down));
  lowerDeck = mix(lowerDeck, uBelowMidColor, smoothstep(0.08, 0.36, down));
  lowerDeck = mix(lowerDeck, uNadirColor, smoothstep(0.34, 0.88, down));

  vec3 col = mix(lowerDeck, upperSky, smoothstep(-0.04, 0.04, h));

  float horizonBand = exp(-abs(h - 0.01) * (uIsSunset > 0.5 ? 7.2 : 9.5));
  float bandStrength = uIsNight > 0.5 ? 0.22 : (uIsSunset > 0.5 ? 0.92 : 0.28);
  col += uSunColor * horizonBand * (0.14 + 0.50 * sunAzimuth) * bandStrength;

  if (h < 0.03) {
    float proj = 1.0 / (down + 0.34);
    vec2 cloudUv = dir.xz * proj * 0.24 + vec2(0.0, uTime * 0.005);
    float n1 = texture2D(uNoiseMap, cloudUv).r;
    float n2 = texture2D(uNoiseMap, cloudUv * 2.15 + vec2(0.37, -uTime * 0.003)).r;
    float cloudDensity = n1 * 0.68 + n2 * 0.32;
    float belowFade = smoothstep(0.0, 0.09, down);
    float cloudMask = smoothstep(0.38, 0.76, cloudDensity) * belowFade;
    vec3 sunsetCloudBase = mix(uBelowMidColor * 1.18, uBelowGlowColor * 1.06, smoothstep(0.42, 0.82, n2));
    vec3 sunsetCloud = mix(sunsetCloudBase, uHorizonColor * 1.08, 0.28 + 0.58 * sunAzimuth);
    vec3 nightCloud = mix(uBelowMidColor * 1.15, uHorizonColor * 0.85, 0.25 + 0.55 * sunAzimuth);
    vec3 cloudTint = uIsNight > 0.5 ? nightCloud : mix(vec3(0.95, 0.97, 1.0), sunsetCloud, uIsSunset);
    float cloudAlpha = uIsNight > 0.5 ? 0.42 : (uIsSunset > 0.5 ? 0.46 : 0.50);
    col = mix(col, cloudTint, cloudMask * cloudAlpha);
  }

  if (h > 0.015) {
    float proj = 1.0 / (up + 0.24);
    vec2 cirrusUv = dir.xz * proj * vec2(0.14, 0.36) + vec2(uTime * 0.003, 0.0);
    float c = texture2D(uNoiseMap, cirrusUv).r * 0.65 + texture2D(uNoiseMap, cirrusUv * 2.3 + vec2(0.21, 0.43)).r * 0.35;
    float cirrusMask = smoothstep(0.56, 0.84, c) * smoothstep(0.02, 0.13, up) * (1.0 - smoothstep(0.30, 0.64, up));
    vec3 cirrusCol = uIsNight > 0.5 ? vec3(0.22, 0.31, 0.48) : mix(vec3(0.96, 0.98, 1.0), mix(uHorizonColor, uSunColor, 0.55), uIsSunset);
    col = mix(col, cirrusCol, cirrusMask * (uIsNight > 0.5 ? 0.2 : (uIsSunset > 0.5 ? 0.34 : 0.25)));
  }

  if (uIsNight > 0.5 && h > 0.03) {
    vec2 starUv = vec2(atan(dir.z, dir.x), asin(clamp(h, -1.0, 1.0))) * vec2(38.0, 56.0);
    vec2 cell = floor(starUv);
    vec2 fracUv = fract(starUv) - 0.5;
    float rnd = starHash(cell);
    if (rnd > 0.965) {
      vec2 jitter = vec2(starHash(cell + 13.7), starHash(cell + 71.3)) - 0.5;
      float dist = length(fracUv - jitter * 0.55);
      float twinkle = 0.68 + 0.32 * sin(uTime * (1.6 + rnd * 2.4) + rnd * 30.0);
      float starGlow = smoothstep(0.16, 0.015, dist) * twinkle * smoothstep(0.03, 0.22, h);
      col += mix(vec3(0.82, 0.9, 1.0), vec3(1.0, 0.95, 0.86), fract(rnd * 97.0)) * starGlow * 1.15;
    }
  }

  float aboveCloudLine = smoothstep(-0.04, 0.025, h);
  float wideHalo = pow(sunDot, 5.0) * (uIsNight > 0.5 ? 0.16 : (uIsSunset > 0.5 ? 0.42 : 0.15));
  float midCorona = pow(sunDot, 28.0) * (uIsNight > 0.5 ? 0.28 : (uIsSunset > 0.5 ? 0.56 : 0.24));
  float innerCorona = pow(sunDot, 140.0) * (uIsNight > 0.5 ? 0.42 : (uIsSunset > 0.5 ? 0.72 : 0.35));
  float sunDisc = smoothstep(0.99945, 0.99982, sunDot) * (uIsNight > 0.5 ? 1.05 : 1.35);

  col += uSunColor * (wideHalo + midCorona) * aboveCloudLine;
  col += uSunCoreColor * (innerCorona + sunDisc) * smoothstep(-0.012, 0.018, h);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

interface CloudPuffSpec {
  position: [number, number, number];
  scale: [number, number, number];
  sunsetColor: string;
  dayColor: string;
  opacity: number;
}

const CLOUD_PUFFS: CloudPuffSpec[] = [
  { position: [-28, -14, -24], scale: [32, 13, 1], sunsetColor: '#e9ab84', dayColor: '#f5f9ff', opacity: 0.26 },
  { position: [24, -16, -14], scale: [36, 14, 1], sunsetColor: '#b98997', dayColor: '#edf4fe', opacity: 0.22 },
  { position: [-18, -17, 18], scale: [34, 13, 1], sunsetColor: '#e29d77', dayColor: '#f0f6ff', opacity: 0.24 },
  { position: [30, -15, 24], scale: [30, 12, 1], sunsetColor: '#a47d94', dayColor: '#e8f1fc', opacity: 0.22 },
  { position: [-42, -12, 4], scale: [28, 11, 1], sunsetColor: '#f2b789', dayColor: '#ffffff', opacity: 0.24 },
  { position: [4, -18, -38], scale: [36, 14, 1], sunsetColor: '#ce9285', dayColor: '#f3f8ff', opacity: 0.22 },
  { position: [6, -19, 36], scale: [34, 13, 1], sunsetColor: '#c78b83', dayColor: '#eef5ff', opacity: 0.2 },
  { position: [-34, -8.5, 14], scale: [26, 9, 1], sunsetColor: '#f4b988', dayColor: '#ffffff', opacity: 0.28 },
  { position: [-52, -10.5, 22], scale: [34, 12, 1], sunsetColor: '#eba67b', dayColor: '#f6faff', opacity: 0.24 },
  { position: [-46, -13.5, -8], scale: [30, 11, 1], sunsetColor: '#df9c7a', dayColor: '#edf5ff', opacity: 0.22 },
  { position: [-62, -7.2, 6], scale: [38, 12, 1], sunsetColor: '#f6c391', dayColor: '#ffffff', opacity: 0.22 },
  { position: [-26, -12, 28], scale: [28, 10, 1], sunsetColor: '#d49482', dayColor: '#eff6ff', opacity: 0.23 },
  { position: [-32, -9.5, -18], scale: [30, 10, 1], sunsetColor: '#f0b282', dayColor: '#ffffff', opacity: 0.25 },
  { position: [-48, -11.5, -28], scale: [36, 12, 1], sunsetColor: '#e49f7b', dayColor: '#f3f8ff', opacity: 0.24 },
  { position: [-38, -13.5, -36], scale: [32, 11, 1], sunsetColor: '#cf8f7f', dayColor: '#edf5ff', opacity: 0.22 },
];

function createCloudPuffTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 128, 128);
    const puffs: Array<[number, number, number, number]> = [
      [64, 68, 52, 0.55],
      [42, 72, 36, 0.42],
      [86, 70, 38, 0.42],
      [58, 52, 34, 0.38],
      [74, 56, 32, 0.36],
    ];
    for (const [cx, cy, r, alpha] of puffs) {
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
      grad.addColorStop(0.52, `rgba(255, 255, 255, ${alpha * 0.42})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createSeamlessCloudNoiseTexture(): THREE.DataTexture {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  const hash = (ix: number, iy: number, period: number) => {
    const x = ((ix % period) + period) % period;
    const y = ((iy % period) + period) % period;
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  };
  const tileNoise = (u: number, v: number, freq: number) => {
    const fx = u * freq;
    const fy = v * freq;
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const tx = fx - x0;
    const ty = fy - y0;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);
    const a = hash(x0, y0, freq);
    const b = hash(x0 + 1, y0, freq);
    const c = hash(x0, y0 + 1, freq);
    const d = hash(x0 + 1, y0 + 1, freq);
    return (a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy;
  };

  for (let y = 0; y < size; y += 1) {
    const v = y / size;
    for (let x = 0; x < size; x += 1) {
      const u = x / size;
      const val =
        tileNoise(u, v, 4) * 0.55 +
        tileNoise(u, v, 8) * 0.28 +
        tileNoise(u, v, 16) * 0.17;
      const byte = Math.max(0, Math.min(255, Math.round(val * 255)));
      const idx = (y * size + x) * 4;
      data[idx] = byte;
      data[idx + 1] = byte;
      data[idx + 2] = byte;
      data[idx + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}

interface AtmosphericSkyAndCloudsProps {
  atmosphere: SkyAtmosphere;
}

export function AtmosphericSkyAndClouds({ atmosphere }: AtmosphericSkyAndCloudsProps) {
  const cloudBankRef = useRef<THREE.Group | null>(null);
  const { gl } = useThree();
  const isSunset = atmosphere === 'sunset';

  const cloudTexture = useMemo(() => createCloudPuffTexture(), []);
  const noiseTexture = useMemo(() => createSeamlessCloudNoiseTexture(), []);

  useEffect(() => {
    return () => {
      cloudTexture.dispose();
      noiseTexture.dispose();
    };
  }, [cloudTexture, noiseTexture]);

  const skyUniforms = useMemo(
    () => ({
      uNoiseMap: { value: noiseTexture },
      uZenithColor: { value: new THREE.Color('#1B5299') },
      uUpperSkyColor: { value: new THREE.Color('#4284CA') },
      uMidSkyColor: { value: new THREE.Color('#7BB4E8') },
      uHorizonColor: { value: new THREE.Color('#DFEEFA') },
      uBelowGlowColor: { value: new THREE.Color('#CFE3F6') },
      uBelowMidColor: { value: new THREE.Color('#8EB5DC') },
      uNadirColor: { value: new THREE.Color('#5E8BC0') },
      uSunColor: { value: new THREE.Color('#FFE7BD') },
      uSunCoreColor: { value: new THREE.Color('#FFFDF5') },
      uSunDirection: { value: new THREE.Vector3(-0.55, 0.32, 0.72).normalize() },
      uTime: { value: 0 },
      uIsSunset: { value: 0 },
      uIsNight: { value: 0 },
    }),
    []
  );

  useEffect(() => {
    const isNight = atmosphere === 'night';
    gl.toneMappingExposure = isNight ? 1.0 : isSunset ? 1.06 : 1.02;

    if (isNight) {
      skyUniforms.uZenithColor.value.set('#030816');
      skyUniforms.uUpperSkyColor.value.set('#08132B');
      skyUniforms.uMidSkyColor.value.set('#112244');
      skyUniforms.uHorizonColor.value.set('#1C345A');
      skyUniforms.uBelowGlowColor.value.set('#13223E');
      skyUniforms.uBelowMidColor.value.set('#0B152B');
      skyUniforms.uNadirColor.value.set('#060D1E');
      skyUniforms.uSunColor.value.set('#8BB4E8');
      skyUniforms.uSunCoreColor.value.set('#F2F7FF');
      skyUniforms.uSunDirection.value.set(-0.72, 0.22, 0.62).normalize();
      skyUniforms.uIsSunset.value = 0;
      skyUniforms.uIsNight.value = 1;
    } else if (isSunset) {
      skyUniforms.uZenithColor.value.set('#0E2142');
      skyUniforms.uUpperSkyColor.value.set('#284574');
      skyUniforms.uMidSkyColor.value.set('#93576D');
      skyUniforms.uHorizonColor.value.set('#F4A868');
      skyUniforms.uBelowGlowColor.value.set('#E39664');
      skyUniforms.uBelowMidColor.value.set('#5C5478');
      skyUniforms.uNadirColor.value.set('#212E4B');
      skyUniforms.uSunColor.value.set('#FFB05E');
      skyUniforms.uSunCoreColor.value.set('#FFF5DC');
      skyUniforms.uSunDirection.value.set(-0.77, 0.048, 0.57).normalize();
      skyUniforms.uIsSunset.value = 1;
      skyUniforms.uIsNight.value = 0;
    } else {
      skyUniforms.uZenithColor.value.set('#1B5299');
      skyUniforms.uUpperSkyColor.value.set('#4284CA');
      skyUniforms.uMidSkyColor.value.set('#7BB4E8');
      skyUniforms.uHorizonColor.value.set('#DFEEFA');
      skyUniforms.uBelowGlowColor.value.set('#CFE3F6');
      skyUniforms.uBelowMidColor.value.set('#8EB5DC');
      skyUniforms.uNadirColor.value.set('#5E8BC0');
      skyUniforms.uSunColor.value.set('#FFE7BD');
      skyUniforms.uSunCoreColor.value.set('#FFFDF5');
      skyUniforms.uSunDirection.value.set(-0.55, 0.32, 0.72).normalize();
      skyUniforms.uIsSunset.value = 0;
      skyUniforms.uIsNight.value = 0;
    }
  }, [gl, atmosphere, isSunset, skyUniforms]);

  const isNight = atmosphere === 'night';

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    skyUniforms.uTime.value += dt;
    if (cloudBankRef.current) {
      cloudBankRef.current.position.z += dt * 1.9;
      if (cloudBankRef.current.position.z > 32) {
        cloudBankRef.current.position.z = -32;
      }
    }
  });

  return (
    <>
      <color attach="background" args={[isNight ? '#030816' : isSunset ? '#1C2A45' : '#6AA3DD']} />

      <mesh scale={[340, 340, 340]} frustumCulled={false}>
        <sphereGeometry args={[1, 32, 24]} />
        <shaderMaterial
          vertexShader={SKY_VERTEX_SHADER}
          fragmentShader={SKY_FRAGMENT_SHADER}
          uniforms={skyUniforms}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      <Environment key={atmosphere} resolution={64} frames={1}>
        <Lightformer
          form="ring"
          intensity={isNight ? 0.55 : isSunset ? 1.5 : 2.0}
          position={[0, 18, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={26}
          color={isNight ? '#4f6e9e' : isSunset ? '#b8c4e0' : '#fff5e4'}
        />
        <Lightformer
          form="rect"
          intensity={isNight ? 1.35 : isSunset ? 3.0 : 2.6}
          position={[-34, isNight ? 12 : isSunset ? 7 : 15, 28]}
          rotation={[0, Math.PI * 0.75, 0]}
          scale={[28, 12, 1]}
          color={isNight ? '#7da6dc' : isSunset ? '#ffae66' : '#ffe6bd'}
        />
        <Lightformer
          form="rect"
          intensity={isNight ? 0.65 : isSunset ? 1.45 : 1.3}
          position={[28, 12, -24]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={[24, 10, 1]}
          color={isNight ? '#5f7eab' : isSunset ? '#f2c7a2' : '#d8eafb'}
        />
        <Lightformer
          form="rect"
          intensity={isNight ? 0.45 : isSunset ? 0.95 : 1.2}
          position={[0, -14, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[48, 48, 1]}
          color={isNight ? '#1b2b4a' : isSunset ? '#584b68' : '#a8cceb'}
        />
      </Environment>

      <ambientLight intensity={isNight ? 0.28 : isSunset ? 0.44 : 0.56} color={isNight ? '#6d85ad' : isSunset ? '#d6cde0' : '#f2f7fd'} />
      <hemisphereLight
        args={[
          isNight ? '#42608e' : isSunset ? '#8da3ce' : '#b8dcff',
          isNight ? '#1d273c' : isSunset ? '#785144' : '#8b7b6a',
          isNight ? 0.52 : isSunset ? 0.85 : 0.92,
        ]}
      />
      <directionalLight
        position={isSunset ? [34, 18, -22] : [40, 34, -26]}
        intensity={isNight ? 0.95 : isSunset ? 2.15 : 2.45}
        color={isNight ? '#a6c4eb' : isSunset ? '#ffd0a1' : '#fff3dc'}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={8}
        shadow-camera-far={120}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-bias={-0.0003}
        shadow-normalBias={0.08}
      />
      <directionalLight
        position={[-38, isSunset ? 9 : 16, 30]}
        intensity={isNight ? 0.72 : isSunset ? 1.25 : 0.7}
        color={isNight ? '#7da5d9' : isSunset ? '#ff9d5c' : '#a8cef2'}
      />

      <group ref={cloudBankRef}>
        {CLOUD_PUFFS.map((puff, index) => (
          <sprite key={index} position={puff.position} scale={puff.scale}>
            <spriteMaterial
              map={cloudTexture}
              color={isNight ? '#213659' : isSunset ? puff.sunsetColor : puff.dayColor}
              transparent
              opacity={isNight ? puff.opacity + 0.08 : isSunset ? puff.opacity : puff.opacity + 0.14}
              depthWrite={false}
            />
          </sprite>
        ))}
      </group>
    </>
  );
}
