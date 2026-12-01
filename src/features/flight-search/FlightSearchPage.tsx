import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { flightsApi } from '@/core/api/flightsApi';
import { ApiClientError } from '@/core/api/httpClient';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { type TripType, useBookingStore } from '@/core/store/bookingStore';
import { toast } from '@/core/store/toastStore';
import type { CabinClass, Flight } from '@/core/types/api';
import {
  Container,
  ErrorBanner,
  Eyebrow,
  GhostButton,
  InfoBanner,
  MonoData,
  StatusBadge,
  SurfaceCard,
} from '@/shared/components/Primitives';
import { FlightCardSkeleton } from '@/shared/components/Skeleton';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { formatCurrency, formatDateShort, formatTimeUtc } from '@/shared/utils/formatters';
import { FlightCard } from './FlightCard';
import { FlightCompareDrawer } from './FlightCompareDrawer';
import { FlightFiltersBar, type FlightFilterState } from './FlightFiltersBar';
import { FlightSearchBar, type SearchFormState } from './FlightSearchBar';
import {
  OutboundSelectedBanner,
  PaginationBar,
  ResultsList,
  SearchHeaderBand,
  SearchHeaderPhoto,
  SearchTitle,
} from './FlightSearch.styles';

const INITIAL_FILTERS: FlightFilterState = {
  sortBy: 'departure_asc',
  airlineCode: '',
  maxPrice: '',
  nonStopOnly: false,
};

function parseCabinParam(raw: string | null): CabinClass {
  if (raw === 'ECONOMY' || raw === 'PREMIUM_ECONOMY' || raw === 'BUSINESS' || raw === 'FIRST') {
    return raw;
  }
  return 'PREMIUM_ECONOMY';
}

function parseTripParam(raw: string | null, returnDate: string): TripType {
  if (raw === 'ROUND_TRIP' || (raw !== 'ONE_WAY' && Boolean(returnDate))) {
    return 'ROUND_TRIP';
  }
  return 'ONE_WAY';
}

function readSearchFromParams(params: URLSearchParams): SearchFormState {
  const returnDate = params.get('returnDate') ?? '';
  return {
    tripType: parseTripParam(params.get('tripType'), returnDate),
    origin: params.get('origin') ?? '',
    destination: params.get('destination') ?? '',
    departureDate: params.get('departureDate') ?? '',
    returnDate,
    passengers: Math.max(1, Math.min(6, Number(params.get('passengers')) || 1)),
    cabinClass: parseCabinParam(params.get('cabinClass')),
  };
}

