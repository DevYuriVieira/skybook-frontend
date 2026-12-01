import styled, { css } from 'styled-components';

export const SeatPageLayout = styled.div`
  padding: 2rem 0 4rem;
  background: ${({ theme }) => theme.colors.paper};
`;

export const FlightContextStrip = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.25rem;
  padding: 1rem 1.25rem;
  margin-bottom: 1.5rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
`;

export const SeatWorkspaceGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 1.5rem;
  align-items: start;

  @media (max-width: 1080px) {
    grid-template-columns: 1fr;
  }
`;

export const ViewportStage = styled.div<{ $fullscreen?: boolean }>`
  position: relative;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  background: ${({ theme }) => theme.colors.card};
  box-shadow: ${({ theme }) => theme.shadows.card};
  overflow: hidden;

  ${({ $fullscreen, theme }) =>
    $fullscreen &&
    css`
      position: fixed;
      inset: 0;
      z-index: ${theme.zIndex.modal};
      width: 100vw;
      height: 100svh;
      height: 100dvh;
      padding-top: env(safe-area-inset-top);
      padding-bottom: env(safe-area-inset-bottom);
      border-radius: 0;
      border: none;
      display: flex;
      flex-direction: column;
    `}
`;

export const StageToolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.9rem 1.15rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.navyBorder};
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
`;

export const ModeTabs = styled.div`
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`;

export const ModeTab = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.44rem 0.85rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.champagne : 'rgba(220, 228, 236, 0.24)')};
  background: ${({ $active }) => ($active ? '#FAF8F4' : 'transparent')};
  color: ${({ $active, theme }) => ($active ? '#0E1B2A' : theme.colors.inkOnDark)};
  transition: all 0.18s ease;

  svg {
    flex-shrink: 0;
    stroke: currentColor;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.champagne};
    background: ${({ $active }) => ($active ? '#FAF8F4' : 'rgba(250, 248, 244, 0.08)')};
    color: ${({ $active, theme }) => ($active ? '#0E1B2A' : theme.colors.inkOnDark)};
  }
`;

import type { SkyAtmosphere } from '@/features/immersive-3d/AtmosphericSkyAndClouds';

export const AtmosphereToggleButton = styled.button<{ $atmosphere: SkyAtmosphere }>`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.44rem 0.9rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid
    ${({ $atmosphere }) =>
      $atmosphere === 'sunset'
        ? '#E5B87A'
        : $atmosphere === 'night'
          ? '#9BB9EB'
          : 'rgba(132, 184, 232, 0.72)'};
  background: ${({ $atmosphere }) =>
    $atmosphere === 'sunset'
      ? 'linear-gradient(135deg, #4A2B18 0%, #6B3C1E 100%)'
      : $atmosphere === 'night'
        ? 'linear-gradient(135deg, #0D1630 0%, #1C2D57 100%)'
        : 'linear-gradient(135deg, #163454 0%, #1F4770 100%)'};
  color: ${({ $atmosphere }) =>
    $atmosphere === 'sunset' ? '#FFF7EB' : $atmosphere === 'night' ? '#EEF4FF' : '#F5FAFF'};
  box-shadow: ${({ $atmosphere }) =>
    $atmosphere === 'sunset'
      ? '0 0 0 1px rgba(229, 184, 122, 0.25)'
      : $atmosphere === 'night'
        ? '0 0 0 1px rgba(155, 185, 235, 0.24)'
        : 'none'};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  transition: filter 0.18s ease, border-color 0.18s ease;

  svg {
    flex-shrink: 0;
    color: inherit;
    stroke: currentColor;
  }

  &:hover {
    filter: brightness(1.08);
    border-color: ${({ $atmosphere }) =>
      $atmosphere === 'sunset' ? '#F3CFA0' : $atmosphere === 'night' ? '#C2D6F7' : '#A9D3F8'};
  }
`;

export const CanvasHolder = styled.div<{ $fullscreen?: boolean }>`
  height: ${({ $fullscreen }) => ($fullscreen ? 'auto' : 'clamp(360px, 60dvh, 580px)')};
  flex: ${({ $fullscreen }) => ($fullscreen ? '1 1 auto' : '0 0 auto')};
  min-height: 0;
  background: #0a1018;
`;

export const FullscreenActionStrip = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 0.9rem 1.35rem;
  background: ${({ theme }) => theme.colors.navyMid};
  color: ${({ theme }) => theme.colors.inkOnDark};
  border-top: 1px solid ${({ theme }) => theme.colors.navyBorder};
`;

export const DeckWrapper = styled.div`
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  max-height: 600px;
  overflow-y: auto;
  background: ${({ theme }) => theme.colors.paper};
`;

export const CabinZoneBox = styled.section`
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 1rem 1.15rem;
  background: ${({ theme }) => theme.colors.card};
`;

export const CabinZoneHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.85rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.copperText};
`;

export const SeatRowLine = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  flex-wrap: wrap;
`;

export const RowLabel = styled.span`
  width: 24px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.slate};
  text-align: center;
`;

export const SeatCellButton = styled.button<{
  $visualState: 'available' | 'selected' | 'held_me' | 'held_other' | 'booked';
  $isSuite?: boolean;
}>`
  min-width: ${({ $isSuite }) => ($isSuite ? '66px' : '44px')};
  height: ${({ $isSuite }) => ($isSuite ? '46px' : '38px')};
  border-radius: ${({ theme }) => theme.radii.xs};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.75rem;
  font-weight: 600;
  border: 1.5px solid transparent;
  transition: transform 0.14s ease, border-color 0.14s ease, background-color 0.14s ease;

  ${({ $visualState, theme }) => {
    switch ($visualState) {
      case 'selected':
      case 'held_me':
        return css`
          background: ${theme.colors.copper};
          color: #ffffff;
          border-color: ${theme.colors.inkPrimary};
        `;
      case 'held_other':
        return css`
          background: ${theme.colors.warningBg};
          color: ${theme.colors.warning};
          border-color: rgba(183, 121, 31, 0.45);
          cursor: not-allowed;
        `;
      case 'booked':
        return css`
          background: ${theme.colors.seatBookedBg};
          color: ${theme.colors.seatBookedInk};
          border-color: ${theme.colors.seatBookedBorder};
          cursor: not-allowed;
        `;
      default:
        return css`
          background: ${theme.colors.seatAvailBg};
          color: ${theme.colors.inkPrimary};
          border-color: ${theme.colors.seatAvailBorder};

          &:hover {
            background: ${theme.colors.seatAvailable};
            color: #ffffff;
            border-color: ${theme.colors.inkPrimary};
            transform: translateY(-1px);
          }
        `;
    }
  }}
`;

export const LegendRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  padding: 0.85rem 1.2rem;
  border-top: 1px solid ${({ theme }) => theme.colors.borderHairline};
  background: ${({ theme }) => theme.colors.sand};
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.inkPrimary};
`;

export const LegendDot = styled.span<{ $tone: 'available' | 'selected' | 'held' | 'booked' }>`
  display: inline-block;
  width: 11px;
  height: 11px;
  border-radius: 3px;
  background: ${({ $tone, theme }) => {
    switch ($tone) {
      case 'selected':
        return theme.colors.seatSelected;
      case 'held':
        return theme.colors.seatHeld;
      case 'booked':
        return theme.colors.seatBooked;
      default:
        return theme.colors.seatAvailable;
    }
  }};
  margin-right: 0.4rem;
  vertical-align: middle;
`;
