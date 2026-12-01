import styled, { css } from 'styled-components';
import { NavLink } from 'react-router-dom';

export const HeaderBar = styled.header<{ $overlay: boolean; $fixedHero: boolean }>`
  position: ${({ $fixedHero }) => ($fixedHero ? 'fixed' : 'sticky')};
  top: 0;
  left: 0;
  right: 0;
  z-index: 60;
  padding-top: env(safe-area-inset-top);
  transition: background-color 0.25s ease, border-color 0.25s ease, color 0.25s ease;

  ${({ $overlay, theme }) =>
    $overlay
      ? css`
          background: linear-gradient(180deg, rgba(10, 16, 24, 0.78) 0%, rgba(10, 16, 24, 0) 100%);
          border-bottom: 1px solid transparent;
          color: ${theme.colors.inkOnDark};
        `
      : css`
          background: ${theme.colors.headerScrolledBg};
          border-bottom: 1px solid ${theme.colors.borderHairline};
          color: ${theme.colors.inkPrimary};
        `}
`;

export const HeaderInner = styled.div`
  max-width: ${({ theme }) => theme.spacing.containerMax};
  margin: 0 auto;
  padding: 0.85rem max(clamp(1rem, 3vw, 2.25rem), env(safe-area-inset-right)) 0.85rem
    max(clamp(1rem, 3vw, 2.25rem), env(safe-area-inset-left));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;

  @media (min-width: 1800px) {
    max-width: 1480px;
  }

  @media (max-width: 380px) {
    gap: 0.5rem;
    padding: 0.7rem max(0.8rem, env(safe-area-inset-right)) 0.7rem max(0.8rem, env(safe-area-inset-left));
  }
`;

export const BrandLink = styled(NavLink)<{ $overlay: boolean }>`
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  flex-shrink: 0;
  text-decoration: none;
  color: ${({ $overlay, theme }) => ($overlay ? theme.colors.inkOnDark : theme.colors.inkPrimary)};
`;

export const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: clamp(1.1rem, 1.8vw, 1.75rem);

  @media (max-width: 980px) {
    display: none;
  }
`;

export const StyledNavLink = styled(NavLink)<{ $overlay: boolean }>`
  position: relative;
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  white-space: nowrap;
  color: ${({ $overlay, theme }) =>
    $overlay ? 'rgba(247, 245, 240, 0.88)' : theme.colors.inkSecondary};
  padding: 0.3rem 0;
  transition: color 0.18s ease;

  &::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: -2px;
    height: 1.5px;
    background: ${({ $overlay, theme }) => ($overlay ? theme.colors.champagne : theme.colors.copper)};
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.22s ease;
  }

  &:hover,
  &.active {
    color: ${({ $overlay, theme }) => ($overlay ? '#ffffff' : theme.colors.inkPrimary)};

    &::after {
      transform: scaleX(1);
    }
  }
`;

export const DesktopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;

  @media (max-width: 980px) {
    display: none;
  }
`;

export const LangSwitch = styled.div<{ $overlay: boolean }>`
  display: inline-flex;
  align-items: center;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid
    ${({ $overlay, theme }) =>
      $overlay ? 'rgba(247, 245, 240, 0.32)' : theme.colors.borderStrong};
  background: ${({ $overlay, theme }) =>
    $overlay ? 'rgba(10, 16, 24, 0.38)' : theme.colors.card};
  padding: 2px;
  gap: 2px;
`;

export const LangOptionBtn = styled.button<{ $active: boolean; $overlay: boolean }>`
  min-width: 30px;
  height: 32px;
  padding: 0 0.45rem;
  border: none;
  border-radius: ${({ theme }) => theme.radii.xs};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  transition: background-color 0.16s ease, color 0.16s ease;
  background: ${({ $active, $overlay, theme }) => {
    if (!$active) return 'transparent';
    return $overlay ? '#FAF8F4' : theme.colors.btnPrimaryBg;
  }};
  color: ${({ $active, $overlay, theme }) => {
    if ($active) return $overlay ? '#0E1B2A' : theme.colors.btnPrimaryInk;
    return $overlay ? 'rgba(247, 245, 240, 0.82)' : theme.colors.inkSecondary;
  }};

  @media (max-width: 360px) {
    min-width: 26px;
    height: 28px;
    padding: 0 0.32rem;
    font-size: 0.66rem;
  }
`;

export const ThemeIconButton = styled.button<{ $overlay: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid
    ${({ $overlay, theme }) =>
      $overlay ? 'rgba(247, 245, 240, 0.32)' : theme.colors.borderStrong};
  background: ${({ $overlay, theme }) =>
    $overlay ? 'rgba(10, 16, 24, 0.38)' : theme.colors.card};
  color: ${({ $overlay, theme }) => ($overlay ? theme.colors.inkOnDark : theme.colors.inkPrimary)};
  transition: border-color 0.18s ease, background-color 0.18s ease;

  &:hover {
    border-color: ${({ $overlay, theme }) =>
      $overlay ? theme.colors.champagne : theme.colors.copper};
    background: ${({ $overlay, theme }) =>
      $overlay ? 'rgba(10, 16, 24, 0.56)' : theme.colors.sand};
  }

  @media (max-width: 360px) {
    width: 34px;
    height: 34px;
  }
`;

export const UserPill = styled(NavLink)<{ $overlay: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.9rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid
    ${({ $overlay, theme }) =>
      $overlay ? 'rgba(247, 245, 240, 0.35)' : theme.colors.borderStrong};
  background: ${({ $overlay, theme }) =>
    $overlay ? 'rgba(10, 16, 24, 0.36)' : theme.colors.sand};
  color: ${({ $overlay, theme }) => ($overlay ? theme.colors.inkOnDark : theme.colors.inkPrimary)};
  font-size: 0.82rem;
  font-weight: 600;
`;

export const MobileControls = styled.div`
  display: none;
  align-items: center;
  gap: 0.42rem;

  @media (max-width: 980px) {
    display: inline-flex;
  }

  @media (max-width: 360px) {
    gap: 0.3rem;
  }
`;

export const MobileMenuToggle = styled(ThemeIconButton)`
  width: 38px;
  height: 38px;

  @media (max-width: 360px) {
    width: 34px;
    height: 34px;
  }
`;

export const MobileDrawer = styled.div`
  background: ${({ theme }) => theme.colors.paper};
  color: ${({ theme }) => theme.colors.inkPrimary};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderHairline};
  padding: 1.15rem max(clamp(1rem, 3vw, 2.25rem), env(safe-area-inset-right))
    calc(1.35rem + env(safe-area-inset-bottom))
    max(clamp(1rem, 3vw, 2.25rem), env(safe-area-inset-left));
  box-shadow: ${({ theme }) => theme.shadows.elevated};
  max-height: calc(100dvh - 64px);
  overflow-y: auto;

  @media (min-width: 981px) {
    display: none;
  }
`;

export const MobileNavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 1rem;
`;

export const MobileNavItem = styled(NavLink)`
  padding: 0.65rem 0.75rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkPrimary};

  &.active {
    background: ${({ theme }) => theme.colors.sand};
    color: ${({ theme }) => theme.colors.copperText};
  }
`;
