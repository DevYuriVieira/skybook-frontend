import styled from 'styled-components';

export const PassCardShell = styled.article`
  display: grid;
  grid-template-columns: 1fr 230px;
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.borderHairline};
  background: ${({ theme }) => theme.colors.card};
  color: ${({ theme }) => theme.colors.inkPrimary};
  box-shadow: ${({ theme }) => theme.shadows.elevated};

  @media (max-width: 780px) {
    grid-template-columns: 1fr;
  }
`;

export const PassMainPane = styled.div`
  padding: 1.75rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  border-top: 4px solid ${({ theme }) => theme.colors.copper};
`;

export const PassStubPane = styled.div`
  padding: 1.6rem 1.4rem;
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-left: 2px dashed rgba(215, 188, 141, 0.4);

  @media (max-width: 780px) {
    border-left: none;
    border-top: 2px dashed rgba(215, 188, 141, 0.4);
  }
`;

export const PassRouteHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;

export const PassIata = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1;
  color: ${({ theme }) => theme.colors.inkPrimary};
`;

export const PassSeatHighlight = styled.div`
  text-align: right;

  span {
    display: block;
    font-size: 0.68rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.slate};
  }

  strong {
    font-family: ${({ theme }) => theme.fonts.mono};
    font-size: 2.2rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.copperText};
    line-height: 1;
  }
`;

export const PassMetaGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid ${({ theme }) => theme.colors.borderHairline};

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export const PassMetaLabel = styled.div`
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.slate};
  margin-bottom: 0.2rem;
`;

export const PassMetaValue = styled.div`
  font-size: 0.94rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.inkPrimary};
`;
