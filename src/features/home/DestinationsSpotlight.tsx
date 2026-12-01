import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FEATURED_HERO_CODES, type DestinationRegion } from '@/core/catalog/destinations';
import { getResponsiveWebpSrcSet } from '@/core/catalog/media';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { EditorialImage } from '@/shared/components/EditorialImage';
import {
  Container,
  Eyebrow,
  MonoData,
  SectionBand,
  SectionHeading,
} from '@/shared/components/Primitives';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import { SectionHeaderRow } from './Home.styles';
import {
  AsymmetricGrid,
  FeaturedCardBody,
  FeaturedDestinationCard,
  FilterTab,
  HorizontalDestinationItem,
  LowerEditorialRow,
  RegionTabs,
  SecondaryStack,
} from './Spotlight.styles';

const HERO_CODES_SET = new Set<string>(FEATURED_HERO_CODES);

const REGIONS: Array<'All' | DestinationRegion> = [
  'All',
  'Asia',
  'Europe',
  'Middle East',
  'Americas',
  'Oceania',
];

export function DestinationsSpotlight() {
  const { t, fmt } = useTranslation();
  const { destinations } = useLocalizedCatalog();
  const [region, setRegion] = useState<'All' | DestinationRegion>('All');

  const activeRegionIndex = REGIONS.indexOf(region);
  const { getTabProps } = useRovingTabIndex({
    items: REGIONS,
    activeIndex: activeRegionIndex,
    onSelect: (_, item) => setRegion(item),
  });

  const filtered =
    region === 'All'
      ? [
          ...destinations.filter((d) => !HERO_CODES_SET.has(d.code)),
          ...destinations.filter((d) => HERO_CODES_SET.has(d.code) && d.code !== 'HND'),
        ]
      : destinations.filter((d) => d.region === region);

  const primary = filtered[0] ?? destinations[0];
  const secondary = filtered.slice(1, 3);
  const rest = filtered.slice(3, 6);
  const primaryWebp = getResponsiveWebpSrcSet(primary.heroImage.src);

  return (
    <SectionBand $tone="paper" aria-labelledby="destinations-spotlight-heading">
      <Container>
        <SectionHeaderRow>
          <div>
            <Eyebrow>{t.home.spotlight.eyebrow}</Eyebrow>
            <SectionHeading id="destinations-spotlight-heading" style={{ marginTop: '0.5rem' }}>
              {t.home.spotlight.headingLead} <em>{t.home.spotlight.headingAccent}</em>{' '}
              {t.home.spotlight.headingTail}
            </SectionHeading>
          </div>

          <RegionTabs role="tablist" aria-label={t.home.spotlight.filterAria}>
            {REGIONS.map((item, idx) => (
              <FilterTab
                key={item}
                type="button"
                {...getTabProps(idx)}
                $active={region === item}
                onClick={() => setRegion(item)}
              >
                {t.regions[item]}
              </FilterTab>
            ))}
          </RegionTabs>
        </SectionHeaderRow>

        <div aria-live="polite" className="sr-only">
          {fmt(t.home.spotlight.liveCount, { count: filtered.length, region: t.regions[region] })}
        </div>

        <AsymmetricGrid>
          <FeaturedDestinationCard to={`/destinations/${primary.code}`}>
            <picture>
              {primaryWebp && (
                <source type="image/webp" srcSet={primaryWebp} sizes="(max-width: 960px) 100vw, 56vw" />
              )}
              <img src={primary.heroImage.src} alt={primary.heroImage.alt} loading="lazy" decoding="async" />
            </picture>
            <FeaturedCardBody>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                <MonoData style={{ fontSize: '0.76rem', color: '#D7BC8D', letterSpacing: '0.1em' }}>
                  {t.regions[primary.region].toUpperCase()} · {primary.code}
                </MonoData>
                <span style={{ fontSize: '0.78rem', color: 'rgba(247,245,240,0.85)' }}>
                  {t.home.spotlight.best}: {primary.bestSeason}
                </span>
              </div>
              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(1.6rem, 2.8vw, 2.5rem)', fontWeight: 500 }}>
                {primary.city}, {primary.country}
              </h3>
              <p style={{ marginTop: '0.6rem', fontSize: '0.92rem', color: 'rgba(247,245,240,0.88)', maxWidth: 520 }}>
                {primary.summary}
              </p>
              <div style={{ marginTop: '1.15rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.84rem', fontWeight: 600, color: '#D7BC8D' }}>
                {t.home.spotlight.exploreGuide}
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            </FeaturedCardBody>
          </FeaturedDestinationCard>

          <SecondaryStack>
            {secondary.map((dest) => (
              <HorizontalDestinationItem key={dest.code} to={`/destinations/${dest.code}`}>
                <EditorialImage
                  src={dest.heroImage.src}
                  alt={dest.heroImage.alt}
                  ratio="4/3"
                  sizes="(max-width: 960px) 100vw, 24vw"
                  interactive
                />
                <div>
                  <MonoData style={{ fontSize: '0.72rem', color: 'var(--sb-slate)', letterSpacing: '0.08em' }}>
                    {dest.code} · {t.regions[dest.region].toUpperCase()}
                  </MonoData>
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.45rem', fontWeight: 500, marginTop: '0.25rem' }}>
                    {dest.city}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: 'var(--sb-ink-muted)', marginTop: '0.35rem', lineHeight: 1.5 }}>
                    {dest.editorialTagline}
                  </p>
                  <div style={{ marginTop: '0.7rem', fontSize: '0.78rem', fontWeight: 700, color: 'var(--sb-copper-text)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {t.home.spotlight.readGuide} <ArrowUpRight size={14} aria-hidden="true" />
                  </div>
                </div>
              </HorizontalDestinationItem>
            ))}
          </SecondaryStack>
        </AsymmetricGrid>

        {rest.length > 0 && (
          <LowerEditorialRow>
            {rest.map((dest) => (
              <Link
                key={dest.code}
                to={`/destinations/${dest.code}`}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
              >
                <EditorialImage
                  src={dest.heroImage.src}
                  alt={dest.heroImage.alt}
                  ratio="16/9"
                  sizes="(max-width: 860px) 100vw, 32vw"
                  interactive
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.3rem', fontWeight: 500 }}>
                    {dest.city}, {dest.country}
                  </h3>
                  <MonoData style={{ fontSize: '0.74rem', color: 'var(--sb-slate)' }}>{dest.code}</MonoData>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--sb-ink-muted)' }}>{dest.editorialTagline}</p>
              </Link>
            ))}
          </LowerEditorialRow>
        )}

        <div style={{ marginTop: '2.25rem', display: 'flex', justifyContent: 'flex-end' }}>
          <Link
            to="/destinations"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: 700,
              fontSize: '0.88rem',
              color: 'var(--sb-ink)',
              borderBottom: '1.5px solid var(--sb-copper)',
              paddingBottom: '0.2rem',
            }}
          >
            {fmt(t.home.spotlight.viewAll, { count: destinations.length })}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </SectionBand>
  );
}
