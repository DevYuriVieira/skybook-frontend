import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin, Search } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { type DestinationRegion } from '@/core/catalog/destinations';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { GlobalRouteMap } from './GlobalRouteMap';
import { EditorialImage } from '@/shared/components/EditorialImage';
import {
  Container,
  Eyebrow,
  MonoData,
  SectionBand,
  StatusBadge,
  TextInput,
} from '@/shared/components/Primitives';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import {
  DestinationArticle,
  DestinationMosaic,
  DiscoveryFeatureSplit,
  FilterChip,
  FilterStrip,
  IntroTitle,
  PageIntroBand,
  PillGroup,
} from './Destinations.styles';

const REGIONS: Array<'All' | DestinationRegion> = [
  'All',
  'Asia',
  'Europe',
  'Middle East',
  'Americas',
  'Oceania',
];

export function DestinationDiscoveryPage() {
  const { t, locale } = useTranslation();
  const { destinations, collections } = useLocalizedCatalog();
  useDocumentTitle(t.destinations.eyebrow);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCollection = searchParams.get('collection') ?? '';
  const [region, setRegion] = useState<'All' | DestinationRegion>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const regionTabs = useRovingTabIndex({
    items: REGIONS,
    activeIndex: REGIONS.indexOf(region),
    onSelect: (_, next) => setRegion(next),
  });

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return destinations.filter((dest) => {
      if (region !== 'All' && dest.region !== region) return false;
      if (activeCollection && !dest.collections.includes(activeCollection)) return false;
      if (
        q &&
        !dest.city.toLowerCase().includes(q) &&
        !dest.country.toLowerCase().includes(q) &&
        !dest.code.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [destinations, region, activeCollection, searchQuery]);

  const handleCollection = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (!slug || slug === activeCollection) {
      next.delete('collection');
    } else {
      next.set('collection', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const editorPick = filtered[0] ?? destinations[0];
  const gridItems = filtered.slice(1);

  return (
    <>
      <PageIntroBand>
        <Container>
          <Eyebrow>{t.destinations.eyebrow}</Eyebrow>
          <IntroTitle>
            {t.destinations.headingLead} <em>{t.destinations.headingAccent}</em>.
          </IntroTitle>
          <p style={{ marginTop: '0.85rem', maxWidth: 640, color: 'var(--sb-ink-muted)', fontSize: '1rem' }}>
            {t.destinations.lead}
          </p>

          <div style={{ marginTop: '1.5rem', maxWidth: 440, position: 'relative' }}>
            <label htmlFor="destination-quick-search" className="sr-only">
              {t.destinations.searchPlaceholder}
            </label>
            <Search
              size={16}
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: '0.9rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--sb-slate)',
                pointerEvents: 'none',
              }}
            />
            <TextInput
              id="destination-quick-search"
              type="search"
              placeholder={t.destinations.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <FilterStrip>
            <PillGroup role="tablist" aria-label={t.home.spotlight.filterAria}>
              {REGIONS.map((item, idx) => (
                <FilterChip
                  key={item}
                  type="button"
                  {...regionTabs.getTabProps(idx)}
                  $active={region === item}
                  onClick={() => setRegion(item)}
                >
                  {t.regions[item]}
                </FilterChip>
              ))}
            </PillGroup>

            <PillGroup aria-label={t.destinations.allCollections}>
              <FilterChip
                type="button"
                aria-pressed={!activeCollection}
                $active={!activeCollection}
                onClick={() => handleCollection('')}
              >
                {t.destinations.allCollections}
              </FilterChip>
              {collections.map((col) => (
                <FilterChip
                  key={col.slug}
                  type="button"
                  aria-pressed={activeCollection === col.slug}
                  $active={activeCollection === col.slug}
                  onClick={() => handleCollection(col.slug)}
                >
                  {col.title}
                </FilterChip>
              ))}
            </PillGroup>
          </FilterStrip>
        </Container>
      </PageIntroBand>

      <GlobalRouteMap />

      <SectionBand $tone="sand" aria-label={t.destinations.eyebrow}>
        <Container>
          <div aria-live="polite" style={{ marginBottom: '1.25rem', fontSize: '0.86rem', color: 'var(--sb-ink-muted)' }}>
            {locale === 'pt' ? 'Exibindo ' : 'Showing '}
            <strong>{filtered.length}</strong>
            {locale === 'pt' ? ' guia(s) de destino' : ' destination guide(s)'}
          </div>

          {filtered.length > 0 && (
            <DiscoveryFeatureSplit to={`/destinations/${editorPick.code}`}>
              <EditorialImage
                src={editorPick.heroImage.src}
                alt={editorPick.heroImage.alt}
                ratio="16/9"
                priority
                interactive
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                  <StatusBadge $tone="copper">
                    {locale === 'pt' ? 'Escolha Editorial' : "Editor's Pick"}
                  </StatusBadge>
                  <MonoData style={{ fontSize: '0.74rem', color: 'var(--sb-slate)' }}>
                    {editorPick.code} · {t.regions[editorPick.region]}
                  </MonoData>
                </div>
                <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 500 }}>
                  {editorPick.city}, {editorPick.country}
                </h2>
                <p style={{ color: 'var(--sb-ink-muted)', fontSize: '0.94rem', lineHeight: 1.65 }}>
                  {editorPick.summary}
                </p>
                <div style={{ fontSize: '0.82rem', color: 'var(--sb-slate)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={14} aria-hidden="true" />
                  {t.destinations.bestSeason}: {editorPick.bestSeason} · {editorPick.avgTemp}
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.88rem', color: 'var(--sb-ink)', marginTop: '0.35rem' }}>
                  {t.destinations.exploreGuide} <ArrowRight size={15} aria-hidden="true" />
                </span>
              </div>
            </DiscoveryFeatureSplit>
          )}

          <DestinationMosaic>
            {gridItems.map((dest) => (
              <DestinationArticle key={dest.code}>
                <Link to={`/destinations/${dest.code}`}>
                  <EditorialImage src={dest.heroImage.src} alt={dest.heroImage.alt} ratio="16/9" interactive />
                </Link>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <MonoData style={{ fontSize: '0.73rem', color: 'var(--sb-slate)' }}>
                    {dest.code} · {t.regions[dest.region].toUpperCase()}
                  </MonoData>
                  <span style={{ fontSize: '0.76rem', color: 'var(--sb-ink-muted)' }}>{dest.avgTemp}</span>
                </div>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.45rem', fontWeight: 500 }}>
                  <Link to={`/destinations/${dest.code}`}>
                    {dest.city}, {dest.country}
                  </Link>
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--sb-ink-muted)', flex: 1 }}>
                  {dest.editorialTagline}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.65rem', borderTop: '1px solid var(--sb-border-soft)' }}>
                  <Link
                    to={`/destinations/${dest.code}`}
                    style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--sb-ink)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                  >
                    {t.destinations.exploreGuide} <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/flights?destination=${dest.code}`}
                    style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--sb-copper-text)' }}
                  >
                    {t.destinations.findFlights} →
                  </Link>
                </div>
              </DestinationArticle>
            ))}
          </DestinationMosaic>
        </Container>
      </SectionBand>
    </>
  );
}
