import { useState } from 'react';
import { ArrowRight, Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { CabinClass } from '@/core/types/api';
import { EditorialImage } from '@/shared/components/EditorialImage';
import {
  Container,
  Eyebrow,
  GhostButton,
  PrimaryButton,
  SectionBand,
  SectionHeading,
} from '@/shared/components/Primitives';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import { FleetSplit } from './Home.styles';

const CabinTabsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin: 1.75rem 0 1.35rem;
`;

const CabinTabBtn = styled.button<{ $active: boolean }>`
  padding: 0.48rem 0.9rem;
  border-radius: ${({ theme }) => theme.radii.xs};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.champagne : 'rgba(220, 228, 236, 0.25)')};
  background: ${({ $active }) => ($active ? '#FAF8F4' : 'transparent')};
  color: ${({ $active, theme }) => ($active ? '#0E1B2A' : theme.colors.inkOnDark)};
  font-size: 0.78rem;
  font-weight: 600;
  transition: all 0.18s ease;
`;

const SpecsGrid = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.25rem 0;
  border-top: 1px solid ${({ theme }) => theme.colors.navyBorder};
  border-bottom: 1px solid ${({ theme }) => theme.colors.navyBorder};
  margin-bottom: 1.5rem;

  dt {
    font-size: 0.7rem;
    font-weight: 700;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.champagne};
    margin-bottom: 0.2rem;
  }

  dd {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.inkOnDark};
  }

  @media (max-width: 400px) {
    grid-template-columns: 1fr;
  }
`;

export function FleetPreviewBand() {
  const navigate = useNavigate();
  const { t, fmt } = useTranslation();
  const { cabinComparison } = useLocalizedCatalog();
  const [selectedCabin, setSelectedCabin] = useState<CabinClass>('BUSINESS');

  const activeIdx = Math.max(
    0,
    cabinComparison.findIndex((c) => c.cabinClass === selectedCabin)
  );
  const spec = cabinComparison[activeIdx] ?? cabinComparison[2];

  const { getTabProps } = useRovingTabIndex({
    items: cabinComparison,
    activeIndex: activeIdx,
    onSelect: (_, item) => setSelectedCabin(item.cabinClass),
  });

  return (
    <SectionBand $tone="navy" aria-labelledby="fleet-preview-heading">
      <Container>
        <FleetSplit>
          <div>
            <Eyebrow $onDark>{t.home.fleet.eyebrow}</Eyebrow>
            <SectionHeading id="fleet-preview-heading" $onDark style={{ marginTop: '0.55rem' }}>
              {t.home.fleet.headingLead} <em>{t.home.fleet.headingAccent}</em>.
            </SectionHeading>
            <p style={{ marginTop: '0.9rem', color: '#B8C5D4', fontSize: '0.95rem', lineHeight: 1.65 }}>
              {t.home.fleet.lead}
            </p>

            <CabinTabsRow role="tablist" aria-label={t.home.fleet.eyebrow}>
              {cabinComparison.map((item, idx) => (
                <CabinTabBtn
                  key={item.cabinClass}
                  type="button"
                  {...getTabProps(idx)}
                  $active={selectedCabin === item.cabinClass}
                  onClick={() => setSelectedCabin(item.cabinClass)}
                >
                  {item.name}
                </CabinTabBtn>
              ))}
            </CabinTabsRow>

            <div role="tabpanel" aria-label={spec.name}>
              <p style={{ color: '#F7F5F0', fontSize: '0.95rem', marginBottom: '1rem' }}>
                {spec.tagline}
              </p>

              <SpecsGrid>
                <div>
                  <dt>{t.home.fleet.seatPitch}</dt>
                  <dd>{spec.pitch}</dd>
                </div>
                <div>
                  <dt>{t.home.fleet.recline}</dt>
                  <dd>{spec.recline}</dd>
                </div>
                <div>
                  <dt>{t.home.fleet.dining}</dt>
                  <dd>{spec.dining}</dd>
                </div>
                <div>
                  <dt>{t.home.fleet.groundPrivilege}</dt>
                  <dd>{spec.loungeAccess}</dd>
                </div>
              </SpecsGrid>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
              <PrimaryButton type="button" $onDark onClick={() => navigate('/aircraft')}>
                <Box size={15} aria-hidden="true" />
                {t.home.fleet.launch3d}
              </PrimaryButton>
              <GhostButton type="button" $onDark onClick={() => navigate(`/flights?cabinClass=${selectedCabin}`)}>
                {fmt(t.home.fleet.searchCabin, { cabin: spec.name })}
                <ArrowRight size={15} aria-hidden="true" />
              </GhostButton>
            </div>
          </div>

          <div>
            <EditorialImage src={spec.image.src} alt={spec.image.alt} ratio="4/3" />
            <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.8rem', color: '#B8C5D4' }}>
              <span>{spec.name} · {spec.aisleAccess}</span>
              <span>{spec.baggage}</span>
            </div>
          </div>
        </FleetSplit>
      </Container>
    </SectionBand>
  );
}
