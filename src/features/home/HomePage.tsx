import { ArrowRight, ArrowUpRight, Compass } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { EDITORIAL_MEDIA } from '@/core/catalog/media';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { EditorialImage } from '@/shared/components/EditorialImage';
import {
  Container,
  Eyebrow,
  GhostButton,
  MonoData,
  PrimaryButton,
  SectionBand,
  SectionHeading,
} from '@/shared/components/Primitives';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { DestinationsSpotlight } from './DestinationsSpotlight';
import { FleetPreviewBand } from './FleetPreviewBand';
import { HeroSection } from './HeroSection';
import {
  CollectionCard,
  CollectionsGrid,
  MetricsGrid,
  MetricsStrip,
  SectionHeaderRow,
  StaggeredGrid,
} from './Home.styles';

const CompanionBanner = styled.div`
  position: relative;
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  padding: clamp(1.75rem, 5vw, 4rem);
  background: ${({ theme }) => theme.colors.navyDeep};
  color: ${({ theme }) => theme.colors.inkOnDark};
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  align-items: center;

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.34;
  }

  & > * {
    position: relative;
    z-index: 2;
  }

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const TimelineSteps = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;

  li {
    padding: 0.9rem 1rem;
    border-radius: ${({ theme }) => theme.radii.sm};
    background: rgba(14, 27, 42, 0.74);
    border: 1px solid rgba(220, 228, 236, 0.22);
    font-size: 0.84rem;
  }

  @media (max-width: 440px) {
    grid-template-columns: 1fr;
  }
`;

