import { Link } from 'react-router-dom';
import styled, { css, keyframes } from 'styled-components';
import { PrimaryButton, TextInput } from '@/shared/components/Primitives';

const kenBurnsSlow = keyframes`
  0% { transform: scale(1) translate3d(0, 0, 0); }
  100% { transform: scale(1.08) translate3d(-1.5%, -1%, 0); }
`;

const floatAmbient = keyframes`
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(18px, -14px, 0) scale(1.08); }
`;

const panelReveal = keyframes`
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

export const flightArcDash = keyframes`
  to { stroke-dashoffset: -120; }
`;

export const pulseBeacon = keyframes`
  0% { transform: scale(0.9); opacity: 0.9; }
  70% { transform: scale(2.1); opacity: 0; }
  100% { transform: scale(2.1); opacity: 0; }
`;

export const AuthSplitLayout = styled.div`
  min-height: calc(100dvh - 68px);
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  background: ${({ theme }) => theme.colors.paper};

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const AuthVisualPane = styled.section`
  position: relative;
  min-height: 480px;
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2rem;
  padding: clamp(2rem, 4.2vw, 3.5rem);
  overflow: hidden;

  & > img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    animation: ${kenBurnsSlow} 24s ease-in-out infinite alternate;
    will-change: transform;

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      165deg,
      rgba(10, 18, 30, 0.56) 0%,
      rgba(10, 18, 30, 0.72) 52%,
      rgba(8, 14, 24, 0.94) 100%
    );
  }

  @media (max-width: 960px) {
    min-height: auto;
    padding: 2rem 1.25rem;
  }
`;

export const AmbientGlowOrb = styled.div<{ $variant: 'copper' | 'champagne' }>`
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  z-index: 1;
  filter: blur(56px);
  opacity: 0.34;
  animation: ${floatAmbient} 11s ease-in-out infinite alternate;

  ${({ $variant }) =>
    $variant === 'copper'
      ? css`
          width: 320px;
          height: 320px;
          top: -80px;
          right: -60px;
          background: #b56e45;
        `
      : css`
          width: 280px;
          height: 280px;
          bottom: -70px;
          left: -60px;
          background: #d7bc8d;
          animation-delay: -5s;
        `}

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const AuthFormPane = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(1.75rem, 4.5vw, 3.5rem) 1.25rem;
  background: radial-gradient(
      circle at 85% 12%,
      rgba(181, 110, 69, 0.08),
      transparent 44%
    ),
    radial-gradient(circle at 12% 88%, rgba(215, 188, 141, 0.08), transparent 46%);
`;

export const AuthCardBox = styled.div`
  width: 100%;
  max-width: 492px;
  animation: ${panelReveal} 0.48s ${({ theme }) => theme.motion.easeOut};

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const AuthGlassCard = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: ${({ theme }) => theme.radii.lg};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  box-shadow: ${({ theme }) => theme.shadows.elevated};
  padding: clamp(1.4rem, 3.8vw, 2.15rem);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #0e1b2a, #b56e45 48%, #d7bc8d);
  }
`;

export const AuthModeTabs = styled.nav`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.35rem;
  padding: 0.3rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.sand};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  margin-bottom: 1.45rem;
`;

export const AuthModeTab = styled(Link)<{ $active: boolean }>`
  text-align: center;
  padding: 0.54rem 0.75rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  transition: all 0.2s ease;

  ${({ $active, theme }) =>
    $active
      ? css`
          background: ${theme.colors.card};
          color: ${theme.colors.inkPrimary};
          box-shadow: ${theme.shadows.card};
        `
      : css`
          color: ${theme.colors.inkSecondary};
          &:hover {
            color: ${theme.colors.inkPrimary};
          }
        `}
`;

export const AuthHeading = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.9rem, 3vw, 2.3rem);
  font-weight: 500;
  color: ${({ theme }) => theme.colors.inkPrimary};
  margin-bottom: 0.38rem;
  line-height: 1.08;
