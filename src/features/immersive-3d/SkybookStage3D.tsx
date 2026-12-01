import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useThemeStore } from '@/core/store/themeStore';
import type { Seat } from '@/core/types/api';
import { AirbusA380Model } from './AirbusA380Model';
import type { AircraftVariant } from './airbusGeometry';
import { disposeAirbusTextures } from './airbusTextures';
import { AirbusWindowInterior, type WindowShadeMode } from './AirbusWindowInterior';
import { AtmosphericSkyAndClouds, type SkyAtmosphere } from './AtmosphericSkyAndClouds';
import { type CabinAmbienceController, createCabinAmbienceController } from './cabinAudio';
import { CinematicCameraRig } from './CinematicCameraRig';
import { DetailedCabinSeats } from './DetailedCabinSeats';
import { EnclosedResidenceSuite } from './EnclosedResidenceSuite';
import { disposeCabinTextures } from './pbrTextures';
import { CHAPTERS, WINDOW_ZONES, type SceneChapter, type WindowSide, type WindowZone } from './sceneConfig';
import { WindowViewHud } from './WindowViewHud';

interface SkybookStage3DProps {
  chapter: SceneChapter;
  seats: Seat[];
  basePrice: number;
  currency: string;
  hasResidenceSuite: boolean;
  aircraftVariant?: AircraftVariant;
  selectedSeatNumbers: string[];
  focusedSeat: Seat | null;
  atmosphere?: SkyAtmosphere;
  onToggleSeat: (seat: Seat) => void;
  onFocusSeat: (seat: Seat) => void;
}

let activeCanvasInstances = 0;

function AircraftFlightMotion({
  activeCruise,
  windowView,
  children,
}: {
  activeCruise: boolean;
  windowView: boolean;
  children: React.ReactNode;
}) {
  const groupRef = useRef<THREE.Group | null>(null);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) {
      return;
    }
    const step = 1 - Math.exp(-Math.min(delta, 0.05) * 4);
    const t = clock.getElapsedTime();
    const targetY = activeCruise ? Math.sin(t * 0.8) * 0.25 : windowView ? Math.sin(t * 0.65) * 0.07 : 0;
    const targetRoll = activeCruise ? Math.sin(t * 0.45) * 0.025 : windowView ? Math.sin(t * 0.38) * 0.005 : 0;
    const targetPitch = activeCruise ? 0.055 : windowView ? 0.012 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, step);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRoll, step);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetPitch, step);
  });

  return <group ref={groupRef}>{children}</group>;
}