export function FlightSearchPage() {
  const { locale, t, fmt } = useTranslation();
  const { getDestination } = useLocalizedCatalog();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
    outboundFlight,
    setTripContext,
    setFlightContext,
    setOutboundFlight,
    setReturnFlight,
  } = useBookingStore();

  const appliedSearch = useMemo(() => readSearchFromParams(searchParams), [searchParams]);
  const page = Math.max(0, Number(searchParams.get('page')) || 0);

  const [draftSearch, setDraftSearch] = useState<SearchFormState>(appliedSearch);
  const [filters, setFilters] = useState<FlightFilterState>(INITIAL_FILTERS);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [selectingReturnLeg, setSelectingReturnLeg] = useState(false);

  useEffect(() => {
    setDraftSearch(appliedSearch);
  }, [appliedSearch]);

  const activeOrigin = selectingReturnLeg && outboundFlight
    ? outboundFlight.destinationCode
    : appliedSearch.origin;
  const activeDestination = selectingReturnLeg && outboundFlight
    ? outboundFlight.originCode
    : appliedSearch.destination;
  const activeDate = selectingReturnLeg ? appliedSearch.returnDate : appliedSearch.departureDate;

  const destinationContext = getDestination(activeDestination);
  useDocumentTitle(
    destinationContext
      ? `${t.flights.journeysTo} ${destinationContext.city} (${destinationContext.code})`
      : t.flights.eyebrow
  );

  const airportsQuery = useQuery({
    queryKey: ['airports'],
    queryFn: ({ signal }) => flightsApi.listAirports(undefined, signal),
    retry: 0,
  });

  const flightsQuery = useQuery({
    queryKey: ['flights', activeOrigin, activeDestination, activeDate, appliedSearch.cabinClass, appliedSearch.passengers, filters, page],
    queryFn: ({ signal }) =>
      flightsApi.searchFlights(
        {
          origin: activeOrigin || undefined,
          destination: activeDestination || undefined,
          departureDate: activeDate || undefined,
          cabinClass: appliedSearch.cabinClass,
          passengers: appliedSearch.passengers,
          sortBy: filters.sortBy,
          airlineCode: filters.airlineCode || undefined,
          maxPrice: filters.maxPrice ? Number(filters.maxPrice) : undefined,
          maxStops: filters.nonStopOnly ? 0 : undefined,
          page,
          size: 10,
        },
        signal
      ),
    retry: 0,
  });

  const isOffline = Boolean(flightsQuery.error);

  const items = useMemo(() => {
    if (flightsQuery.data) {
      return flightsQuery.data.items;
    }
    if (!isOffline) {
      return [];
    }
    return PREVIEW_FLIGHTS_CATALOG.filter((f) => {
      if (activeOrigin && f.originCode !== activeOrigin) return false;
      if (activeDestination && f.destinationCode !== activeDestination) return false;
      if (filters.airlineCode && f.airlineCode !== filters.airlineCode) return false;
      if (filters.nonStopOnly && f.stops > 0) return false;
      return true;
    });
  }, [flightsQuery.data, isOffline, activeOrigin, activeDestination, filters]);

  const comparedFlights = useMemo(
    () => items.filter((f) => compareIds.includes(f.id)),
    [items, compareIds]
  );

  const totalPages = flightsQuery.data?.totalPages ?? 1;

  const writeParams = (state: SearchFormState, nextPage = 0) => {
    const next = new URLSearchParams();
    next.set('tripType', state.tripType);
    if (state.origin) next.set('origin', state.origin);
    if (state.destination) next.set('destination', state.destination);
    if (state.departureDate) next.set('departureDate', state.departureDate);
    if (state.tripType === 'ROUND_TRIP' && state.returnDate) next.set('returnDate', state.returnDate);
    next.set('passengers', String(state.passengers));
    next.set('cabinClass', state.cabinClass);
    if (nextPage > 0) next.set('page', String(nextPage));
    setSearchParams(next);
  };

  const handleApplySearch = () => {
    setSelectingReturnLeg(false);
    setOutboundFlight(null);
    setReturnFlight(null);
    setTripContext(draftSearch.tripType, draftSearch.returnDate);
    writeParams(draftSearch, 0);
  };

  const handleSelectFlight = (flight: Flight) => {
    if (appliedSearch.tripType === 'ROUND_TRIP' && !selectingReturnLeg) {
      setTripContext('ROUND_TRIP', appliedSearch.returnDate);
      setOutboundFlight(flight);
      setReturnFlight(null);
      setSelectingReturnLeg(true);
      setCompareIds([]);
      toast.info(
        `Outbound selected · ${flight.flightNumber}`,
        `Now select your return flight from ${flight.destinationCity} to ${flight.originCity}.`
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (selectingReturnLeg && outboundFlight) {
      setReturnFlight(flight);
      setFlightContext(outboundFlight.id, appliedSearch.cabinClass, appliedSearch.passengers);
      toast.success(
        'Round-trip itinerary paired',
        `Proceeding to 3D cabin selection for ${outboundFlight.flightNumber} (return ${flight.flightNumber} linked).`
      );
      navigate(`/flights/${outboundFlight.id}/seats`);
      return;
    }

    setTripContext('ONE_WAY', '');
    setOutboundFlight(flight);
    setReturnFlight(null);
    setFlightContext(flight.id, appliedSearch.cabinClass, appliedSearch.passengers);
    navigate(`/flights/${flight.id}/seats`);
  };

  const handleToggleCompare = (flight: Flight) => {
    setCompareIds((prev) => {
      if (prev.includes(flight.id)) {
        return prev.filter((id) => id !== flight.id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), flight.id];
      }
      return [...prev, flight.id];
    });
  };

  const apiError =
    flightsQuery.error instanceof ApiClientError &&
    flightsQuery.error.status >= 400 &&
    flightsQuery.error.status < 500
      ? flightsQuery.error.message
      : null;

  const ctaLabel =
    appliedSearch.tripType === 'ROUND_TRIP'
      ? selectingReturnLeg
        ? t.flights.selectReturn
        : t.flights.selectOutbound
      : t.flights.explore3dCabin;

  return (
    <div>
      <SearchHeaderBand $hasPhoto={Boolean(destinationContext)}>
        {destinationContext && (
          <SearchHeaderPhoto
            src={destinationContext.heroImage.src}
            alt=""
            aria-hidden="true"
          />
        )}

        <Container style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
            <div>
              <Eyebrow $onDark={Boolean(destinationContext)}>
                {selectingReturnLeg
                  ? t.flights.roundTripStep2
                  : destinationContext
                    ? `${destinationContext.code} · ${t.regions[destinationContext.region]}`
                    : t.flights.eyebrow}
              </Eyebrow>
              <SearchTitle $onDark={Boolean(destinationContext)}>
                {selectingReturnLeg && outboundFlight ? (
                  <>
                    {t.flights.returnFrom} <em>{outboundFlight.destinationCity}</em>
                  </>
                ) : destinationContext ? (
                  <>
                    {t.flights.journeysTo} <em>{destinationContext.city}</em>
                  </>
                ) : (
                  <>
                    {t.flights.headingLead} <em>{t.flights.headingAccent}</em>.
                  </>
                )}
              </SearchTitle>
              <p
                style={{
                  marginTop: '0.6rem',
                  maxWidth: 620,
                  fontSize: '0.94rem',
                  color: destinationContext ? 'rgba(247,245,240,0.88)' : 'var(--sb-ink-muted)',
                }}
              >
                {destinationContext
                  ? `${destinationContext.editorialTagline} ${t.home.spotlight.best}: ${destinationContext.bestSeason}.`
                  : t.flights.lead}
              </p>
            </div>

            {destinationContext && (
              <Link
                to={`/destinations/${destinationContext.code}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  color: '#D7BC8D',
                  borderBottom: '1px solid #D7BC8D',
                  paddingBottom: '0.15rem',
                }}
              >
                {fmt(t.flights.readCityGuide, { city: destinationContext.city })}
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            )}
          </div>

          <FlightSearchBar
            airports={airportsQuery.data ?? []}
            value={draftSearch}
            onChange={setDraftSearch}
            onSubmit={handleApplySearch}
          />
        </Container>
      </SearchHeaderBand>

      <Container>
        <FlightFiltersBar
          totalResults={flightsQuery.data?.totalElements ?? items.length}
          filters={filters}
          onChange={setFilters}
          onReset={() => {
            const reset: SearchFormState = {
              tripType: 'ONE_WAY',
              origin: '',
              destination: '',
              departureDate: '',
              returnDate: '',
              passengers: 1,
              cabinClass: 'PREMIUM_ECONOMY',
            };
            setSelectingReturnLeg(false);
            setOutboundFlight(null);
            setReturnFlight(null);
            setDraftSearch(reset);
            setFilters(INITIAL_FILTERS);
            setSearchParams({});
          }}
        />

        {selectingReturnLeg && outboundFlight && (
          <OutboundSelectedBanner role="status">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <StatusBadge $tone="copper">{t.flights.outboundLocked}</StatusBadge>
                <MonoData style={{ fontSize: '0.82rem', color: '#D7BC8D' }}>
                  {outboundFlight.flightNumber} · {outboundFlight.originCode} → {outboundFlight.destinationCode}
                </MonoData>
              </div>
              <div style={{ fontSize: '0.86rem', color: '#D2DCE6', marginTop: '0.35rem' }}>
                {formatDateShort(outboundFlight.departureUtc, locale)} · {formatTimeUtc(outboundFlight.departureUtc)} UTC ·{' '}
                {formatCurrency(outboundFlight.cabinPrice, outboundFlight.currency)}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <GhostButton
                type="button"
                $onDark
                onClick={() => {
                  setSelectingReturnLeg(false);
                  setOutboundFlight(null);
                }}
                style={{ padding: '0.45rem 0.85rem', fontSize: '0.78rem' }}
              >
                <RotateCcw size={13} aria-hidden="true" />
                {t.flights.changeOutbound}
              </GhostButton>
              <GhostButton
                type="button"
                $onDark
                onClick={() => {
                  setFlightContext(outboundFlight.id, appliedSearch.cabinClass, appliedSearch.passengers);
                  navigate(`/flights/${outboundFlight.id}/seats`);
                }}
                style={{ padding: '0.45rem 0.85rem', fontSize: '0.78rem' }}
              >
                {t.flights.bookOutboundOnly}
              </GhostButton>
            </div>
          </OutboundSelectedBanner>
        )}

        {isOffline && (
          <InfoBanner style={{ marginBottom: '1.25rem' }}>{t.flights.offlineBanner}</InfoBanner>
        )}

        {apiError && <ErrorBanner style={{ marginBottom: '1.25rem' }}>{apiError}</ErrorBanner>}

        <FlightCompareDrawer
          flights={comparedFlights}
          onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
          onClear={() => setCompareIds([])}
          onSelect={handleSelectFlight}
        />

        {flightsQuery.isLoading ? (
          <ResultsList aria-busy="true" aria-label="Loading available flights">
            <FlightCardSkeleton />
            <FlightCardSkeleton />
            <FlightCardSkeleton />
          </ResultsList>
        ) : (
          <ResultsList>
            {items.length > 0 ? (
              items.map((flight) => (
                <FlightCard
                  key={flight.id}
                  flight={flight}
                  selectLabel={ctaLabel}
                  onSelect={handleSelectFlight}
                  isCompared={compareIds.includes(flight.id)}
                  onToggleCompare={handleToggleCompare}
                />
              ))
            ) : (
              <SurfaceCard style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ color: 'var(--sb-ink-muted)' }}>{t.flights.emptyResults}</p>
              </SurfaceCard>
            )}
          </ResultsList>
        )}

        {totalPages > 1 && (
          <PaginationBar aria-label="Flight search results pagination">
            <GhostButton
              type="button"
              disabled={page <= 0}
              onClick={() => writeParams(appliedSearch, page - 1)}
            >
              <ArrowLeft size={14} aria-hidden="true" />
              {t.flights.prevPage}
            </GhostButton>
            <MonoData style={{ fontSize: '0.8rem', color: 'var(--sb-slate)' }}>
              {fmt(t.flights.pageOf, { page: page + 1, total: totalPages })}
            </MonoData>
            <GhostButton
              type="button"
              disabled={page + 1 >= totalPages}
              onClick={() => writeParams(appliedSearch, page + 1)}
            >
              {t.flights.nextPage}
              <ArrowRight size={14} aria-hidden="true" />
            </GhostButton>
          </PaginationBar>
        )}
      </Container>
    </div>
  );
}
