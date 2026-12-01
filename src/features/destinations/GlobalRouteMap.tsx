import { useMemo, useState } from 'react';
import { ArrowRight, Compass, Plane } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { EditorialImage } from '@/shared/components/EditorialImage';
import { Eyebrow, GhostButton, MonoData, PrimaryButton, SectionHeading } from '@/shared/components/Primitives';

const MapNetworkWrap = styled.section`
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  padding: clamp(2.5rem, 5vw, 4rem) 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.navyBorder};
`;

const MapLayout = styled.div`
  display: grid;
  grid-template-columns: 1.45fr 0.95fr;
  gap: 1.75rem;
  align-items: stretch;
  margin-top: 1.5rem;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const SvgFrame = styled.div`
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.navyBorder};
  background: radial-gradient(circle at 50% 42%, rgba(42, 74, 114, 0.28), rgba(9, 17, 29, 0.96));
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
`;

const HubChipStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

const HubChip = styled.button<{ $active: boolean }>`
  padding: 0.34rem 0.65rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.champagne : 'rgba(220, 228, 236, 0.22)')};
  background: ${({ $active }) => ($active ? '#FAF8F4' : 'transparent')};
  color: ${({ $active }) => ($active ? '#0E1B2A' : '#E2E9F2')};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  font-weight: 600;
`;

const HubPanel = styled.aside`
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.navyBorder};
  background: rgba(14, 27, 42, 0.78);
  padding: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