export function SkybookStage3D({
  chapter,
  seats,
  basePrice,
  currency,
  hasResidenceSuite,
  aircraftVariant = 'A380',
  selectedSeatNumbers,
  focusedSeat,
  atmosphere,
  onToggleSeat,
  onFocusSeat,
}: SkybookStage3DProps) {
  const themeMode = useThemeStore((s) => s.mode);
  const activeAtmosphere: SkyAtmosphere = atmosphere ?? (themeMode === 'dark' ? 'sunset' : 'day');
  const [contextLost, setContextLost] = useState(false);
  const [remountKey, setRemountKey] = useState(0);
  const [shadeMode, setShadeMode] = useState<WindowShadeMode>('open');
  const [windowZone, setWindowZone] = useState<WindowZone>('wing');
  const [windowSide, setWindowSide] = useState<WindowSide>('port');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioCtrlRef = useRef<CabinAmbienceController | null>(null);
  const canvasDomRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!focusedSeat) {
      return;
    }
    setWindowSide(focusedSeat.positionX > 0 ? 'starboard' : 'port');
    if (focusedSeat.positionZ < -1) {
      setWindowZone('forward');
    } else if (focusedSeat.positionZ > 6.2) {
      setWindowZone('aft');
    } else {
      setWindowZone('wing');
    }
  }, [focusedSeat]);

  useEffect(() => {
    if (chapter !== 'WINDOW_PASS' && audioEnabled) {
      audioCtrlRef.current?.stop();
      setAudioEnabled(false);
    }
  }, [chapter, audioEnabled]);

  useEffect(() => {
    return () => {
      audioCtrlRef.current?.stop();
      audioCtrlRef.current = null;
    };
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (!audioCtrlRef.current) {
      audioCtrlRef.current = createCabinAmbienceController();
    }
    if (audioEnabled) {
      audioCtrlRef.current.stop();
      setAudioEnabled(false);
    } else {
      audioCtrlRef.current.start();
      setAudioEnabled(true);
    }
  }, [audioEnabled]);

  const handleCycleShade = useCallback(() => {
    setShadeMode((prev) => (prev === 'open' ? 'half' : prev === 'half' ? 'tinted' : 'open'));
  }, []);

  const def = CHAPTERS[chapter];
  const showResidenceWalls =
    chapter === 'RESIDENCE_CORRIDOR' ||
    chapter === 'RESIDENCE_BEDROOM' ||
    chapter === 'RESIDENCE_SHOWER';
  const encloseResidenceCeiling =
    chapter === 'RESIDENCE_CORRIDOR' || chapter === 'RESIDENCE_SHOWER';

  useEffect(() => {
    activeCanvasInstances += 1;
    return () => {
      activeCanvasInstances = Math.max(0, activeCanvasInstances - 1);
      if (activeCanvasInstances === 0) {
        disposeAirbusTextures();
        disposeCabinTextures();
      }
    };
  }, []);

  const handleCreated = useCallback(({ gl }: { gl: THREE.WebGLRenderer }) => {
    const dom = gl.domElement;
    canvasDomRef.current = dom;
    const onLost = (event: Event) => {
      event.preventDefault();
      setContextLost(true);
    };
    const onRestored = () => {
      setContextLost(false);
    };
    dom.addEventListener('webglcontextlost', onLost, false);
    dom.addEventListener('webglcontextrestored', onRestored, false);
  }, []);

  useEffect(() => {
    return () => {
      canvasDomRef.current = null;
    };
  }, [remountKey]);

  const focusPoint = useMemo<[number, number, number] | null>(() => {
    if (!focusedSeat) {
      return null;
    }
    return [focusedSeat.positionX, focusedSeat.positionY, focusedSeat.positionZ];
  }, [focusedSeat]);

  if (contextLost) {
    return (
      <div
        role="alert"
        style={{
          height: '100%',
          display: 'grid',
          placeItems: 'center',
          padding: '2rem',
          textAlign: 'center',
          background: '#0E1B2A',
          color: '#F7F5F0',
        }}
      >
        <div>
          <p style={{ fontSize: '0.95rem', marginBottom: '0.9rem', color: '#B8C5D4' }}>
            The 3D graphics context was paused by your browser to conserve GPU memory.
          </p>
          <button
            type="button"
            onClick={() => {
              setContextLost(false);
              setRemountKey((k) => k + 1);
            }}
            style={{
              padding: '0.55rem 1.15rem',
              borderRadius: '6px',
              border: '1px solid #D7BC8D',
              background: '#FAF8F4',
              color: '#0E1B2A',
              fontWeight: 600,
              fontSize: '0.84rem',
            }}
          >
            Restore 3D Cabin View
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <Canvas
        key={remountKey}
        shadows
        dpr={[1, 1.35]}
        onCreated={handleCreated}
        camera={{ position: CHAPTERS.CRUISE.position, fov: CHAPTERS.CRUISE.fov, near: 0.15, far: 900 }}
        gl={{
          antialias: true,
          stencil: false,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: activeAtmosphere === 'sunset' ? 1.06 : activeAtmosphere === 'night' ? 1.0 : 1.02,
        }}
        style={{ width: '100%', height: '100%' }}
      >
        <Suspense fallback={null}>
          <AtmosphericSkyAndClouds atmosphere={activeAtmosphere} />
          <AircraftFlightMotion activeCruise={chapter === 'CRUISE'} windowView={def.showWindowFrame}>
            <AirbusA380Model
              roofOpen={def.roofOpen}
              windowFocusMode={def.showWindowFrame}
              aircraftVariant={aircraftVariant}
              atmosphere={activeAtmosphere}
            />
            {hasResidenceSuite && !def.showWindowFrame && (
              <EnclosedResidenceSuite encloseCeiling={encloseResidenceCeiling} showWalls={showResidenceWalls} />
            )}
            {!def.showWindowFrame && (
              <DetailedCabinSeats
                seats={seats}
                basePrice={basePrice}
                selectedSeatNumbers={selectedSeatNumbers}
                focusedSeatNumber={focusedSeat?.seatNumber ?? null}
                currency={currency}
                onToggleSeat={onToggleSeat}
                onFocusSeat={onFocusSeat}
              />
            )}
            <AirbusWindowInterior
              visible={def.showWindowFrame}
              atmosphere={activeAtmosphere}
              shadeMode={shadeMode}
              wallZ={WINDOW_ZONES[windowZone].wallZ}
              side={windowSide}
              onCycleShade={handleCycleShade}
            />
          </AircraftFlightMotion>
          <CinematicCameraRig
            chapter={chapter}
            focusPoint={focusPoint}
            windowZone={windowZone}
            windowSide={windowSide}
          />
        </Suspense>
      </Canvas>

      {chapter === 'WINDOW_PASS' && (
        <WindowViewHud
          aircraftVariant={aircraftVariant}
          windowSide={windowSide}
          windowZone={windowZone}
          shadeMode={shadeMode}
          audioEnabled={audioEnabled}
          onChangeSide={setWindowSide}
          onChangeZone={setWindowZone}
          onChangeShade={setShadeMode}
          onToggleAudio={handleToggleAudio}
        />
      )}
    </div>
  );
}