`;

export const AuthSubtitle = styled.p`
  color: ${({ theme }) => theme.colors.inkSecondary};
  font-size: 0.9rem;
  margin-bottom: 1.45rem;
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
`;

export const FormRowSplit = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 0.85rem;

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
`;

export const InputIconWrap = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const LeadingIcon = styled.span`
  position: absolute;
  left: 0.85rem;
  display: inline-flex;
  color: ${({ theme }) => theme.colors.slate};
  pointer-events: none;
`;

export const IconTextInput = styled(TextInput)<{ $hasToggle?: boolean }>`
  padding-left: 2.5rem;
  padding-right: ${({ $hasToggle }) => ($hasToggle ? '2.65rem' : '0.85rem')};
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.copper};
    box-shadow: 0 0 0 3px rgba(181, 110, 69, 0.16);
  }
`;

export const PasswordToggleBtn = styled.button`
  position: absolute;
  right: 0.45rem;
  width: 32px;
  height: 32px;
  border: none;
  border-radius: ${({ theme }) => theme.radii.xs};
  background: transparent;
  color: ${({ theme }) => theme.colors.slate};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s ease, background-color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.inkPrimary};
    background: ${({ theme }) => theme.colors.sand};
  }
`;

export const InlineMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
  font-size: 0.82rem;
`;

export const RememberLabel = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  color: ${({ theme }) => theme.colors.inkSecondary};
  cursor: pointer;
  font-weight: 500;

  input {
    accent-color: ${({ theme }) => theme.colors.copper};
    width: 15px;
    height: 15px;
  }
`;

export const TextActionBtn = styled.button`
  border: none;
  background: transparent;
  padding: 0;
  color: ${({ theme }) => theme.colors.copperText};
  font-size: 0.82rem;
  font-weight: 600;

  &:hover {
    text-decoration: underline;
  }
`;

export const ShimmerPrimaryButton = styled(PrimaryButton)`
  position: relative;
  overflow: hidden;
  width: 100%;
  margin-top: 0.2rem;

  &::after {
    content: '';
    position: absolute;
    top: -25%;
    bottom: -25%;
    left: -65%;
    width: 48%;
    background: linear-gradient(
      110deg,
      transparent 0%,
      rgba(255, 245, 224, 0.26) 50%,
      transparent 100%
    );
    transform: skewX(-18deg);
    transition: left 0.65s ${({ theme }) => theme.motion.easeOut};
  }

  &:hover:not(:disabled)::after {
    left: 130%;
  }
`;

export const OrDivider = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 1rem 0 0.75rem;
  color: ${({ theme }) => theme.colors.slate};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.7rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.colors.borderHairline};
  }
`;

export const DemoAccessButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.75rem 0.95rem;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  background: ${({ theme }) => theme.colors.sand};
  color: ${({ theme }) => theme.colors.inkPrimary};
  text-align: left;
  transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease,
    background-color 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    border-color: ${({ theme }) => theme.colors.copper};
    box-shadow: 0 8px 20px rgba(181, 110, 69, 0.14);
  }
`;

export const CabinChipGroup = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.4rem;

  @media (max-width: 440px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const CabinChip = styled.button<{ $active: boolean }>`
  padding: 0.46rem 0.45rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.copper : theme.colors.borderStrong)};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.copperBg : theme.colors.card};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.copperText : theme.colors.inkSecondary};
  font-size: 0.72rem;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: all 0.16s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.copper};
  }
`;

export const SecurityFooterNote = styled.p`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin-top: 1rem;
  font-size: 0.74rem;
  color: ${({ theme }) => theme.colors.slate};
  text-align: center;
`;

export const AuthFooter = styled.p`
  margin-top: 0.9rem;
  font-size: 0.86rem;
  color: ${({ theme }) => theme.colors.inkSecondary};
  text-align: center;

  a {
    color: ${({ theme }) => theme.colors.copperText};
    font-weight: 700;
    text-decoration: underline;
  }
`;
