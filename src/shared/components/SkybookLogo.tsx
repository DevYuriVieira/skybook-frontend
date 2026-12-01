import { useId } from 'react';
import styled from 'styled-components';

export type SkybookLogoSize = 'sm' | 'md' | 'lg';

interface SkybookLogoProps {
  onDark?: boolean;
  size?: SkybookLogoSize;
  showTagline?: boolean;
}

const SIZE_MAP: Record<SkybookLogoSize, { box: number; titleSize: string; taglineSize: string; gap: string }> = {
  sm: { box: 28, titleSize: '1.05rem', taglineSize: '0.46rem', gap: '0.55rem' },
  md: { box: 36, titleSize: 'clamp(1.14rem, 2.2vw, 1.38rem)', taglineSize: '0.5rem', gap: '0.7rem' },
  lg: { box: 44, titleSize: '1.58rem', taglineSize: '0.56rem', gap: '0.82rem' },
};

const Lockup = styled.span<{ $gap: string }>`
  display: inline-flex;
  align-items: center;
  gap: ${({ $gap }) => $gap};
  line-height: 1;
`;

const CrestFrame = styled.span<{ $box: number; $onDark: boolean }>`
  position: relative;
  width: ${({ $box }) => `${$box}px`};
  height: ${({ $box }) => `${$box}px`};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 10px;
  box-shadow: ${({ $onDark }) =>
    $onDark
      ? '0 6px 18px rgba(4, 9, 17, 0.55), 0 0 0 1px rgba(215, 188, 141, 0.28)'
      : '0 6px 16px rgba(14, 27, 42, 0.2), 0 0 0 1px rgba(181, 110, 69, 0.22)'};
  transition: transform 0.26s ${({ theme }) => theme.motion.easeOut},
    box-shadow 0.26s ${({ theme }) => theme.motion.easeOut};

  .skybook-wing {
    transition: transform 0.28s ${({ theme }) => theme.motion.easeOut};
    transform-origin: center;
  }

  a:hover &,
  a:focus-visible & {
    transform: translateY(-1px) scale(1.03);
    box-shadow: ${({ $onDark }) =>
      $onDark
        ? '0 8px 22px rgba(215, 188, 141, 0.24), 0 0 0 1.5px rgba(215, 188, 141, 0.65)'
        : '0 8px 22px rgba(14, 27, 42, 0.28), 0 0 0 1.5px rgba(181, 110, 69, 0.55)'};
  }

  a:hover & .skybook-wing,
  a:focus-visible & .skybook-wing {
    transform: translate(1.2px, -1.2px);
  }
`;

const TextGroup = styled.span`
  display: inline-flex;
  flex-direction: column;
  gap: 0.16rem;
`;

const Wordmark = styled.span<{ $titleSize: string; $onDark: boolean }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: ${({ $titleSize }) => $titleSize};
  font-weight: 600;
  letter-spacing: 0.16em;
  color: ${({ $onDark, theme }) => ($onDark ? '#FFFFFF' : theme.colors.inkPrimary)};
  white-space: nowrap;

  @media (max-width: 360px) {
    letter-spacing: 0.09em;
  }
`;

const Tagline = styled.span<{ $taglineSize: string; $onDark: boolean }>`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: ${({ $taglineSize }) => $taglineSize};
  font-weight: 600;
  letter-spacing: 0.26em;
  text-transform: uppercase;
  color: ${({ $onDark, theme }) => ($onDark ? theme.colors.champagne : theme.colors.copperText)};
  white-space: nowrap;

  @media (max-width: 440px) {
    display: none;
  }
`;

export function SkybookLogo({
  onDark = false,
  size = 'md',
  showTagline = false,
}: SkybookLogoProps) {
  const uid = useId().replace(/:/g, '');
  const dims = SIZE_MAP[size];

  const bgId = `sb-bg-${uid}`;
  const rimId = `sb-rim-${uid}`;
  const wingLightId = `sb-wl-${uid}`;
  const wingCopperId = `sb-wc-${uid}`;
  const arcId = `sb-arc-${uid}`;

  return (
    <Lockup $gap={dims.gap}>
      <CrestFrame $box={dims.box} $onDark={onDark} aria-hidden="true">
        <svg
          width={dims.box}
          height={dims.box}
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={bgId} x1="4" y1="4" x2="36" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#162B45" />
              <stop offset="55%" stopColor="#0D1B2D" />
              <stop offset="100%" stopColor="#070E18" />
            </linearGradient>
            <linearGradient id={rimId} x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5E3BD" />
              <stop offset="50%" stopColor="#C67F54" />
              <stop offset="100%" stopColor="#D7BC8D" />
            </linearGradient>
            <linearGradient id={wingLightId} x1="10" y1="10" x2="30" y2="24" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF8EB" />
              <stop offset="100%" stopColor="#DFC698" />
            </linearGradient>
            <linearGradient id={wingCopperId} x1="18" y1="12" x2="25" y2="30" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#D7BC8D" />
              <stop offset="100%" stopColor="#B56E45" />
            </linearGradient>
            <linearGradient id={arcId} x1="7" y1="31" x2="33" y2="9" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C67F54" stopOpacity="0.1" />
              <stop offset="60%" stopColor="#D7BC8D" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FFF4DC" stopOpacity="0.95" />
            </linearGradient>
          </defs>

          <rect x="1" y="1" width="38" height="38" rx="9.5" fill={`url(#${bgId})`} />
          <rect
            x="1.5"
            y="1.5"
            width="37"
            height="37"
            rx="9"
            stroke={`url(#${rimId})`}
            strokeOpacity="0.72"
            strokeWidth="1.15"
          />

          <circle
            cx="20"
            cy="20"
            r="13.5"
            stroke="#D7BC8D"
            strokeOpacity="0.14"
            strokeWidth="0.9"
            strokeDasharray="2.5 2.5"
          />

          <path
            d="M 7.5 29.8 C 12.2 21.5 18.8 14.8 31.2 9.4"
            stroke={`url(#${arcId})`}
            strokeWidth="1.25"
            strokeLinecap="round"
          />

          <g className="skybook-wing">
            <path
              d="M 30.2 9.8 L 10.2 16.8 L 16.4 20.1 L 18.4 21.6 Z"
              fill={`url(#${wingLightId})`}
            />
            <path
              d="M 30.2 9.8 L 23.2 29.8 L 19.9 23.6 L 18.4 21.6 Z"
              fill={`url(#${wingCopperId})`}
            />
            <path
              d="M 16.4 20.1 L 11.4 25.4 L 14.6 28.6 L 19.9 23.6 L 18.4 21.6 Z"
              fill="#D7BC8D"
              fillOpacity="0.55"
            />
            <path
              d="M 30.2 9.8 L 18.4 21.6"
              stroke="#FFF9EE"
              strokeOpacity="0.75"
              strokeWidth="0.8"
            />
          </g>

          <path
            d="M 32.5 6.8 L 33.1 8.4 L 34.7 9 L 33.1 9.6 L 32.5 11.2 L 31.9 9.6 L 30.3 9 L 31.9 8.4 Z"
            fill="#FFF5DF"
          />
        </svg>
      </CrestFrame>

      <TextGroup>
        <Wordmark $titleSize={dims.titleSize} $onDark={onDark}>
          SKYBOOK
        </Wordmark>
        {showTagline && (
          <Tagline $taglineSize={dims.taglineSize} $onDark={onDark}>
            HORIZON · EDITION
          </Tagline>
        )}
      </TextGroup>
    </Lockup>
  );
}
