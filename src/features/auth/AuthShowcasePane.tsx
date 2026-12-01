import { useRef } from 'react';
import { Box, Plane, QrCode, ShieldCheck } from 'lucide-react';
import styled from 'styled-components';
import { EDITORIAL_MEDIA } from '@/core/catalog/media';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { CabinClass } from '@/core/types/api';
import { Eyebrow, MonoData } from '@/shared/components/Primitives';
import { SkybookLogo } from '@/shared/components/SkybookLogo';
import { formatCabinLabel } from '@/shared/utils/formatters';
import {
  AmbientGlowOrb,
  AuthVisualPane,
  flightArcDash,
  pulseBeacon,
} from './Auth.styles';

interface AuthShowcasePaneProps {
  mode: 'login' | 'register';
  memberName?: string;
  homeHub?: string;
  preferredCabin?: CabinClass;
}

const OrbitSvg = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
  opacity: 0.42;

  path {
    stroke-dasharray: 7 7;
    animation: ${flightArcDash} 7s linear infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    path {
      animation: none;
    }
  }
`;

const ShowcaseForeground = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  height: 100%;
`;

const CardPerspective = styled.div`
  perspective: 1100px;
  max-width: 438px;
  width: 100%;
  margin: auto 0;

  @media (max-width: 960px) {
    max-width: 100%;
  }
`;

const HolographicPassCard = styled.div`
  position: relative;
  border-radius: 16px;
  padding: 1.35rem 1.45rem;
  background: linear-gradient(
    135deg,
    rgba(20, 38, 62, 0.88) 0%,
    rgba(11, 21, 35, 0.94) 100%
  );
  border: 1px solid rgba(215, 188, 141, 0.34);
  box-shadow: 0 26px 60px rgba(4, 9, 17, 0.56);
  backdrop-filter: blur(14px);
  overflow: hidden;
  transform-style: preserve-3d;
  transform: rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.25s ease-out, border-color 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(
      260px circle at var(--gx, 72%) var(--gy, 28%),
      rgba(245, 226, 184, 0.22),
      rgba(181, 110, 69, 0.08) 45%,
      transparent 72%
    );
    transition: opacity 0.25s ease;
  }

  &:hover {
    border-color: rgba(215, 188, 141, 0.64);
  }
`;

const PassTopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.75rem;
`;

const TierBadge = styled.span`
  padding: 0.28rem 0.65rem;
  border-radius: 999px;
  background: rgba(215, 188, 141, 0.14);
  border: 1px solid rgba(215, 188, 141, 0.42);
  color: #f4e2bd;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.63rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  flex-shrink: 0;
`;

const MetallicChip = styled.div`
  width: 36px;
  height: 26px;
  border-radius: 6px;
  margin-top: 1.15rem;
  background: linear-gradient(135deg, #f5e2b8 0%, #c67f54 55%, #8f5634 100%);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3);
`;

const PassBottomRow = styled.div`
  margin-top: 1.05rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(215, 188, 141, 0.18);
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 0.85rem;
`;

const LiveBeacon = styled.span`
  position: relative;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #6dc8a2;
  display: inline-block;

  &::after {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 1.5px solid #6dc8a2;
    animation: ${pulseBeacon} 2.2s ease-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      animation: none;
    }
  }
`;

const PerkGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.15rem;
`;

const PerkPill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.72rem;
  border-radius: 999px;
  background: rgba(14, 27, 42, 0.72);
  border: 1px solid rgba(215, 188, 141, 0.24);
  color: #f4f1ea;
  font-size: 0.75rem;
  font-weight: 600;
