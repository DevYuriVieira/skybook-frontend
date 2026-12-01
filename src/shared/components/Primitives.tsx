import styled, { css, keyframes } from 'styled-components';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const SkipLink = styled.a`
  position: fixed;
  top: 0.75rem;
  left: 1rem;
  z-index: 200;
  width: 1px;
  height: 1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryInk};
  font-size: 0.85rem;
  font-weight: 600;
  box-shadow: ${({ theme }) => theme.shadows.elevated};

  &:focus {
    width: auto;
    height: auto;
    padding: 0.7rem 1.2rem;
    overflow: visible;
    clip: auto;
    white-space: normal;
  }
`;

export const Container = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.spacing.containerMax};
  margin: 0 auto;
  padding-left: max(clamp(1rem, 3vw, 2.25rem), env(safe-area-inset-left));
  padding-right: max(clamp(1rem, 3vw, 2.25rem), env(safe-area-inset-right));

  @media (min-width: 1800px) {
    max-width: 1480px;
  }

  @media (max-width: 360px) {
    padding-left: max(0.8rem, env(safe-area-inset-left));
    padding-right: max(0.8rem, env(safe-area-inset-right));
  }
`;

export const SectionBand = styled.section<{ $tone?: 'paper' | 'sand' | 'navy'; $compact?: boolean }>`
  padding: ${({ $compact, theme }) => ($compact ? 'clamp(2.5rem, 4.5vw, 3.75rem) 0' : `${theme.spacing.sectionY} 0`)};
  background-color: ${({ $tone = 'paper', theme }) =>
    $tone === 'navy'
      ? theme.colors.navyDeep
      : $tone === 'sand'
        ? theme.colors.sand
        : theme.colors.paper};
  color: ${({ $tone = 'paper', theme }) =>
    $tone === 'navy' ? theme.colors.inkOnDark : theme.colors.inkPrimary};
`;

export const SurfaceCard = styled.div<{
  $tone?: 'card' | 'paper' | 'sand' | 'navy';
  $padding?: string;
}>`
  background: ${({ $tone = 'card', theme }) => {
    if ($tone === 'navy') return theme.colors.navyMid;
    if ($tone === 'sand') return theme.colors.sand;
    if ($tone === 'paper') return theme.colors.paper;
    return theme.colors.card;
  }};
  color: ${({ $tone = 'card', theme }) =>
    $tone === 'navy' ? theme.colors.inkOnDark : theme.colors.inkPrimary};
  border: 1px solid
    ${({ $tone = 'card', theme }) =>
      $tone === 'navy' ? theme.colors.navyBorder : theme.colors.borderHairline};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ $tone = 'card', theme }) =>
    $tone === 'navy' ? theme.shadows.darkCard : theme.shadows.card};
  padding: ${({ $padding }) => $padding ?? '1.5rem'};
`;

export const GlassPanel = SurfaceCard;

export const Eyebrow = styled.span<{ $onDark?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ $onDark, theme }) => ($onDark ? theme.colors.champagne : theme.colors.copperText)};
`;

export const SectionHeading = styled.h2<{ $onDark?: boolean }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.95rem, 3.2vw, 2.85rem);
  font-weight: 500;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: ${({ $onDark, theme }) => ($onDark ? theme.colors.inkOnDark : theme.colors.inkPrimary)};

  em {
    font-style: italic;
    font-weight: 400;
  }
`;

export const MonoData = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-variant-numeric: tabular-nums;
`;

const buttonBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.86rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 0.78rem 1.35rem;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  border: 1px solid transparent;

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
    transform: none;
  }
`;

export const PrimaryButton = styled.button<{ $onDark?: boolean }>`
  ${buttonBase}
  background: ${({ $onDark, theme }) => ($onDark ? '#FAF8F4' : theme.colors.btnPrimaryBg)};
  color: ${({ $onDark, theme }) => ($onDark ? '#0E1B2A' : theme.colors.btnPrimaryInk)};

  &:hover:not(:disabled) {
    background: ${({ $onDark, theme }) => ($onDark ? '#EAE4D8' : theme.colors.btnPrimaryHover)};
    transform: translateY(-1px);
  }
`;

export const CopperButton = styled.button`
  ${buttonBase}
  background: ${({ theme }) => theme.colors.copper};
  color: #ffffff;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.copperHover};
    transform: translateY(-1px);
  }