`;

const CONTINENT_PATHS = [
  'M 42 46 L 118 34 L 166 44 L 178 72 L 152 96 L 122 100 L 100 116 L 80 104 L 56 84 Z',
  'M 142 122 L 174 132 L 194 162 L 182 204 L 164 236 L 150 228 L 146 184 L 134 148 Z',
  'M 258 46 L 320 38 L 338 62 L 314 78 L 280 82 L 260 72 Z',
  'M 262 90 L 328 86 L 356 120 L 348 174 L 318 214 L 292 206 L 282 158 L 256 124 Z',
  'M 340 42 L 478 40 L 528 66 L 508 102 L 472 122 L 434 114 L 392 128 L 358 104 L 342 78 Z',
  'M 476 164 L 538 160 L 558 188 L 542 218 L 496 212 L 472 186 Z',
  'M 564 196 L 584 190 L 588 214 L 570 222 Z',
];

function projectCoords(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 600;
  const y = ((90 - lat) / 180) * 260;
  return { x, y };
}

export function GlobalRouteMap() {
  const navigate = useNavigate();
  const { destinations, getDestination } = useLocalizedCatalog();
  const { t, fmt } = useTranslation();
  const [selectedCode, setSelectedCode] = useState<string>('DOH');

  const activeHub = getDestination(selectedCode) ?? destinations[0];

  const connectedFlights = useMemo(
    () =>
      PREVIEW_FLIGHTS_CATALOG.filter(
        (f) => f.originCode === activeHub.code || f.destinationCode === activeHub.code
      ),
    [activeHub.code]
  );

  const hubRoutes = useMemo(() => {
    return connectedFlights
      .map((flight) => {
        const peerCode = flight.originCode === activeHub.code ? flight.destinationCode : flight.originCode;
        const peer = getDestination(peerCode);
        if (!peer) return null;
        return { flight, peer };
      })
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));
  }, [connectedFlights, activeHub.code, getDestination]);

  const activePt = projectCoords(activeHub.lat, activeHub.lng);

  return (
    <MapNetworkWrap aria-labelledby="global-route-map-heading">
      <div style={{ width: 'min(1260px, 100%)', margin: '0 auto', padding: '0 clamp(1rem, 3vw, 2.25rem)' }}>
        <Eyebrow $onDark>{t.routeMap.eyebrow}</Eyebrow>
        <SectionHeading id="global-route-map-heading" $onDark style={{ marginTop: '0.4rem' }}>
          {t.routeMap.heading}
        </SectionHeading>

        <MapLayout>
          <SvgFrame>
            <svg viewBox="0 0 600 260" width="100%" role="img" aria-label={t.routeMap.eyebrow}>
              <g stroke="rgba(220, 228, 236, 0.08)" strokeWidth="0.7">
                {[65, 130, 195].map((y) => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} />
                ))}
                {[120, 240, 360, 480].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="260" />
                ))}
              </g>

              <g fill="rgba(148, 168, 189, 0.14)" stroke="rgba(215, 188, 141, 0.16)" strokeWidth="0.6">
                {CONTINENT_PATHS.map((d, idx) => (
                  <path key={idx} d={d} />
                ))}
              </g>

              {hubRoutes.map(({ flight, peer }) => {
                const p2 = projectCoords(peer.lat, peer.lng);
                const midX = (activePt.x + p2.x) / 2;
                const dist = Math.hypot(p2.x - activePt.x, p2.y - activePt.y);
                const ctrlY = Math.max(14, Math.min(activePt.y, p2.y) - Math.min(58, dist * 0.24));
                return (
                  <path
                    key={flight.id}
                    d={`M ${activePt.x} ${activePt.y} Q ${midX} ${ctrlY} ${p2.x} ${p2.y}`}
                    fill="none"
                    stroke="#D7BC8D"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                );
              })}

              {destinations.map((dest) => {
                const pt = projectCoords(dest.lat, dest.lng);
                const isSelected = dest.code === activeHub.code;
                const isConnected = hubRoutes.some((r) => r.peer.code === dest.code);
                return (
                  <g
                    key={dest.code}
                    role="button"
                    tabIndex={0}
                    aria-label={`${dest.city} (${dest.code})`}
                    aria-pressed={isSelected}
                    style={{ cursor: 'pointer' }}
                    onClick={() => setSelectedCode(dest.code)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCode(dest.code);
                      }
                    }}
                  >
                    {isSelected && <circle cx={pt.x} cy={pt.y} r="10" fill="rgba(215, 188, 141, 0.22)" />}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 5.2 : isConnected ? 4.2 : 3.2}
                      fill={isSelected ? '#D7BC8D' : isConnected ? '#C67F54' : '#FAF8F4'}
                      stroke="#0E1B2A"
                      strokeWidth="1.2"
                    />
                    {(isSelected || isConnected) && (
                      <text
                        x={pt.x}
                        y={Math.min(252, pt.y + 13)}
                        textAnchor="middle"
                        fill={isSelected ? '#D7BC8D' : '#E2E9F2'}
                        fontSize="8.5"
                        fontFamily="JetBrains Mono, monospace"
                        fontWeight="600"
                      >
                        {dest.code}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            <HubChipStrip aria-label={t.routeMap.heading}>
              {destinations.map((dest) => (
                <HubChip
                  key={dest.code}
                  type="button"
                  $active={dest.code === activeHub.code}
                  aria-pressed={dest.code === activeHub.code}
                  onClick={() => setSelectedCode(dest.code)}
                >
                  {dest.code}
                </HubChip>
              ))}
            </HubChipStrip>
          </SvgFrame>

          <HubPanel aria-live="polite">
            <EditorialImage src={activeHub.secondaryImage.src} alt={activeHub.secondaryImage.alt} ratio="16/9" radius="8px" />
            <div>
              <MonoData style={{ fontSize: '0.72rem', color: '#D7BC8D' }}>
                {activeHub.code} · {activeHub.coordinatesLabel}
              </MonoData>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.55rem', fontWeight: 500, marginTop: '0.25rem' }}>
                {activeHub.city}, {activeHub.country}
              </h3>
              <p style={{ fontSize: '0.84rem', color: '#B8C5D4', marginTop: '0.3rem', lineHeight: 1.5 }}>
                {activeHub.editorialTagline}
              </p>
            </div>

            <div style={{ borderTop: '1px solid rgba(220,228,236,0.16)', paddingTop: '0.75rem' }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#D7BC8D', marginBottom: '0.45rem' }}>
                {fmt(t.routeMap.hubFlights, { city: activeHub.city })}
              </div>
              {hubRoutes.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {hubRoutes.slice(0, 3).map(({ flight, peer }) => (
                    <div
                      key={flight.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.8rem',
                        color: '#E2E9F2',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                        <Plane size={12} color="#D7BC8D" aria-hidden="true" />
                        <MonoData>{flight.flightNumber}</MonoData> · {peer.city} ({peer.code})
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#B8C5D4' }}>{flight.aircraftModel.split(' ')[0]}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ fontSize: '0.8rem', color: '#B8C5D4' }}>{t.routeMap.noDirectPreview}</p>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', marginTop: 'auto' }}>
              <PrimaryButton
                type="button"
                $onDark
                onClick={() => navigate(`/destinations/${activeHub.code}`)}
                style={{ flex: 1, padding: '0.58rem 0.9rem', fontSize: '0.8rem' }}
              >
                <Compass size={14} aria-hidden="true" />
                {t.routeMap.exploreHub}
              </PrimaryButton>
              <GhostButton
                type="button"
                $onDark
                onClick={() => navigate(`/flights?destination=${activeHub.code}`)}
                style={{ flex: 1, padding: '0.58rem 0.9rem', fontSize: '0.8rem' }}
              >
                {t.routeMap.searchHubFlights}
                <ArrowRight size={14} aria-hidden="true" />
              </GhostButton>
            </div>
          </HubPanel>
        </MapLayout>
      </div>
    </MapNetworkWrap>
  );
}
