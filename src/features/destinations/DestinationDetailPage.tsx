import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Compass, Plane } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { flightsApi } from '@/core/api/flightsApi';
import { getDestinationByCode } from '@/core/catalog/destinations';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { EDITORIAL_MEDIA, type MediaAsset } from '@/core/catalog/media';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useBookingStore } from '@/core/store/bookingStore';
import type { Flight } from '@/core/types/api';
import { FlightCard } from '@/features/flight-search/FlightCard';
import { EditorialImage } from '@/shared/components/EditorialImage';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import {
  Container,
  Eyebrow,
  GhostButton,
  InfoBanner,
  MonoData,
  PrimaryButton,
  SectionBand,
  SectionHeading,
  Spinner,
} from '@/shared/components/Primitives';
import {
  DetailHero,
  DetailMetaBar,
  EditorialSplit,
  ExperienceCard,
  ExperienceGrid,
  LandmarkList,
} from './Destinations.styles';

export function DestinationDetailPage() {
  const { code = '' } = useParams();
  const navigate = useNavigate();
  const { t, locale, fmt } = useTranslation();
  const { destinations, getDestination } = useLocalizedCatalog();
  const setFlightContext = useBookingStore((s) => s.setFlightContext);

  const destination = getDestination(code) ?? destinations[0];
  const isPt = locale === 'pt';
  useDocumentTitle(`${destination.city} (${destination.code}) · ${t.destinations.exploreGuide}`);

  const flightsQuery = useQuery({
    queryKey: ['destination-flights', destination.code],
    queryFn: ({ signal }) =>
      flightsApi.searchFlights(
        {
          destination: destination.code,
          cabinClass: 'PREMIUM_ECONOMY',
          passengers: 1,
          sortBy: 'departure_asc',
        },
        signal
      ),
    retry: 0,
  });

  const isOffline = Boolean(flightsQuery.error);
  const matchingPreview = PREVIEW_FLIGHTS_CATALOG.filter(
    (f) => f.destinationCode === destination.code || f.originCode === destination.code
  );
  const availableFlights: Flight[] =
    flightsQuery.data?.items ?? (isOffline ? (matchingPreview.length > 0 ? matchingPreview : [PREVIEW_FLIGHTS_CATALOG[0]]) : []);

  const flightThumbnails = (() => {
    const usedSrcs = new Set<string>([
      destination.heroImage.src,
      destination.secondaryImage.src,
      ...destination.experiences.map((exp) => exp.image.src),
    ]);
    const cabinFallbacks: MediaAsset[] = [
      EDITORIAL_MEDIA.cabinBusiness,
      EDITORIAL_MEDIA.cabinFirst,
      EDITORIAL_MEDIA.cabinPremium,
      EDITORIAL_MEDIA.aerialWindowView,
      EDITORIAL_MEDIA.airportLounge,
      EDITORIAL_MEDIA.companionHorizon,
    ];
    return availableFlights.map((flight, index) => {
      const peerGuide =
        flight.destinationCode !== destination.code
          ? getDestinationByCode(flight.destinationCode)
          : undefined;
      if (peerGuide && !usedSrcs.has(peerGuide.heroImage.src)) {
        usedSrcs.add(peerGuide.heroImage.src);
        return peerGuide.heroImage;
      }
      const preferredCabin = flight.hasResidenceSuite
        ? EDITORIAL_MEDIA.cabinFirst
        : EDITORIAL_MEDIA.cabinBusiness;
      const pool = [preferredCabin, ...cabinFallbacks];
      const chosen = pool.find((asset) => !usedSrcs.has(asset.src)) ?? cabinFallbacks[index % cabinFallbacks.length];
      usedSrcs.add(chosen.src);
      return chosen;
    });
  })();

  const isSingleExperience = destination.experiences.length === 1;

  const handleSelectFlight = (flight: Flight) => {
    setFlightContext(flight.id, flight.cabinClass, 1);
    navigate(`/flights/${flight.id}/seats`);
  };

  return (
    <>
      <DetailHero>
        <img src={destination.heroImage.src} alt={destination.heroImage.alt} fetchPriority="high" />
        <Container>
          <Link
            to="/destinations"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.82rem',
              fontWeight: 600,
              color: '#D7BC8D',
              marginBottom: '1.25rem',
            }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {t.destinations.backToIndex}
          </Link>
          <MonoData style={{ display: 'block', fontSize: '0.78rem', color: '#D7BC8D', letterSpacing: '0.12em' }}>
            {t.regions[destination.region].toUpperCase()} · {destination.code} · {destination.coordinatesLabel}
          </MonoData>
          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(2.8rem, 6vw, 4.8rem)',
              fontWeight: 500,
              lineHeight: 0.98,
              marginTop: '0.45rem',
              color: '#ffffff',
            }}
          >
            {destination.city}, <em style={{ fontStyle: 'italic', fontWeight: 400 }}>{destination.country}</em>
          </h1>
          <p style={{ marginTop: '0.9rem', maxWidth: 620, fontSize: '1.05rem', color: 'rgba(247,245,240,0.9)' }}>
            {destination.editorialTagline}
          </p>
          <div style={{ marginTop: '1.6rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            <PrimaryButton type="button" $onDark onClick={() => navigate(`/flights?destination=${destination.code}`)}>
              <Plane size={15} aria-hidden="true" />
              {fmt(t.destinations.bookToCity, { city: destination.city })}
            </PrimaryButton>
            <GhostButton type="button" $onDark onClick={() => navigate('/aircraft')}>
              {t.nav.fleet}
            </GhostButton>
          </div>
        </Container>
      </DetailHero>

      <SectionBand $tone="paper" $compact>
        <Container>
          <DetailMetaBar>
            <div>
              <dt>{isPt ? 'Aeroporto Principal' : 'Gateway Airport'}</dt>
              <dd>{destination.airportName}</dd>
            </div>
            <div>
              <dt>{t.destinations.bestSeason}</dt>
              <dd>{destination.bestSeason}</dd>
            </div>
            <div>
              <dt>{t.destinations.climate}</dt>
              <dd>{destination.avgTemp}</dd>
            </div>
            <div>
              <dt>{isPt ? 'Fuso Horário' : 'Time Zone'}</dt>
              <dd>{destination.timezone}</dd>
            </div>
          </DetailMetaBar>
        </Container>
      </SectionBand>

      <SectionBand $tone="paper" aria-labelledby="dest-brief-heading">
        <Container>
          <EditorialSplit>
            <div>
              <Eyebrow>{isPt ? 'Briefing Arquitetônico & Cultural' : 'Architectural & Cultural Brief'}</Eyebrow>
              <SectionHeading id="dest-brief-heading" style={{ marginTop: '0.5rem' }}>
                {isPt ? 'Por que ' : 'Why '}<em>{destination.city}</em>{isPt ? ' merece o seu roteiro.' : ' belongs on your itinerary.'}
              </SectionHeading>
              <p style={{ marginTop: '1.1rem', fontSize: '1rem', color: 'var(--sb-ink)', lineHeight: 1.72 }}>
                {destination.summary}
              </p>
              <p style={{ marginTop: '0.9rem', fontSize: '0.95rem', color: 'var(--sb-ink-muted)', lineHeight: 1.7 }}>
                {destination.architecturalNote}
              </p>

              <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.45rem', fontWeight: 500, marginTop: '2rem' }}>
                {t.destinations.signatureLandmarks}
              </h3>
              <LandmarkList>
                {destination.landmarks.map((lm) => (
                  <li key={lm.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.75rem' }}>
                      <strong style={{ color: 'var(--sb-ink)' }}>{lm.name}</strong>
                      <MonoData style={{ fontSize: '0.72rem', color: 'var(--sb-slate)' }}>{lm.district}</MonoData>
                    </div>
                    <p style={{ fontSize: '0.86rem', color: 'var(--sb-ink-muted)', marginTop: '0.3rem' }}>{lm.note}</p>
                  </li>
                ))}
              </LandmarkList>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <EditorialImage
                src={destination.secondaryImage.src}
                alt={destination.secondaryImage.alt}
                ratio="3/4"
              />
            </div>
          </EditorialSplit>
        </Container>
      </SectionBand>

      <SectionBand $tone="sand" aria-labelledby="beyond-local-heading">
        <Container>
          <Eyebrow>{t.destinations.beyondLocalEyebrow}</Eyebrow>
          <SectionHeading id="beyond-local-heading" style={{ marginTop: '0.5rem', marginBottom: '2rem' }}>
            {t.destinations.curatedMomentsLead} <em>{destination.city}</em>.
          </SectionHeading>

          <ExperienceGrid>
            {destination.experiences.map((exp) => (
              <ExperienceCard key={exp.title} $single={isSingleExperience}>
                <EditorialImage src={exp.image.src} alt={exp.image.alt} ratio="4/3" radius="0" />
                <div
                  style={{
                    padding: isSingleExperience ? '1.75rem' : '1.35rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: isSingleExperience ? 'center' : 'flex-start',
                    gap: '0.55rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Eyebrow>{exp.category}</Eyebrow>
                    <MonoData style={{ fontSize: '0.72rem', color: 'var(--sb-slate)' }}>{exp.duration}</MonoData>
                  </div>
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: isSingleExperience ? '1.55rem' : '1.35rem', fontWeight: 500 }}>
                    {exp.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--sb-ink-muted)', lineHeight: 1.6 }}>{exp.summary}</p>
                </div>
              </ExperienceCard>
            ))}
          </ExperienceGrid>
        </Container>
      </SectionBand>

      <SectionBand $tone="paper" aria-labelledby="dest-flights-heading">
        <Container>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <Eyebrow>{t.destinations.routesEyebrow}</Eyebrow>
              <SectionHeading id="dest-flights-heading" style={{ marginTop: '0.45rem' }}>
                {t.destinations.flightsServingLead} <em>{destination.city} ({destination.code})</em>
              </SectionHeading>
            </div>
            <GhostButton type="button" onClick={() => navigate(`/flights?destination=${destination.code}`)}>
              <Compass size={15} aria-hidden="true" />
              {t.destinations.openFullSearch}
              <ArrowRight size={14} aria-hidden="true" />
            </GhostButton>
          </div>

          {isOffline && (
            <InfoBanner style={{ marginBottom: '1.25rem' }}>{t.flights.offlineBanner}</InfoBanner>
          )}

          {flightsQuery.isLoading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: '2.5rem' }}>
              <Spinner />
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {availableFlights.map((flight, index) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  onSelect={handleSelectFlight}
                  thumbnailOverride={flightThumbnails[index]}
                />
              ))}
            </div>
          )}
        </Container>
      </SectionBand>
    </>
  );
}
