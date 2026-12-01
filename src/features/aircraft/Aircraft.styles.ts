import styled, { css } from 'styled-components';

export const FleetHeroBand = styled.section`
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  padding: clamp(3rem, 5vw, 4.5rem) 0 3rem;
`;

export const FleetSelectorGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 2rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

export const AircraftSelectCard = styled.button<{ $active: boolean }>`
  text-align: left;
  padding: 1.35rem 1.5rem;
  border-radius: ${({ theme }) => theme.radii.md};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.champagne : theme.colors.navyBorder)};
  background: ${({ $active, theme }) =>
    $active ? 'rgba(215, 188, 141, 0.12)' : theme.colors.navyMid};
  color: ${({ theme }) => theme.colors.inkOnDark};
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  transition: border-color 0.2s ease, background 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.champagne};
  }
`;

export const StageFrame = styled.div<{ $fullscreen?: boolean }>`
  margin-top: 2rem;
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.navyBorder};
  background: #0b1623;

  ${({ $fullscreen, theme }) =>
    $fullscreen &&
    css`
      position: fixed;
      inset: 0;
      z-index: ${theme.zIndex.modal};
      margin-top: 0;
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

export const StageControlsBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.9rem 1.2rem;
  background: ${({ theme }) => theme.colors.navyMid};
  border-bottom: 1px solid ${({ theme }) => theme.colors.navyBorder};
`;

export const ViewTabGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
`;

export const ViewTabButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.44rem 0.85rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.champagne : 'rgba(220, 228, 236, 0.24)')};
  background: ${({ $active }) => ($active ? '#FAF8F4' : 'transparent')};
  color: ${({ $active, theme }) => ($active ? '#0E1B2A' : theme.colors.inkOnDark)};
  font-size: 0.76rem;
  font-weight: 600;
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
  font-size: 0.76rem;
  font-weight: 600;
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

export const StageViewport = styled.div<{ $fullscreen?: boolean }>`
  height: ${({ $fullscreen }) => ($fullscreen ? 'auto' : '540px')};
  flex: ${({ $fullscreen }) => ($fullscreen ? '1 1 auto' : '0 0 auto')};
  min-height: 0;
  position: relative;

  @media (max-width: 760px) {
    height: ${({ $fullscreen }) => ($fullscreen ? 'auto' : '390px')};
  }
`;

export const SpecStrip = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.05rem 1.35rem;
  background: ${({ theme }) => theme.colors.navyMid};
  border-top: 1px solid ${({ theme }) => theme.colors.navyBorder};

  dt {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.champagne};
    margin-bottom: 0.2rem;
  }

  dd {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.inkOnDark};
  }

  @media (max-width: 700px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const CabinMatrixGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.35rem;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const CabinColumnCard = styled.article`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: ${({ theme }) => theme.shadows.card};
`;

export const CabinSpecList = styled.dl`
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  margin: 1rem 0 1.25rem;
  flex: 1;

  div {
    padding-top: 0.6rem;
    border-top: 1px solid ${({ theme }) => theme.colors.borderSubtle};
  }

  dt {
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.slate};
  }

  dd {
    font-size: 0.86rem;
    color: ${({ theme }) => theme.colors.inkPrimary};
    margin-top: 0.12rem;
  }
`;
