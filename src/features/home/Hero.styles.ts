import styled, { css, keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const heroProgress = keyframes`
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
`;

const heroTextReveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const HeroShell = styled.section`
  position: relative;
  width: 100%;
  min-height: 100svh;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  overflow: hidden;
  padding-top: calc(clamp(5.2rem, 9dvh, 7.25rem) + env(safe-area-inset-top));
  padding-bottom: calc(clamp(1.25rem, 3.2dvh, 2.75rem) + env(safe-area-inset-bottom));

  @media (max-width: 640px) {
    justify-content: space-between;
    padding-top: calc(4.85rem + env(safe-area-inset-top));
    padding-bottom: calc(1.15rem + env(safe-area-inset-bottom));
  }

  @media (max-height: 740px) and (min-width: 960px) {
    padding-top: calc(4.75rem + env(safe-area-inset-top));
    padding-bottom: calc(1.15rem + env(safe-area-inset-bottom));
  }
`;

export const HeroBackdrop = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
    background: linear-gradient(
      115deg,
      rgba(10, 16, 24, 0.88) 0%,
      rgba(10, 16, 24, 0.46) 46%,
      rgba(10, 16, 24, 0.78) 100%
    );
  }

  @media (max-width: 640px) {
    &::after {
      background: linear-gradient(
        180deg,
        rgba(10, 16, 24, 0.72) 0%,
        rgba(10, 16, 24, 0.44) 36%,
        rgba(10, 16, 24, 0.88) 100%
      );
    }
  }
`;

export const HeroSlidePicture = styled.picture<{ $active: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: ${({ $active }) => ($active ? 1 : 0)};
  transform: ${({ $active }) => ($active ? 'scale(1)' : 'scale(1.045)')};
  transition: opacity 1.15s ${({ theme }) => theme.motion.easeOut}, transform 6.2s ease-out;
  z-index: 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 45%;
  }

  @media (min-aspect-ratio: 21/10) {
    img {
      object-position: center 40%;
    }
  }
`;

export const HeroContent = styled.div`
  position: relative;
  z-index: 3;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: clamp(1.35rem, 3.2dvh, 2.5rem);
  min-height: calc(100dvh - clamp(7.2rem, 13dvh, 10rem) - env(safe-area-inset-top) - env(safe-area-inset-bottom));

  @media (max-width: 640px) {
    justify-content: space-between;
    gap: 1.25rem;
  }

  @media (max-height: 760px) and (min-width: 960px) {
    gap: 1.25rem;
  }
`;

export const HeroTopRow = styled.div`
  display: grid;
  grid-template-columns: 1.26fr 0.74fr;
  gap: clamp(1.25rem, 2.6vw, 2.5rem);
  align-items: end;
  margin-top: auto;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
    gap: 1.2rem;
  }

  @media (horizontal-viewport-segments: 2) {
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }
`;

export const HeroCopyAnimated = styled.div`
  animation: ${heroTextReveal} 0.52s ${({ theme }) => theme.motion.easeOut};
`;

export const HeroDisplayTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.2rem, 5.4vw, 5.45rem);
  font-weight: 500;
  line-height: 0.96;
  letter-spacing: -0.025em;
  color: ${({ theme }) => theme.colors.inkOnDark};
  margin-top: 0.7rem;

  em {
    font-style: italic;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.champagne};
  }

  @media (min-width: 1800px) {
    font-size: clamp(4.2rem, 4.8vw, 6.1rem);
  }

  @media (max-height: 780px) and (min-width: 960px) {
    font-size: clamp(2.5rem, 4.4vw, 4.1rem);
  }

  @media (max-width: 380px) {
    font-size: clamp(1.95rem, 9.2vw, 2.45rem);
    line-height: 1.02;
  }
`;

export const HeroLead = styled.p`
  margin-top: clamp(0.75rem, 1.8dvh, 1.15rem);
  max-width: min(580px, 100%);
  font-size: clamp(0.9rem, 1.25vw, 1.08rem);
  line-height: 1.62;
  color: rgba(247, 245, 240, 0.9);

  @media (min-width: 1800px) {
    max-width: 640px;
    font-size: 1.12rem;
  }

  @media (max-height: 740px) and (min-width: 960px) {
    font-size: 0.94rem;
    line-height: 1.52;
  }

  @media (max-width: 380px) {
    font-size: 0.86rem;
    line-height: 1.5;
  }
`;

export const HeroSwitcherBox = styled.div`
  justify-self: end;
  text-align: right;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.65rem;

  @media (max-width: 980px) {
    justify-self: start;
    align-items: flex-start;
    text-align: left;
    width: 100%;
  }
`;

export const HeroCoordMeta = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.champagne};

  @media (max-width: 360px) {
    font-size: 0.66rem;
  }
`;

export const HeroTagline = styled.div`
  font-size: 0.85rem;
  color: rgba(247, 245, 240, 0.9);
  max-width: 340px;
  line-height: 1.48;

  @media (max-width: 980px) {
    max-width: 520px;
  }

  @media (max-width: 480px) {
    display: none;
  }
`;

export const HeroGuideLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.champagne};
  border-bottom: 1px solid rgba(215, 188, 141, 0.55);
  padding-bottom: 0.1rem;

  &:hover {
    border-bottom-color: ${({ theme }) => theme.colors.champagne};
  }
`;

export const HeroTabs = styled.div`
  display: flex;
  gap: 0.38rem;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;

  @media (max-width: 980px) {
    justify-content: flex-start;
  }

  @media (max-width: 480px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    max-width: 100%;
    padding-bottom: 2px;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const HeroTabButton = styled.button<{ $active: boolean; $running: boolean }>`
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  padding: 0.44rem 0.82rem 0.52rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.champagne : 'rgba(247, 245, 240, 0.3)')};
  background: ${({ $active }) => ($active ? '#FAF8F4' : 'rgba(10, 16, 24, 0.56)')};
  color: ${({ $active }) => ($active ? '#0E1B2A' : '#FAF8F4')};
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.champagne};
  }

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2.5px;
    background: ${({ theme }) => theme.colors.copper};
    transform-origin: left;
    transform: scaleX(0);
    ${({ $active, $running }) =>
      $active &&
      $running &&
      css`
        animation: ${heroProgress} 6s linear forwards;
      `}
    ${({ $active, $running }) =>
      $active &&
      !$running &&
      css`
        transform: scaleX(1);
      `}
  }
`;

export const HeroPauseBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 31px;
  height: 31px;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid rgba(247, 245, 240, 0.32);
  background: rgba(10, 16, 24, 0.56);
  color: ${({ theme }) => theme.colors.inkOnDark};
  transition: border-color 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.champagne};
  }
`;

export const IntegratedSearchBar = styled.form`
  background: ${({ theme }) => theme.colors.paper};
  color: ${({ theme }) => theme.colors.inkPrimary};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.elevated};
  padding: clamp(0.85rem, 1.8vw, 1.2rem) clamp(0.95rem, 2vw, 1.3rem);
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr)) auto;
  gap: 0.75rem;
  align-items: end;

  @media (max-width: 1180px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));

    & > button[type='submit'] {
      grid-column: 1 / -1;
      width: 100%;
    }
  }

  @media (max-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.7rem;
  }

  @media (max-width: 400px) {
    grid-template-columns: 1fr;
    padding: 0.85rem;
  }
`;
