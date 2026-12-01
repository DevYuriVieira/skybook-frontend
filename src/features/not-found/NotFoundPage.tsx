import { ArrowRight, Compass, Plane } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useTranslation } from '@/core/i18n/useTranslation';
import { Container, Eyebrow, GhostButton, MonoData, PrimaryButton, SurfaceCard } from '@/shared/components/Primitives';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';

const Shell = styled.section`
  padding: clamp(4rem, 8vw, 7rem) 0;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.1rem, 5vw, 3.8rem);
  font-weight: 500;
  line-height: 1.04;
  margin-top: 0.6rem;

  em {
    font-style: italic;
    color: ${({ theme }) => theme.colors.copperText};
  }
`;

const Copy = styled.p`
  margin-top: 0.9rem;
  max-width: 540px;
  font-size: 0.96rem;
  color: ${({ theme }) => theme.colors.inkSecondary};
  line-height: 1.65;
`;

const Actions = styled.div`
  margin-top: 1.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

export function NotFoundPage() {
  const { t } = useTranslation();
  useDocumentTitle('404 · Skybook');
  const navigate = useNavigate();

  return (
    <Shell aria-labelledby="not-found-heading">
      <Container>
        <SurfaceCard $padding="clamp(1.75rem, 5vw, 3.5rem)">
          <Eyebrow>
            <MonoData>{t.notFound.eyebrow}</MonoData>
          </Eyebrow>
          <Title id="not-found-heading">
            {t.notFound.headingLead} <em>{t.notFound.headingAccent}</em>.
          </Title>
          <Copy>{t.notFound.copy}</Copy>
          <Actions>
            <PrimaryButton type="button" onClick={() => navigate('/')}>
              {t.common.backHome}
              <ArrowRight size={15} aria-hidden="true" />
            </PrimaryButton>
            <GhostButton type="button" onClick={() => navigate('/destinations')}>
              <Compass size={15} aria-hidden="true" />
              {t.nav.destinations}
            </GhostButton>
            <GhostButton type="button" onClick={() => navigate('/flights')}>
              <Plane size={15} aria-hidden="true" />
              {t.hero.searchFlights}
            </GhostButton>
          </Actions>
        </SurfaceCard>
      </Container>
    </Shell>
  );
}
