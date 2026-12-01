import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const PageIntroBand = styled.section`
  background: ${({ theme }) => theme.colors.paper};
  padding: clamp(3rem, 5.5vw, 4.75rem) 0 2.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderHairline};
`;

export const IntroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.4rem, 4.6vw, 4rem);
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.inkPrimary};
  margin-top: 0.6rem;

  em {
    font-style: italic;
    font-weight: 400;
    color: ${({ theme }) => theme.colors.copperText};
  }
`;

export const FilterStrip = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
`;

export const PillGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
`;

export const FilterChip = styled.button<{ $active: boolean }>`
  padding: 0.45rem 0.92rem;
  border-radius: ${({ theme }) => theme.radii.pill};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryBg : theme.colors.borderStrong)};
  background: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryBg : theme.colors.card)};
  color: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryInk : theme.colors.inkPrimary)};
  font-size: 0.8rem;
  font-weight: 600;
  transition: all 0.18s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.inkPrimary};
  }
`;

export const DiscoveryFeatureSplit = styled(Link)`
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: 2rem;
  align-items: center;
  padding: 1.35rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  box-shadow: ${({ theme }) => theme.shadows.card};
  margin-bottom: 2.25rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const DestinationMosaic = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.75rem;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 620px) {
    grid-template-columns: 1fr;
  }
`;

export const DestinationArticle = styled.article`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 0.95rem;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.copper};
    transform: translateY(-2px);
  }
`;

export const DetailHero = styled.section`
  position: relative;
  min-height: clamp(460px, 74dvh, 760px);
  display: flex;
  align-items: flex-end;
  padding: calc(5.75rem + env(safe-area-inset-top)) 0 2.75rem;
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  overflow: hidden;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(14, 27, 42, 0.4) 0%, rgba(14, 27, 42, 0.88) 100%);
  }

  & > div {
    position: relative;
    z-index: 2;
  }
`;

export const DetailMetaBar = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderHairline};

  dt {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.slate};
    margin-bottom: 0.25rem;
  }

  dd {
    font-size: 0.95rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.inkPrimary};
  }

  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const EditorialSplit = styled.div`
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3rem;
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const LandmarkList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1.5rem;

  li {
    padding: 1rem 1.15rem;
    border-radius: ${({ theme }) => theme.radii.sm};
    background: ${({ theme }) => theme.colors.card};
    border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  }
`;

export const ExperienceGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
  gap: 1.75rem;
`;

export const ExperienceCard = styled.article<{ $single?: boolean }>`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  display: grid;
  grid-template-columns: ${({ $single }) => ($single ? 'minmax(280px, 1.05fr) 1fr' : '1fr')};

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;
