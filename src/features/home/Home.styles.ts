import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const MetricsStrip = styled.div`
  background: ${({ theme }) => theme.colors.sand};
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderHairline};
  padding: 1.6rem 0;
`;

export const MetricsGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;

  div {
    padding-left: 1.1rem;
    border-left: 1px solid ${({ theme }) => theme.colors.borderStrong};

    &:first-child {
      padding-left: 0;
      border-left: none;
    }
  }

  dt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.slate};
  }

  dd {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.35rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.inkPrimary};
    margin-top: 0.2rem;
  }

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    div {
      padding-left: 0;
      border-left: none;
    }
  }

  @media (max-width: 380px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const SectionHeaderRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
`;

export const CollectionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.75rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

export const CollectionCard = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
`;

export const FleetSplit = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.08fr;
  gap: 3rem;
  align-items: center;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`;

export const StaggeredGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;
  align-items: start;

  & > *:nth-child(even) {
    margin-top: 2.5rem;
  }

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    & > *:nth-child(even) {
      margin-top: 1.25rem;
    }
  }

  @media (max-width: 580px) {
    grid-template-columns: 1fr;
    & > *:nth-child(even) {
      margin-top: 0;
    }
  }
`;
