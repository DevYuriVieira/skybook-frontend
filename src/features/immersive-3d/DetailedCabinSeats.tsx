import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Html } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { CabinClass, Seat } from '@/core/types/api';
import { estimateSeatFare } from '@/shared/utils/fareEstimate';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import { formatCabinLabel } from '@/shared/utils/formatters';
import { getCabinTextures } from './pbrTextures';

interface DetailedCabinSeatsProps {
  seats: Seat[];
  basePrice: number;
  selectedSeatNumbers: string[];
  focusedSeatNumber: string | null;
  currency: string;
  onToggleSeat: (seat: Seat) => void;
  onFocusSeat: (seat: Seat) => void;
}

const DIMS: Record<CabinClass, { w: number; h: number; d: number }> = {
  FIRST: { w: 1.05, h: 1.02, d: 1.18 },
  BUSINESS: { w: 0.84, h: 0.94, d: 1.05 },
  PREMIUM_ECONOMY: { w: 0.58, h: 0.86, d: 0.72 },
  ECONOMY: { w: 0.46, h: 0.78, d: 0.58 },
};

function resolvePalette(seat: Seat, isSelected: boolean, isHovered: boolean) {
  if (isSelected || (seat.status === 'HELD' && seat.heldByCurrentUser)) {
    return { cushion: '#e6a547', shell: '#f5e6cc', headrest: '#fff2d1' };
  }
  if (seat.status === 'BOOKED') {
    return { cushion: '#52525b', shell: '#3f3f46', headrest: '#71717a' };
  }
  if (seat.status === 'HELD') {
    return { cushion: '#ea580c', shell: '#fed7aa', headrest: '#ffedd5' };
  }
  if (isHovered) {
    return { cushion: '#e6b86a', shell: '#fff6e8', headrest: '#fff9eb' };
  }
  if (seat.cabinClass === 'FIRST') {
    return { cushion: '#d5bf9f', shell: '#423326', headrest: '#f3ece0' };
  }
  if (seat.cabinClass === 'BUSINESS') {
    return { cushion: '#cfc0ab', shell: '#574636', headrest: '#f3ece0' };
  }
  if (seat.cabinClass === 'PREMIUM_ECONOMY') {
    return { cushion: '#d8cfc3', shell: '#6c6257', headrest: '#f3ece0' };
  }
  return { cushion: '#e3ddd4', shell: '#8d857b', headrest: '#f3ece0' };
}

function isSeatUnavailable(seat: Seat): boolean {
  return seat.status === 'BOOKED' || (seat.status === 'HELD' && !seat.heldByCurrentUser);
}