`;

export function AuthShowcasePane({
  mode,
  memberName,
  homeHub = 'GRU',
  preferredCabin = 'BUSINESS',
}: AuthShowcasePaneProps) {
  const { locale, t } = useTranslation();
  const cardRef = useRef<HTMLDivElement | null>(null);

  const heroAsset = mode === 'login' ? EDITORIAL_MEDIA.authEditorial : EDITORIAL_MEDIA.cabinFirst;
  const trimmedName = memberName?.trim();
  const displayHolder = trimmedName
    ? trimmedName.toUpperCase()
    : mode === 'login'
      ? t.auth.cardDefaultMember
      : t.auth.cardPlaceholderMember;

  const tierLabel =
    mode === 'login'
      ? 'HORIZON MEMBER'
      : preferredCabin === 'FIRST'
        ? locale === 'pt'
          ? 'PRIMEIRA · RESIDENCE'
          : 'FIRST · RESIDENCE'
        : formatCabinLabel(preferredCabin, locale);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = ((0.5 - py) * 14).toFixed(2);
    const ry = ((px - 0.5) * 16).toFixed(2);
    el.style.setProperty('--rx', `${rx}deg`);
    el.style.setProperty('--ry', `${ry}deg`);
    el.style.setProperty('--gx', `${Math.round(px * 100)}%`);
    el.style.setProperty('--gy', `${Math.round(py * 100)}%`);
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
    el.style.setProperty('--gx', '72%');
    el.style.setProperty('--gy', '28%');
  };

  return (
    <AuthVisualPane aria-label={t.auth.cardTitle}>
      <img src={heroAsset.src} alt={heroAsset.alt} />
      <AmbientGlowOrb $variant="copper" aria-hidden="true" />
      <AmbientGlowOrb $variant="champagne" aria-hidden="true" />

      <OrbitSvg viewBox="0 0 600 700" preserveAspectRatio="none" aria-hidden="true">
        <path
          d="M -20 520 Q 220 260 620 140"
          fill="none"
          stroke="rgba(215, 188, 141, 0.45)"
          strokeWidth="1.4"
        />
        <path
          d="M -40 240 Q 280 420 640 310"
          fill="none"
          stroke="rgba(181, 110, 69, 0.42)"
          strokeWidth="1.2"
        />
      </OrbitSvg>

      <ShowcaseForeground>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Eyebrow $onDark>
            {mode === 'login' ? t.auth.showcaseLoginEyebrow : t.auth.showcaseRegisterEyebrow}
          </Eyebrow>
          <MonoData style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.7rem', color: '#D7BC8D' }}>
            <LiveBeacon aria-hidden="true" />
            {t.auth.cardStatusLive}
          </MonoData>
        </div>

        <CardPerspective>
          <HolographicPassCard
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <PassTopRow>
              <SkybookLogo onDark size="sm" />
              <TierBadge>{tierLabel}</TierBadge>
            </PassTopRow>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <MetallicChip aria-hidden="true" />
              <Plane size={18} color="#D7BC8D" aria-hidden="true" style={{ marginTop: '1rem' }} />
            </div>

            <PassBottomRow>
              <div style={{ minWidth: 0 }}>
                <MonoData style={{ display: 'block', fontSize: '0.62rem', color: '#B8C5D4', letterSpacing: '0.14em' }}>
                  {t.auth.cardTitle}
                </MonoData>
                <div
                  data-testid="auth-live-card-holder"
                  style={{
                    fontFamily: "'Fraunces', serif",
                    fontSize: '1.18rem',
                    fontWeight: 500,
                    color: '#FFFFFF',
                    marginTop: '0.18rem',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {displayHolder}
                </div>
              </div>

              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <MonoData style={{ display: 'block', fontSize: '0.6rem', color: '#B8C5D4' }}>
                  {t.auth.cardHubPrefix}
                </MonoData>
                <MonoData style={{ fontSize: '1.05rem', fontWeight: 700, color: '#D7BC8D' }}>
                  {homeHub}
                </MonoData>
              </div>
            </PassBottomRow>
          </HolographicPassCard>
        </CardPerspective>

        <div>
          <p
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(1.7rem, 2.8vw, 2.35rem)',
              lineHeight: 1.08,
              color: '#FFFFFF',
            }}
          >
            {mode === 'login' ? (
              <>
                {locale === 'pt' ? 'Além do ' : 'Beyond the '}
                <em style={{ fontStyle: 'italic', color: '#D7BC8D' }}>
                  {locale === 'pt' ? 'Destino' : 'Destination'}
                </em>
                .
              </>
            ) : (
              <>
                {locale === 'pt' ? 'Cada viagem começa com ' : 'Every journey begins with '}
                <em style={{ fontStyle: 'italic', color: '#D7BC8D' }}>
                  {locale === 'pt' ? 'clareza' : 'clarity'}
                </em>
                .
              </>
            )}
          </p>

          <PerkGrid>
            <PerkPill>
              <ShieldCheck size={13} color="#D7BC8D" aria-hidden="true" />
              {t.auth.perkHold}
            </PerkPill>
            <PerkPill>
              <Box size={13} color="#D7BC8D" aria-hidden="true" />
              {t.auth.perk3d}
            </PerkPill>
            <PerkPill>
              <QrCode size={13} color="#D7BC8D" aria-hidden="true" />
              {t.auth.perkPass}
            </PerkPill>
          </PerkGrid>
        </div>
      </ShowcaseForeground>
    </AuthVisualPane>
  );
}
