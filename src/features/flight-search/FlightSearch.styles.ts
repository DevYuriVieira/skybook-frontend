import styled from 'styled-components';

export const SearchHeaderBand = styled.section<{ $hasPhoto?: boolean }>`
  position: relative;
  background: ${({ $hasPhoto, theme }) => ($hasPhoto ? theme.colors.navyDeep : theme.colors.sand)};
  color: ${({ $hasPhoto, theme }) => ($hasPhoto ? theme.colors.inkOnDark : theme.colors.inkPrimary)};
  padding: clamp(2.5rem, 4.5vw, 3.75rem) 0 2.5rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderHairline};
  overflow: hidden;
`;

export const SearchHeaderPhoto = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0.34;
  pointer-events: none;
`;

export const SearchTitle = styled.h1<{ $onDark?: boolean }>`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.1rem, 3.8vw, 3.3rem);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin-top: 0.45rem;
  color: ${({ $onDark, theme }) => ($onDark ? '#ffffff' : theme.colors.inkPrimary)};

  em {
    font-style: italic;
    font-weight: 400;
    color: ${({ $onDark, theme }) => ($onDark ? theme.colors.champagne : theme.colors.copperText)};
  }
`;

export const TripTypeBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 0.9rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderSubtle};
`;

export const TripToggleGroup = styled.div`
  display: inline-flex;
  border: 1px solid ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radii.xs};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.sand};
`;

export const TripToggleBtn = styled.button<{ $active: boolean }>`
  padding: 0.4rem 0.9rem;
  border: none;
  background: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryBg : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.btnPrimaryInk : theme.colors.inkPrimary)};
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  transition: background-color 0.16s ease, color 0.16s ease;
`;

export const SearchGrid = styled.form<{ $cols?: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols }) => $cols ?? 5}, minmax(0, 1fr));
  gap: 0.9rem;
  align-items: end;

  @media (max-width: 1120px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    & > button[type='submit'] {
      grid-column: 1 / -1;
      width: 100%;
    }
  }

  @media (max-width: 420px) {
    grid-template-columns: 1fr;
  }
`;

export const OutboundSelectedBanner = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
  padding: 1rem 1.25rem;
  margin-bottom: 1.25rem;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  border: 1px solid ${({ theme }) => theme.colors.navyBorder};
`;

export const PaginationBar = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 1.25rem 0 3.5rem;
  border-top: 1px solid ${({ theme }) => theme.colors.borderHairline};
`;

export const FiltersRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 2rem 0 1.25rem;
`;

export const FilterControls = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
`;

export const ResultsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  padding-bottom: 4rem;
`;

export const FlightCardWrapper = styled.article`
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: ${({ theme }) => theme.shadows.card};
  overflow: hidden;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.copper};
    transform: translateY(-1px);
  }
`;

export const FlightCardGrid = styled.div`
  display: grid;
  grid-template-columns: 150px 1.2fr 1.45fr 220px;
  gap: 1.4rem;
  align-items: center;
  padding: 1.15rem 1.35rem;

  @media (max-width: 1020px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const FlightDetailsDrawer = styled.div`
  padding: 1rem 1.35rem 1.15rem;
  background: ${({ theme }) => theme.colors.sand};
  border-top: 1px solid ${({ theme }) => theme.colors.borderHairline};
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  font-size: 0.82rem;

  dt {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 0.68rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.slate};
    margin-bottom: 0.2rem;
  }

  dd {
    color: ${({ theme }) => theme.colors.inkPrimary};
    line-height: 1.45;
  }

  @media (max-width: 820px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;

export const RouteTimeline = styled.div`
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 1.1rem;
`;

export const AirportBlock = styled.div<{ $align?: 'left' | 'right' }>`
  text-align: ${({ $align }) => $align ?? 'left'};
`;

export const TimeText = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 1.32rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkPrimary};
`;

export const IataText = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 0.84rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.copperText};
`;

export const CityText = styled.div`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.inkSecondary};
`;

export const FlightArc = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.74rem;
  color: ${({ theme }) => theme.colors.slate};
`;

export const ArcLine = styled.div`
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.slate}, transparent);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    right: 0;
    top: -3px;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.copper};
  }
`;

export const PriceColumn = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.45rem;
  padding-left: 1.25rem;
  border-left: 1px solid ${({ theme }) => theme.colors.borderHairline};

  @media (max-width: 1020px) {
    align-items: flex-start;
    padding-left: 0;
    padding-top: 0.85rem;
    border-left: none;
    border-top: 1px solid ${({ theme }) => theme.colors.borderHairline};
  }
`;

export const PriceAmount = styled.div`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 2rem;
  font-weight: 500;
  line-height: 1;
  color: ${({ theme }) => theme.colors.inkPrimary};
`;