`;

export const GhostButton = styled.button<{ $onDark?: boolean }>`
  ${buttonBase}
  background: transparent;
  color: ${({ $onDark, theme }) => ($onDark ? theme.colors.inkOnDark : theme.colors.inkPrimary)};
  border-color: ${({ $onDark, theme }) =>
    $onDark ? 'rgba(247, 245, 240, 0.34)' : theme.colors.borderStrong};

  &:hover:not(:disabled) {
    background: ${({ $onDark, theme }) =>
      $onDark ? 'rgba(247, 245, 240, 0.1)' : theme.colors.sand};
    border-color: ${({ $onDark, theme }) =>
      $onDark ? theme.colors.champagne : theme.colors.inkPrimary};
  }
`;

export const DangerButton = styled.button`
  ${buttonBase}
  background: ${({ theme }) => theme.colors.dangerBg};
  color: ${({ theme }) => theme.colors.danger};
  border-color: rgba(180, 35, 44, 0.34);

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.dangerHoverBg};
    border-color: ${({ theme }) => theme.colors.danger};
  }
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

export const Label = styled.label<{ $onDark?: boolean }>`
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.11em;
  color: ${({ $onDark, theme }) => ($onDark ? theme.colors.inkOnDarkMuted : theme.colors.slate)};
`;

const inputStyles = css`
  width: 100%;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.sm};
  color: ${({ theme }) => theme.colors.inkPrimary};
  padding: 0.72rem 0.9rem;
  font-size: 0.92rem;
  transition: border-color 0.18s ease, box-shadow 0.18s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.copper};
    box-shadow: 0 0 0 3px rgba(181, 110, 69, 0.24);
  }

  &:disabled {
    background: ${({ theme }) => theme.colors.sand};
    color: ${({ theme }) => theme.colors.inkSecondary};
    cursor: not-allowed;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.inkSecondary};
    opacity: 0.8;
  }
`;

export const TextInput = styled.input`
  ${inputStyles}
`;

export const SelectInput = styled.select`
  ${inputStyles}
  cursor: pointer;

  option {
    background: ${({ theme }) => theme.colors.card};
    color: ${({ theme }) => theme.colors.inkPrimary};
  }
`;

export const FieldError = styled.span`
  font-size: 0.78rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.danger};
`;

export const StatusBadge = styled.span<{
  $tone?: 'navy' | 'copper' | 'gold' | 'green' | 'amber' | 'red' | 'neutral';
}>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.69rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  padding: 0.28rem 0.68rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid transparent;

  ${({ $tone = 'neutral', theme }) => {
    if ($tone === 'navy') {
      return css`
        background: ${theme.colors.badgeNavyBg};
        color: ${theme.colors.badgeNavyInk};
      `;
    }
    if ($tone === 'copper' || $tone === 'gold') {
      return css`
        background: ${theme.colors.copperBg};
        color: ${theme.colors.copperText};
        border-color: rgba(181, 110, 69, 0.28);
      `;
    }
    if ($tone === 'green') {
      return css`
        background: ${theme.colors.successBg};
        color: ${theme.colors.success};
        border-color: rgba(23, 107, 77, 0.28);
      `;
    }
    if ($tone === 'amber') {
      return css`
        background: ${theme.colors.warningBg};
        color: ${theme.colors.warning};
        border-color: rgba(183, 121, 31, 0.32);
      `;
    }
    if ($tone === 'red') {
      return css`
        background: ${theme.colors.dangerBg};
        color: ${theme.colors.danger};
        border-color: rgba(180, 35, 44, 0.3);
      `;
    }
    return css`
      background: ${theme.colors.mist};
      color: ${theme.colors.inkPrimary};
      border-color: ${theme.colors.borderHairline};
    `;
  }}
`;

export const ErrorBanner = styled.div.attrs({ role: 'alert' })`
  background: ${({ theme }) => theme.colors.dangerBg};
  border: 1px solid rgba(180, 35, 44, 0.36);
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 0.85rem 1.1rem;
  color: ${({ theme }) => theme.colors.danger};
  font-size: 0.88rem;
  font-weight: 500;
  line-height: 1.45;
`;

export const InfoBanner = styled.div.attrs({ role: 'status', 'aria-live': 'polite' })`
  background: ${({ theme }) => theme.colors.mist};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 0.85rem 1.1rem;
  color: ${({ theme }) => theme.colors.inkPrimary};
  font-size: 0.86rem;
  line-height: 1.45;
`;

export const Spinner = styled.div.attrs({ role: 'status', 'aria-label': 'Loading' })`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.borderHairline};
  border-top-color: ${({ theme }) => theme.colors.copper};
  animation: ${spin} 0.75s linear infinite;
`;
