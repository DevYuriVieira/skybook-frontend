import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const RegionTabs = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

export const FilterTab = styled.button<{ $active: boolean }>`
  padding: 0.46rem 0.95rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryBg : theme.colors.borderStrong)};
  background: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryBg : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryInk : theme.colors.inkPrimary)};
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.inkPrimary};
  }
`;

export const AsymmetricGrid = styled.div`
  display: grid;
  grid-template-columns: 1.32fr 1fr;
  gap: 1.75rem;
  align-items: stretch;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`;

export const FeaturedDestinationCard = styled(Link)`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: clamp(320px, 46vw, 480px);
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};

  picture {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform ${({ theme }) => theme.motion.editorial} ${({ theme }) => theme.motion.easeOut};
  }

  &:hover img {
    transform: scale(1.03);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(10, 16, 24, 0.08) 25%, rgba(10, 16, 24, 0.88) 100%);
  }
`;

export const FeaturedCardBody = styled.div`
  position: relative;
  z-index: 2;
  padding: 2rem;
`;

export const SecondaryStack = styled.div`
  display: grid;
  grid-template-rows: repeat(2, 1fr);
  gap: 1.35rem;
`;

export const HorizontalDestinationItem = styled(Link)`
  display: grid;
  grid-template-columns: 0.95fr 1.05fr;
  gap: 1.15rem;
  padding: 0.95rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  align-items: center;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.copper};
    transform: translateY(-2px);
  }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const LowerEditorialRow = styled.div`
  margin-top: 1.75rem;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;