export function HomePage() {
  const { locale, t } = useTranslation();
  const { collections, beyondStories } = useLocalizedCatalog();
  useDocumentTitle(locale === 'pt' ? 'Skybook — Além do Destino' : 'Skybook — Beyond the Destination');
  const navigate = useNavigate();

  return (
    <>
      <HeroSection />

      <MetricsStrip aria-label={t.home.metrics.networkLabel}>
        <Container>
          <MetricsGrid>
            <div>
              <dt>{t.home.metrics.networkLabel}</dt>
              <dd>{t.home.metrics.networkValue}</dd>
            </div>
            <div>
              <dt>{t.home.metrics.architectureLabel}</dt>
              <dd>{t.home.metrics.architectureValue}</dd>
            </div>
            <div>
              <dt>{t.home.metrics.transparencyLabel}</dt>
              <dd>{t.home.metrics.transparencyValue}</dd>
            </div>
            <div>
              <dt>{t.home.metrics.integrityLabel}</dt>
              <dd>{t.home.metrics.integrityValue}</dd>
            </div>
          </MetricsGrid>
        </Container>
      </MetricsStrip>

      <DestinationsSpotlight />

      <SectionBand $tone="sand" aria-labelledby="collections-heading">
        <Container>
          <SectionHeaderRow>
            <div>
              <Eyebrow>{t.home.collections.eyebrow}</Eyebrow>
              <SectionHeading id="collections-heading" style={{ marginTop: '0.5rem' }}>
                {t.home.collections.headingLead} <em>{t.home.collections.headingAccent}</em>.
              </SectionHeading>
            </div>
            <p style={{ maxWidth: 420, fontSize: '0.92rem', color: 'var(--sb-ink-muted)' }}>
              {t.home.collections.lead}
            </p>
          </SectionHeaderRow>

          <CollectionsGrid>
            {collections.map((col) => (
              <CollectionCard key={col.slug} to={`/destinations?collection=${col.slug}`}>
                <EditorialImage src={col.image.src} alt={col.image.alt} ratio="3/4" interactive />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Eyebrow>{col.eyebrow}</Eyebrow>
                  <MonoData style={{ fontSize: '0.72rem', color: 'var(--sb-slate)' }}>
                    {col.destinationCodes.join(' · ')}
                  </MonoData>
                </div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.55rem', fontWeight: 500 }}>
                  {col.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--sb-ink-muted)', lineHeight: 1.55 }}>
                  {col.description}
                </p>
              </CollectionCard>
            ))}
          </CollectionsGrid>
        </Container>
      </SectionBand>

      <FleetPreviewBand />

      <SectionBand $tone="paper" aria-labelledby="beyond-flight-heading">
        <Container>
          <SectionHeaderRow>
            <div>
              <Eyebrow>{t.home.beyond.eyebrow}</Eyebrow>
              <SectionHeading id="beyond-flight-heading" style={{ marginTop: '0.5rem' }}>
                {t.home.beyond.headingLead} <em>{t.home.beyond.headingAccent}</em>.
              </SectionHeading>
            </div>
            <GhostButton type="button" onClick={() => navigate('/destinations')}>
              <Compass size={15} aria-hidden="true" />
              {t.home.beyond.browseAll}
            </GhostButton>
          </SectionHeaderRow>

          <StaggeredGrid>
            {beyondStories.map((story) => (
              <Link
                key={story.id}
                to={`/destinations/${story.destinationCode}`}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <EditorialImage src={story.image.src} alt={story.image.alt} ratio="3/4" interactive />
                <Eyebrow>{story.category}</Eyebrow>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.32rem', fontWeight: 500, lineHeight: 1.2 }}>
                  {story.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--sb-ink-muted)', lineHeight: 1.55 }}>
                  {story.excerpt}
                </p>
                <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--sb-ink)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {story.location} <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </StaggeredGrid>
        </Container>
      </SectionBand>

      <SectionBand $tone="sand" $compact aria-labelledby="companion-teaser-heading">
        <Container>
          <CompanionBanner>
            <img src={EDITORIAL_MEDIA.companionHorizon.src} alt="" aria-hidden="true" loading="lazy" />
            <div>
              <Eyebrow $onDark>{t.home.companion.eyebrow}</Eyebrow>
              <SectionHeading id="companion-teaser-heading" $onDark style={{ marginTop: '0.55rem' }}>
                {t.home.companion.headingLead} <em>{t.home.companion.headingAccent}</em>.
              </SectionHeading>
              <p style={{ marginTop: '0.85rem', color: '#D2DCE6', fontSize: '0.94rem', maxWidth: 480 }}>
                {t.home.companion.lead}
              </p>
              <div style={{ marginTop: '1.4rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <PrimaryButton type="button" $onDark onClick={() => navigate('/profile')}>
                  {t.home.companion.openJourney}
                  <ArrowRight size={15} aria-hidden="true" />
                </PrimaryButton>
                <GhostButton type="button" $onDark onClick={() => navigate('/flights')}>
                  {t.home.companion.exploreFlights}
                </GhostButton>
              </div>
            </div>

            <TimelineSteps aria-label={t.home.companion.eyebrow}>
              <li>
                <MonoData style={{ color: '#D7BC8D', fontSize: '0.7rem' }}>{t.home.companion.step1Title}</MonoData>
                <div style={{ fontWeight: 600, marginTop: 4 }}>{t.home.companion.step1Desc}</div>
              </li>
              <li>
                <MonoData style={{ color: '#D7BC8D', fontSize: '0.7rem' }}>{t.home.companion.step2Title}</MonoData>
                <div style={{ fontWeight: 600, marginTop: 4 }}>{t.home.companion.step2Desc}</div>
              </li>
              <li>
                <MonoData style={{ color: '#D7BC8D', fontSize: '0.7rem' }}>{t.home.companion.step3Title}</MonoData>
                <div style={{ fontWeight: 600, marginTop: 4 }}>{t.home.companion.step3Desc}</div>
              </li>
              <li>
                <MonoData style={{ color: '#D7BC8D', fontSize: '0.7rem' }}>{t.home.companion.step4Title}</MonoData>
                <div style={{ fontWeight: 600, marginTop: 4 }}>{t.home.companion.step4Desc}</div>
              </li>
            </TimelineSteps>
          </CompanionBanner>
        </Container>
      </SectionBand>
    </>
  );
}
