import { Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { WindowShadeMode } from './AirbusWindowInterior';
import type { AircraftVariant } from './airbusGeometry';
import type { WindowSide, WindowZone } from './sceneConfig';

function SegmentedPill<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      style={{
        pointerEvents: 'auto',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '3px',
        padding: '4px 5px',
        borderRadius: '999px',
        background: 'rgba(11, 20, 34, 0.82)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(215, 188, 141, 0.34)',
        boxShadow: '0 10px 28px rgba(4, 10, 20, 0.45)',
      }}
    >
      <span
        style={{
          fontSize: '0.64rem',
          fontWeight: 700,
          letterSpacing: '0.09em',
          textTransform: 'uppercase',
          color: '#D7BC8D',
          padding: '0 6px 0 8px',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            style={{
              border: 'none',
              borderRadius: '999px',
              padding: '5px 10px',
              fontSize: '0.72rem',
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 180ms ease',
              background: active ? '#D7BC8D' : 'rgba(255, 255, 255, 0.06)',
              color: active ? '#0E1B2A' : '#E9EFF7',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

interface WindowViewHudProps {
  aircraftVariant: AircraftVariant;
  windowSide: WindowSide;
  windowZone: WindowZone;
  shadeMode: WindowShadeMode;
  audioEnabled: boolean;
  onChangeSide: (side: WindowSide) => void;
  onChangeZone: (zone: WindowZone) => void;
  onChangeShade: (shade: WindowShadeMode) => void;
  onToggleAudio: () => void;
}

export function WindowViewHud({
  aircraftVariant,
  windowSide,
  windowZone,
  shadeMode,
  audioEnabled,
  onChangeSide,
  onChangeZone,
  onChangeShade,
  onToggleAudio,
}: WindowViewHudProps) {
  const { t } = useTranslation();

  const sideOptions: Array<{ id: WindowSide; label: string }> = [
    { id: 'port', label: t.aircraft.windowSidePort },
    { id: 'starboard', label: t.aircraft.windowSideStarboard },
  ];

  const zoneOptions: Array<{ id: WindowZone; label: string }> = [
    { id: 'forward', label: t.aircraft.windowZoneForward },
    { id: 'wing', label: t.aircraft.windowZoneWing },
    { id: 'aft', label: t.aircraft.windowZoneAft },
  ];

  const shadeOptions: Array<{ id: WindowShadeMode; label: string }> = [
    { id: 'open', label: t.aircraft.windowShadeOpen },
    { id: 'half', label: t.aircraft.windowShadeHalf },
    { id: 'tinted', label: t.aircraft.windowShadeTinted },
  ];

  return (
    <>
      <div
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          pointerEvents: 'none',
        }}
      >
        <div
          aria-label="In-flight cruise telemetry"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'rgba(11, 20, 34, 0.74)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(215, 188, 141, 0.3)',
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.68rem',
            fontWeight: 500,
            letterSpacing: '0.06em',
            color: '#F5F0E8',
          }}
        >
          <span
            aria-hidden="true"
            style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#D7BC8D' }}
          />
          <span>
            FL390 · 39,000 FT · MACH {aircraftVariant === 'B777' ? '0.84' : '0.85'} · -54°C
          </span>
        </div>

        <button
          type="button"
          aria-pressed={audioEnabled}
          aria-label={audioEnabled ? t.aircraft.cabinAudioOn : t.aircraft.cabinAudioOff}
          title={audioEnabled ? t.aircraft.cabinAudioOn : t.aircraft.cabinAudioOff}
          onClick={onToggleAudio}
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 11px',
            borderRadius: '999px',
            border: `1px solid ${audioEnabled ? '#D7BC8D' : 'rgba(215, 188, 141, 0.3)'}`,
            background: audioEnabled ? '#D7BC8D' : 'rgba(11, 20, 34, 0.76)',
            color: audioEnabled ? '#0E1B2A' : '#F5F0E8',
            fontSize: '0.69rem',
            fontWeight: 600,
            cursor: 'pointer',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          {audioEnabled ? <Volume2 size={13} aria-hidden="true" /> : <VolumeX size={13} aria-hidden="true" />}
          <span>{audioEnabled ? t.aircraft.cabinAudioOn : t.aircraft.cabinAudioOff}</span>
        </button>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '10px',
          transform: 'translateX(-50%)',
          zIndex: 10,
          width: 'max-content',
          maxWidth: 'calc(100% - 20px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '7px',
          }}
        >
          <SegmentedPill label={t.aircraft.windowSideLabel} options={sideOptions} value={windowSide} onChange={onChangeSide} />
          <SegmentedPill label={t.aircraft.windowZoneLabel} options={zoneOptions} value={windowZone} onChange={onChangeZone} />
          <SegmentedPill label={t.aircraft.windowShadeLabel} options={shadeOptions} value={shadeMode} onChange={onChangeShade} />
        </div>
        <span
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.03em',
            color: 'rgba(245, 240, 232, 0.92)',
            background: 'rgba(11, 20, 34, 0.68)',
            padding: '3px 11px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            whiteSpace: 'nowrap',
          }}
        >
          {t.aircraft.windowParallaxHint}
        </span>
      </div>
    </>
  );
}
