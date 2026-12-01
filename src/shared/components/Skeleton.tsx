import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0%, 100% {
    opacity: 0.52;
  }
  50% {
    opacity: 0.92;
  }
`;

export const SkeletonBlock = styled.div<{ $w?: string; $h?: string; $radius?: string }>`
  width: ${({ $w }) => $w ?? '100%'};
  height: ${({ $h }) => $h ?? '16px'};
  border-radius: ${({ $radius, theme }) => $radius ?? theme.radii.xs};
  background: ${({ theme }) => theme.colors.sandDeep};
  animation: ${pulse} 1.5s ease-in-out infinite;
`;

const FlightSkeletonCard = styled.div`
  display: grid;
  grid-template-columns: 168px 1.15fr 1.25fr 0.9fr;
  gap: 1.5rem;
  align-items: center;
  padding: 1.35rem 1.5rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};

  @media (max-width: 1040px) {
    grid-template-columns: 1fr;
  }
`;

const Stack = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
`;

export function FlightCardSkeleton() {
  return (
    <FlightSkeletonCard aria-hidden="true">
      <SkeletonBlock $h="112px" $radius="8px" />
      <Stack>
        <SkeletonBlock $w="92px" $h="22px" />
        <SkeletonBlock $w="70%" $h="20px" />
        <SkeletonBlock $w="85%" $h="14px" />
      </Stack>
      <Stack>
        <SkeletonBlock $w="100%" $h="26px" />
        <SkeletonBlock $w="60%" $h="14px" />
      </Stack>
      <Stack style={{ alignItems: 'flex-end' }}>
        <SkeletonBlock $w="96px" $h="14px" />
        <SkeletonBlock $w="120px" $h="32px" />
        <SkeletonBlock $w="160px" $h="36px" />
      </Stack>
    </FlightSkeletonCard>
  );
}

const ReservationSkeletonBox = styled.div`
  padding: 1.5rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export function ReservationCardSkeleton() {
  return (
    <ReservationSkeletonBox aria-hidden="true">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem' }}>
        <SkeletonBlock $w="180px" $h="24px" />
        <SkeletonBlock $w="110px" $h="28px" />
      </div>
      <SkeletonBlock $w="65%" $h="16px" />
      <SkeletonBlock $w="100%" $h="52px" />
    </ReservationSkeletonBox>
  );
}