export function DetailedCabinSeats({
  seats,
  basePrice,
  selectedSeatNumbers,
  focusedSeatNumber,
  onToggleSeat,
  onFocusSeat,
}: DetailedCabinSeatsProps) {
  const { locale, t, fmt } = useTranslation();
  const [hoveredSeatNumber, setHoveredSeatNumber] = useState<string | null>(null);
  const textures = useMemo(() => getCabinTextures(), []);
  const { formatPrice } = useFormatPrice();

  const visibleSeats = useMemo(
    () =>
      seats.filter(
        (s) => !(s.cabinClass === 'FIRST' && (s.seatNumber === '1A' || s.seatNumber === '2A'))
      ),
    [seats]
  );

  const shellSeats = useMemo(
    () => visibleSeats.filter((s) => s.cabinClass === 'FIRST' || s.cabinClass === 'BUSINESS'),
    [visibleSeats]
  );

  const selectedSeatObjects = useMemo(
    () => visibleSeats.filter((s) => selectedSeatNumbers.includes(s.seatNumber)),
    [visibleSeats, selectedSeatNumbers]
  );

  const cushionRef = useRef<THREE.InstancedMesh | null>(null);
  const backrestRef = useRef<THREE.InstancedMesh | null>(null);
  const headrestRef = useRef<THREE.InstancedMesh | null>(null);
  const armrestRef = useRef<THREE.InstancedMesh | null>(null);
  const shellRef = useRef<THREE.InstancedMesh | null>(null);
  const hitboxRef = useRef<THREE.InstancedMesh | null>(null);

  const unitBoxGeo = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);

  useEffect(() => {
    return () => {
      unitBoxGeo.dispose();
      document.body.style.cursor = 'auto';
    };
  }, [unitBoxGeo]);

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const selectedSet = new Set(selectedSeatNumbers);

    visibleSeats.forEach((seat, idx) => {
      const dims = DIMS[seat.cabinClass];
      const isSelected = selectedSet.has(seat.seatNumber);
      const isHovered = hoveredSeatNumber === seat.seatNumber;
      const unavailable = isSeatUnavailable(seat);
      const liftY = isSelected ? 0.09 : isHovered && !unavailable ? 0.05 : 0;
      const baseY = seat.positionY + liftY;
      const palette = resolvePalette(seat, isSelected, isHovered);

      if (cushionRef.current) {
        dummy.position.set(seat.positionX, baseY + 0.14, seat.positionZ);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(dims.w, 0.19, dims.d);
        dummy.updateMatrix();
        cushionRef.current.setMatrixAt(idx, dummy.matrix);
        cushionRef.current.setColorAt(idx, color.set(palette.cushion));
      }

      if (backrestRef.current) {
        dummy.position.set(seat.positionX, baseY + dims.h * 0.54, seat.positionZ + dims.d * 0.34);
        dummy.rotation.set(-0.16, 0, 0);
        dummy.scale.set(dims.w * 0.92, dims.h * 0.72, 0.16);
        dummy.updateMatrix();
        backrestRef.current.setMatrixAt(idx, dummy.matrix);
        backrestRef.current.setColorAt(idx, color.set(palette.cushion));
      }

      if (headrestRef.current) {
        dummy.position.set(seat.positionX, baseY + dims.h * 0.9, seat.positionZ + dims.d * 0.36);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(dims.w * 0.64, 0.18, 0.12);
        dummy.updateMatrix();
        headrestRef.current.setMatrixAt(idx, dummy.matrix);
        headrestRef.current.setColorAt(idx, color.set(palette.headrest));
      }

      if (armrestRef.current) {
        for (let sideIdx = 0; sideIdx < 2; sideIdx += 1) {
          const armSide = sideIdx === 0 ? -1 : 1;
          const armIdx = idx * 2 + sideIdx;
          dummy.position.set(
            seat.positionX + armSide * (dims.w * 0.5 + 0.02),
            baseY + 0.32,
            seat.positionZ + 0.02
          );
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(0.07, 0.14, dims.d * 0.74);
          dummy.updateMatrix();
          armrestRef.current.setMatrixAt(armIdx, dummy.matrix);
          armrestRef.current.setColorAt(armIdx, color.set(palette.shell));
        }
      }

      if (hitboxRef.current) {
        dummy.position.set(seat.positionX, seat.positionY + dims.h * 0.5, seat.positionZ + 0.08);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.set(dims.w + 0.16, dims.h + 0.18, dims.d + 0.18);
        dummy.updateMatrix();
        hitboxRef.current.setMatrixAt(idx, dummy.matrix);
      }
    });

    shellSeats.forEach((seat, idx) => {
      if (!shellRef.current) {
        return;
      }
      const dims = DIMS[seat.cabinClass];
      const isSelected = selectedSet.has(seat.seatNumber);
      const isHovered = hoveredSeatNumber === seat.seatNumber;
      const unavailable = isSeatUnavailable(seat);
      const liftY = isSelected ? 0.09 : isHovered && !unavailable ? 0.05 : 0;
      const palette = resolvePalette(seat, isSelected, isHovered);

      dummy.position.set(seat.positionX, seat.positionY + liftY + dims.h * 0.45, seat.positionZ + dims.d * 0.52);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(dims.w + 0.16, dims.h * 0.84, 0.08);
      dummy.updateMatrix();
      shellRef.current.setMatrixAt(idx, dummy.matrix);
      shellRef.current.setColorAt(idx, color.set(palette.shell));
    });

    const meshes = [cushionRef.current, backrestRef.current, headrestRef.current, armrestRef.current, shellRef.current];
    meshes.forEach((mesh) => {
      if (!mesh) {
        return;
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) {
        mesh.instanceColor.needsUpdate = true;
      }
    });

    if (hitboxRef.current) {
      hitboxRef.current.instanceMatrix.needsUpdate = true;
      hitboxRef.current.computeBoundingSphere();
    }
  }, [visibleSeats, shellSeats, selectedSeatNumbers, hoveredSeatNumber]);

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const idx = e.instanceId;
    if (idx === undefined) {
      return;
    }
    const seat = visibleSeats[idx];
    if (!seat) {
      return;
    }
    if (hoveredSeatNumber !== seat.seatNumber) {
      setHoveredSeatNumber(seat.seatNumber);
    }
    document.body.style.cursor = isSeatUnavailable(seat) ? 'not-allowed' : 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHoveredSeatNumber(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    const idx = e.instanceId;
    if (idx === undefined) {
      return;
    }
    const seat = visibleSeats[idx];
    if (!seat) {
      return;
    }
    onFocusSeat(seat);
    if (!isSeatUnavailable(seat)) {
      onToggleSeat(seat);
    }
  };

  const popoverSeat = useMemo(() => {
    const activeNum = hoveredSeatNumber ?? focusedSeatNumber;
    if (!activeNum) {
      return null;
    }
    return visibleSeats.find((s) => s.seatNumber === activeNum) ?? null;
  }, [hoveredSeatNumber, focusedSeatNumber, visibleSeats]);

  const count = visibleSeats.length;
  if (count === 0) {
    return null;
  }

  return (
    <group key={`${count}-${shellSeats.length}`}>
      <instancedMesh ref={cushionRef} args={[unitBoxGeo, undefined, count]} receiveShadow frustumCulled={false}>
        <meshStandardMaterial map={textures.fabricMap} roughness={0.64} color="#ffffff" />
      </instancedMesh>

      <instancedMesh ref={backrestRef} args={[unitBoxGeo, undefined, count]} frustumCulled={false}>
        <meshStandardMaterial map={textures.fabricMap} roughness={0.6} color="#ffffff" />
      </instancedMesh>

      <instancedMesh ref={headrestRef} args={[unitBoxGeo, undefined, count]} frustumCulled={false}>
        <meshStandardMaterial roughness={0.5} color="#ffffff" />
      </instancedMesh>

      <instancedMesh ref={armrestRef} args={[unitBoxGeo, undefined, count * 2]} frustumCulled={false}>
        <meshStandardMaterial map={textures.woodMap} roughness={0.44} metalness={0.16} color="#ffffff" />
      </instancedMesh>

      {shellSeats.length > 0 && (
        <instancedMesh ref={shellRef} args={[unitBoxGeo, undefined, shellSeats.length]} frustumCulled={false}>
          <meshStandardMaterial map={textures.woodMap} roughness={0.38} metalness={0.2} color="#ffffff" />
        </instancedMesh>
      )}

      <instancedMesh
        ref={hitboxRef}
        args={[unitBoxGeo, undefined, count]}
        frustumCulled={false}
        onPointerMove={handlePointerMove}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} />
      </instancedMesh>

      {selectedSeatObjects.map((seat) => {
        const dims = DIMS[seat.cabinClass];
        return (
          <mesh key={seat.inventoryId} position={[seat.positionX, seat.positionY + 0.03, seat.positionZ]}>
            <boxGeometry args={[dims.w + 0.14, 0.035, dims.d + 0.14]} />
            <meshStandardMaterial color="#f6c773" emissive="#d89b44" emissiveIntensity={1.6} />
          </mesh>
        );
      })}

      {popoverSeat && (
        <Html
          position={[popoverSeat.positionX, popoverSeat.positionY + DIMS[popoverSeat.cabinClass].h + 0.62, popoverSeat.positionZ]}
          center
          distanceFactor={13}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(252, 250, 246, 0.96)',
              border: '1px solid rgba(212, 180, 131, 0.78)',
              borderRadius: '12px',
              padding: '8px 13px',
              color: '#18181b',
              fontSize: '12px',
              whiteSpace: 'nowrap',
              boxShadow: '0 12px 28px rgba(15, 23, 42, 0.28)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: '13px', color: '#18181b' }}>
                {fmt(t.passengersPage.seatBadge, { seat: popoverSeat.seatNumber })}
              </div>
              <div style={{ fontSize: '10px', color: '#71717a', letterSpacing: '0.04em' }}>
                {formatCabinLabel(popoverSeat.cabinClass, locale)} ·{' '}
                {popoverSeat.status === 'BOOKED'
                  ? t.seats.statusBooked
                  : popoverSeat.status === 'HELD'
                    ? t.seats.statusHeld
                    : t.seats.statusAvailable}
              </div>
            </div>
            <div
              style={{
                fontWeight: 700,
                fontSize: '13px',
                color: '#9f6920',
                borderLeft: '1px solid rgba(24,24,27,0.12)',
                paddingLeft: '10px',
              }}
            >
              {formatPrice(estimateSeatFare(basePrice, popoverSeat.cabinClass, popoverSeat.extraFee))}
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
