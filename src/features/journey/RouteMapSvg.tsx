import styled from 'styled-components';
import { getDestinationByCode } from '@/core/catalog/destinations';

const MapWrap = styled.div`
  border-radius: ${({ theme }) => theme.radii.sm};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.navyDeep};
  border: 1px solid ${({ theme }) => theme.colors.navyBorder};
  padding: 0.75rem 0.75rem 0.6rem;
`;

const TelemetryBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.navyBorder};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.68rem;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.colors.inkOnDarkMuted};

  strong {
    color: ${({ theme }) => theme.colors.champagne};
    font-weight: 600;
  }
`;

function projectPoint(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 320;
  const y = ((90 - lat) / 180) * 140;
  return { x, y };
}

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const r = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(r * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

const CONTINENT_SILHOUETTES = [
  'M 22 30 L 58 22 L 88 26 L 96 42 L 82 54 L 66 56 L 54 64 L 46 58 L 32 48 Z',
  'M 78 68 L 96 72 L 108 86 L 102 108 L 92 126 L 84 122 L 82 98 L 74 82 Z',
  'M 142 26 L 176 22 L 186 34 L 172 44 L 154 46 L 144 40 Z',
  'M 144 50 L 178 48 L 194 64 L 190 92 L 174 114 L 160 110 L 154 84 L 140 68 Z',
  'M 184 24 L 258 22 L 284 34 L 274 54 L 256 66 L 236 62 L 214 70 L 196 58 L 186 44 Z',
  'M 258 88 L 288 86 L 298 100 L 290 116 L 268 114 L 256 102 Z',
];

interface RouteMapSvgProps {
  originCode: string;
  destinationCode: string;
  originCity: string;
  destinationCity: string;
}

export function RouteMapSvg({
  originCode,
  destinationCode,
  originCity,
  destinationCity,
}: RouteMapSvgProps) {
  const origin = getDestinationByCode(originCode);
  const dest = getDestinationByCode(destinationCode);

  const p1 = origin ? projectPoint(origin.lat, origin.lng) : { x: 80, y: 65 };
  const p2 = dest ? projectPoint(dest.lat, dest.lng) : { x: 240, y: 55 };

  const midX = (p1.x + p2.x) / 2;
  const distancePx = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  const ctrlY = Math.max(12, Math.min(p1.y, p2.y) - Math.min(38, distancePx * 0.28));

  const apexX = 0.25 * p1.x + 0.5 * midX + 0.25 * p2.x;
  const apexY = 0.25 * p1.y + 0.5 * ctrlY + 0.25 * p2.y;
  const headingDeg = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;

  const km =
    origin && dest ? haversineKm(origin.lat, origin.lng, dest.lat, dest.lng) : null;
  const miles = km !== null ? Math.round(km * 0.621371) : null;

  return (
    <MapWrap>
      <svg
        viewBox="0 0 320 140"
        width="100%"
        height="136"
        role="img"
        aria-label={`Flight route map from ${originCity} (${originCode}) to ${destinationCity} (${destinationCode})`}
      >
        <g stroke="rgba(220, 228, 236, 0.1)" strokeWidth="0.6">
          <line x1="0" y1="35" x2="320" y2="35" />
          <line x1="0" y1="70" x2="320" y2="70" />
          <line x1="0" y1="105" x2="320" y2="105" />
          <line x1="80" y1="0" x2="80" y2="140" />
          <line x1="160" y1="0" x2="160" y2="140" />
          <line x1="240" y1="0" x2="240" y2="140" />
        </g>

        <g fill="rgba(148, 168, 189, 0.16)" stroke="rgba(215, 188, 141, 0.16)" strokeWidth="0.55">
          {CONTINENT_SILHOUETTES.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </g>

        <path
          d={`M ${p1.x} ${p1.y} Q ${midX} ${ctrlY} ${p2.x} ${p2.y}`}
          fill="none"
          stroke="#C67F54"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        <g transform={`translate(${apexX}, ${apexY}) rotate(${headingDeg})`}>
          <polygon points="5,0 -3,-3.2 -1.2,0 -3,3.2" fill="#D7BC8D" />
        </g>

        <circle cx={p1.x} cy={p1.y} r="4.5" fill="#FAF8F4" stroke="#C67F54" strokeWidth="2" />
        <circle cx={p2.x} cy={p2.y} r="5.5" fill="#C67F54" stroke="#FAF8F4" strokeWidth="2" />

        <text
          x={Math.max(18, Math.min(302, p1.x))}
          y={Math.min(134, p1.y + 16)}
          fill="#FAF8F4"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
          textAnchor="middle"
        >
          {originCode}
        </text>
        <text
          x={Math.max(18, Math.min(302, p2.x))}
          y={Math.min(134, p2.y + 16)}
          fill="#D7BC8D"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="600"
          textAnchor="middle"
        >
          {destinationCode}
        </text>
      </svg>

      {km !== null && miles !== null && (
        <TelemetryBar>
          <span>
            GREAT-CIRCLE <strong>{km.toLocaleString()} km</strong> ({miles.toLocaleString()} mi)
          </span>
          <span>
            CRUISE <strong>FL390</strong>
          </span>
        </TelemetryBar>
      )}
    </MapWrap>
  );
}
