import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, Box, Layers, Maximize2, Minimize2, Moon, Sun, Sunset } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { flightsApi } from '@/core/api/flightsApi';
import { ApiClientError } from '@/core/api/httpClient';
import { seatsApi } from '@/core/api/seatsApi';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { ensureDemoAuthSession } from '@/core/demo/demoBookingService';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useAuthStore } from '@/core/store/authStore';
import { useBookingStore } from '@/core/store/bookingStore';
import { useThemeStore } from '@/core/store/themeStore';
import { toast } from '@/core/store/toastStore';
import type { Flight, Seat } from '@/core/types/api';
import {
  nextSkyAtmosphere,
  type SkyAtmosphere,
} from '@/features/immersive-3d/AtmosphericSkyAndClouds';
import {
  buildB777PreviewSeats,
  buildPreviewSeats,
  type SceneChapter,
} from '@/features/immersive-3d/sceneConfig';
import { BookingStepper } from '@/shared/components/BookingStepper';
import {
  Container,
  MonoData,
  PrimaryButton,
  Spinner,
  StatusBadge,
  SurfaceCard,
} from '@/shared/components/Primitives';
import { WebGLErrorBoundary } from '@/shared/components/WebGLErrorBoundary';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { useFocusTrap } from '@/shared/hooks/useFocusTrap';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import { useWebGLSupport } from '@/shared/hooks/useWebGLSupport';
import { estimateSeatFare } from '@/shared/utils/fareEstimate';
import { formatDateShort, formatDuration, formatTimeUtc } from '@/shared/utils/formatters';
import { useFormatPrice } from '@/shared/hooks/useFormatPrice';
import { SeatDeckMap2D } from './SeatDeckMap2D';
import { SeatInspectorCard } from './SeatInspectorCard';
import { useSeatStream } from './useSeatStream';
import {
  AtmosphereToggleButton,
  CanvasHolder,
  FlightContextStrip,
  FullscreenActionStrip,
  LegendDot,
  LegendRow,
  ModeTab,
  ModeTabs,
  SeatPageLayout,
  SeatWorkspaceGrid,
  StageToolbar,
  ViewportStage,
} from './SeatSelection.styles';

const SkybookStage3D = lazy(() =>
  import('@/features/immersive-3d/SkybookStage3D').then((m) => ({ default: m.SkybookStage3D }))
);

const BASE_CABIN_CAMERAS: Array<{ id: SceneChapter; labelEn: string; labelPt: string }> = [
  { id: 'CUTAWAY', labelEn: 'Deck Cutaway', labelPt: 'Corte do Deck' },
  { id: 'CRUISE', labelEn: 'Exterior', labelPt: 'Exterior' },
  { id: 'RESIDENCE_BEDROOM', labelEn: 'First Suite', labelPt: 'Primeira Classe' },
  { id: 'BUSINESS', labelEn: 'Business', labelPt: 'Executiva' },
  { id: 'PREMIUM_ECONOMY', labelEn: 'Premium', labelPt: 'Econômica Premium' },
  { id: 'WINDOW_PASS', labelEn: 'Window View', labelPt: 'Vista da Janela' },
];

const RENDER_MODES: Array<'3D' | '2D'> = ['3D', '2D'];

export function CabinExplorerSeatPage() {
  const { locale, t, fmt } = useTranslation();
  const { formatPrice } = useFormatPrice();
  const { flightId = '' } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const webglSupported = useWebGLSupport();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const token = useAuthStore((s) => s.token);
  const {
    cabinClass,
    passengersCount,
    selectedSeats,
    heldSeats,
    holdExpiresAt,
    setSelectedSeats,
    setFlightContext,
  } = useBookingStore();

  const [renderMode, setRenderMode] = useState<'3D' | '2D'>(webglSupported ? '3D' : '2D');
  const [cameraView, setCameraView] = useState<SceneChapter>('CUTAWAY');
  const [focusedSeat, setFocusedSeat] = useState<Seat | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [isFullscreen3D, setIsFullscreen3D] = useState(false);
  const themeMode = useThemeStore((s) => s.mode);
  const [skyOverride, setSkyOverride] = useState<SkyAtmosphere | null>(null);
  const atmosphere: SkyAtmosphere = skyOverride ?? (themeMode === 'dark' ? 'sunset' : 'day');

  useEffect(() => {
    setSkyOverride(null);
  }, [themeMode]);

  useFocusTrap(stageRef, {
    active: isFullscreen3D,
    onEscape: () => setIsFullscreen3D(false),
    lockScroll: true,
  });

  const flightQuery = useQuery({
    queryKey: ['flight', flightId, cabinClass],
    queryFn: ({ signal }) => flightsApi.getFlight(flightId, cabinClass, signal),
    enabled: Boolean(flightId),
    retry: 0,
  });

  const seatsQuery = useQuery({
    queryKey: ['seats', flightId],
    queryFn: () => seatsApi.getSeatMap(flightId),
    enabled: Boolean(flightId),
    retry: 0,
    refetchInterval: flightQuery.isSuccess ? 15_000 : false,
  });

  useEffect(() => {
    if (flightId) {
      setFlightContext(flightId, cabinClass, passengersCount);
    }
  }, [flightId, cabinClass, passengersCount, setFlightContext]);

  const isLiveBackend = flightQuery.isSuccess && seatsQuery.isSuccess;
  const sseConnected = useSeatStream(flightId, isLiveBackend);
  const fallbackFlight: Flight =
    PREVIEW_FLIGHTS_CATALOG.find((f) => f.id === flightId) ?? PREVIEW_FLIGHTS_CATALOG[0];

  const flight: Flight = flightQuery.data ?? fallbackFlight;
  const previewSeats = useMemo(
    () => (flight.aircraftModel.includes('777') ? buildB777PreviewSeats() : buildPreviewSeats()),
    [flight.aircraftModel]
  );
  const seats: Seat[] = seatsQuery.data ?? previewSeats;

  useDocumentTitle(`${flight.originCode} → ${flight.destinationCode} · Select Seats`);

  const selectedSeatObjects = useMemo(
    () => seats.filter((s) => selectedSeats.includes(s.seatNumber)),
    [seats, selectedSeats]
  );

  const estimatedTotal = useMemo(
    () =>
      selectedSeatObjects.reduce(
        (sum, seat) => sum + estimateSeatFare(flight.basePrice, seat.cabinClass, seat.extraFee),
        0
      ),
    [selectedSeatObjects, flight.basePrice]
  );

  const holdMutation = useMutation({
    mutationFn: (seatNumbers: string[]) => seatsApi.holdSeats(flight.id, seatNumbers),
    onSuccess: (response) => {
      setIsFullscreen3D(false);
      setSelectedSeats(response.seatNumbers, response.holdExpiresAt, response.seatNumbers);
      queryClient.invalidateQueries({ queryKey: ['seats', flight.id] });
      toast.success(
        'Seats locked',
        `Reserved ${response.seatNumbers.join(', ')} while you enter passenger details.`
      );
      navigate(`/flights/${flight.id}/passengers`);
    },
    onError: (err) => {
      queryClient.invalidateQueries({ queryKey: ['seats', flight.id] });
      setLocalError(err instanceof ApiClientError ? err.message : 'Unable to lock selected seats.');
    },
  });

  const releaseMutation = useMutation({
    mutationFn: (seatNumbers: string[]) => seatsApi.releaseSeats(flight.id, seatNumbers),
    onSuccess: (_, released) => {
      const nextHeld = heldSeats.filter((s) => !released.includes(s));
      const nextSelected = selectedSeats.filter((s) => !released.includes(s));
      setSelectedSeats(nextSelected, nextHeld.length > 0 ? holdExpiresAt : null, nextHeld);
      queryClient.invalidateQueries({ queryKey: ['seats', flight.id] });
      toast.info('Seat hold released', `Released ${released.join(', ')} back to live inventory.`);
    },
    onError: () => {
      toast.warning('Could not release seat hold', 'Hold will expire automatically at TTL.');
    },
  });

  const handleToggleSeat = (seat: Seat) => {
    setLocalError(null);
    setFocusedSeat(seat);
    if (selectedSeats.includes(seat.seatNumber)) {
      const nextSelected = selectedSeats.filter((num) => num !== seat.seatNumber);
      setSelectedSeats(nextSelected, holdExpiresAt);
      if (isLiveBackend && token && (heldSeats.includes(seat.seatNumber) || seat.heldByCurrentUser)) {
        releaseMutation.mutate([seat.seatNumber]);
      }
      return;
    }
    if (selectedSeats.length >= passengersCount) {
      if (passengersCount === 1) {
        const previousSeat = selectedSeats[0];
        setSelectedSeats([seat.seatNumber], holdExpiresAt);
        if (isLiveBackend && token && previousSeat && heldSeats.includes(previousSeat)) {
          releaseMutation.mutate([previousSeat]);
        }
      } else {
        setLocalError(`You can select up to ${passengersCount} seats for this itinerary.`);
      }
      return;
    }
    setSelectedSeats([...selectedSeats, seat.seatNumber], holdExpiresAt);
  };

  const handleContinue = () => {
    if (!isLiveBackend) {
      ensureDemoAuthSession();
      const holdUntil = new Date(Date.now() + 10 * 60_000).toISOString();
      setSelectedSeats(selectedSeats, holdUntil, selectedSeats);
      setIsFullscreen3D(false);
      toast.info(
        t.seats.demoHoldTitle,
        fmt(t.seats.demoHoldDesc, { seats: selectedSeats.join(', ') })
      );
      navigate(`/flights/${flight.id}/passengers`);
      return;
    }
    if (!token) {
      setIsFullscreen3D(false);
      navigate('/auth/login', { state: { from: `/flights/${flight.id}/seats` } });
      return;
    }
    holdMutation.mutate(selectedSeats);
  };

  const cameraDefs = useMemo(
    () => BASE_CABIN_CAMERAS.map((c) => ({ id: c.id, label: locale === 'pt' ? c.labelPt : c.labelEn })),
    [locale]
  );

  const visibleCameras = flight.hasResidenceSuite
    ? cameraDefs
    : cameraDefs.filter((c) => c.id !== 'RESIDENCE_BEDROOM');

  const availableModes: ReadonlyArray<'3D' | '2D'> = webglSupported ? RENDER_MODES : ['2D'];
  const modeTabs = useRovingTabIndex({
    items: availableModes,
    activeIndex: Math.max(0, availableModes.indexOf(renderMode)),
    onSelect: (_, mode) => setRenderMode(mode),
  });

  const cameraTabs = useRovingTabIndex({
    items: visibleCameras,
    activeIndex: Math.max(0, visibleCameras.findIndex((c) => c.id === cameraView)),
    onSelect: (_, cam) => {
      setFocusedSeat(null);
      setCameraView(cam.id);
    },
  });

  if (flightQuery.isLoading && !flightQuery.error) {
    return (
      <Container style={{ padding: '4rem 0' }}>
        <SurfaceCard style={{ display: 'flex', justifyContent: 'center', padding: '4rem' }}><Spinner /></SurfaceCard>
      </Container>
    );
  }

  const handleInspectSeatIn3D = (seat: Seat) => { setFocusedSeat(seat); setCameraView('CUTAWAY'); setRenderMode('3D'); };
  const handleViewWindowFromSeat = (seat: Seat) => { setFocusedSeat(seat); setCameraView('WINDOW_PASS'); setRenderMode('3D'); };
  const inspectIn3dHandler = webglSupported && renderMode === '2D' ? handleInspectSeatIn3D : undefined;
  const viewWindowHandler = webglSupported ? handleViewWindowFromSeat : undefined;

  const fallback2D = (
    <SeatDeckMap2D
      seats={seats}
      selectedSeatNumbers={selectedSeats}
      inspectedSeat={focusedSeat ?? selectedSeatObjects[0] ?? null}
      onToggleSeat={handleToggleSeat}
      onFocusSeat={setFocusedSeat}
      onInspectIn3D={inspectIn3dHandler}
      onViewWindowFromSeat={viewWindowHandler}
    />
  );

  return (
    <SeatPageLayout>
      <Container>
        <BookingStepper currentStep={2} />

        <FlightContextStrip>
          <div>
            <Link to="/flights" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', fontWeight: 600, color: 'var(--sb-slate)', marginBottom: '0.35rem' }}>
              <ArrowLeft size={14} aria-hidden="true" /> {t.seats.backToSearch}
            </Link>
            <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', fontWeight: 500, color: 'var(--sb-ink)' }}>
              {flight.originCity} (<MonoData>{flight.originCode}</MonoData>) → {flight.destinationCity} (<MonoData>{flight.destinationCode}</MonoData>)
            </h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--sb-ink-muted)', marginTop: '0.2rem' }}>
              {flight.airlineName} · {flight.flightNumber} · {flight.aircraftModel} ·{' '}
              {formatDateShort(flight.departureUtc, locale)} · {formatTimeUtc(flight.departureUtc)} UTC (
              {formatDuration(flight.durationMinutes)})
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <StatusBadge $tone={isLiveBackend ? 'green' : 'amber'}>
              {isLiveBackend ? t.seats.liveInventory : t.seats.previewMode}{sseConnected ? ' · Live SSE' : ''}
            </StatusBadge>
            <Link to="/aircraft#cabins" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--sb-copper-text)', textDecoration: 'underline' }}>
              {t.seats.compareCabins}
            </Link>
          </div>
        </FlightContextStrip>

        <SeatWorkspaceGrid>
          <ViewportStage
            ref={stageRef}
            $fullscreen={isFullscreen3D}
            role={isFullscreen3D ? 'dialog' : undefined}
            aria-modal={isFullscreen3D || undefined}
            aria-label="Interactive aircraft cabin seat selection"
          >
            <StageToolbar>
              <ModeTabs role="tablist" aria-label="Seat map view mode">
                {availableModes.map((mode, idx) => (
                  <ModeTab key={mode} type="button" {...modeTabs.getTabProps(idx)} $active={renderMode === mode} onClick={() => setRenderMode(mode)}>
                    {mode === '3D' ? <Box size={13} aria-hidden="true" /> : <Layers size={13} aria-hidden="true" />}
                    {mode === '3D' ? t.seats.explorer3d : t.seats.deckMap2d}
                  </ModeTab>
                ))}
              </ModeTabs>

              <ModeTabs>
                {renderMode === '3D' && (
                  <ModeTabs role="tablist" aria-label="3D cabin camera views">
                    {visibleCameras.map((cam, idx) => (
                      <ModeTab key={cam.id} type="button" {...cameraTabs.getTabProps(idx)} $active={cameraView === cam.id} onClick={() => { setFocusedSeat(null); setCameraView(cam.id); }}>
                        {cam.label}
                      </ModeTab>
                    ))}
                  </ModeTabs>
                )}

                {renderMode === '3D' && (
                  <AtmosphereToggleButton
                    type="button"
                    $atmosphere={atmosphere}
                    aria-pressed={atmosphere !== 'day'}
                    aria-label={atmosphere === 'day' ? t.aircraft.switchSkyToSunset : atmosphere === 'sunset' ? t.aircraft.switchSkyToNight : t.aircraft.switchSkyToDay}
                    onClick={() => setSkyOverride(nextSkyAtmosphere(atmosphere))}
                  >
                    {atmosphere === 'sunset' ? <Sunset size={13} aria-hidden="true" /> : atmosphere === 'night' ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
                    {atmosphere === 'sunset' ? t.aircraft.skySunset : atmosphere === 'night' ? t.aircraft.skyNight : t.aircraft.skyDay}
                  </AtmosphereToggleButton>
                )}

                <ModeTab type="button" $active={isFullscreen3D} aria-pressed={isFullscreen3D} aria-label={isFullscreen3D ? t.aircraft.exitFullSize : t.aircraft.fullSize3d} onClick={() => setIsFullscreen3D((prev) => !prev)}>
                  {isFullscreen3D ? <Minimize2 size={13} aria-hidden="true" /> : <Maximize2 size={13} aria-hidden="true" />}
                  {isFullscreen3D ? t.aircraft.exitFullSize : t.aircraft.fullSize3d}
                </ModeTab>
              </ModeTabs>
            </StageToolbar>

            {renderMode === '3D' && webglSupported ? (
              <CanvasHolder $fullscreen={isFullscreen3D}>
                <WebGLErrorBoundary fallback={fallback2D}>
                  <Suspense fallback={<div style={{ height: '100%', display: 'grid', placeItems: 'center' }}><Spinner /></div>}>
                    <SkybookStage3D
                      chapter={cameraView}
                      seats={seats}
                      basePrice={flight.basePrice}
                      currency={flight.currency}
                      hasResidenceSuite={flight.hasResidenceSuite}
                      aircraftVariant={flight.aircraftModel.includes('777') ? 'B777' : 'A380'}
                      selectedSeatNumbers={selectedSeats}
                      focusedSeat={focusedSeat}
                      atmosphere={atmosphere}
                      onToggleSeat={handleToggleSeat}
                      onFocusSeat={setFocusedSeat}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              </CanvasHolder>
            ) : (
              <div style={{ flex: isFullscreen3D ? '1 1 auto' : undefined, overflowY: 'auto' }}>{fallback2D}</div>
            )}

            {isFullscreen3D ? (
              <FullscreenActionStrip>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
                  <MonoData style={{ fontWeight: 600, color: '#D7BC8D' }}>{flight.originCode} → {flight.destinationCode} · {flight.flightNumber}</MonoData>
                  <span style={{ fontSize: '0.84rem', color: '#B8C5D4' }}>
                    {selectedSeats.length > 0 ? fmt(t.seats.selectedSummary, { seats: selectedSeats.join(', '), total: formatPrice(estimatedTotal) }) : t.seats.fullscreenHint}
                  </span>
                </div>
                <PrimaryButton type="button" $onDark disabled={selectedSeats.length === 0 || holdMutation.isPending} onClick={handleContinue} style={{ padding: '0.55rem 1.05rem', fontSize: '0.8rem' }}>
                  {holdMutation.isPending ? t.seats.lockingSeats : t.seats.lockAndContinueShort}
                  <ArrowRight size={14} aria-hidden="true" />
                </PrimaryButton>
              </FullscreenActionStrip>
            ) : (
              <LegendRow aria-label={t.seats.available}>
                <span><LegendDot $tone="available" aria-hidden="true" />{t.seats.available}</span>
                <span><LegendDot $tone="selected" aria-hidden="true" />{t.seats.selectedHold}</span>
                <span><LegendDot $tone="held" aria-hidden="true" />{t.seats.heldOther}</span>
                <span><LegendDot $tone="booked" aria-hidden="true" />{t.seats.booked}</span>
                {renderMode === '3D' && <span style={{ marginLeft: 'auto', color: 'var(--sb-slate)', fontWeight: 600 }}>{t.seats.orbitHint}</span>}
              </LegendRow>
            )}
          </ViewportStage>

          <SeatInspectorCard
            flight={flight}
            focusedSeat={focusedSeat ?? selectedSeatObjects[0] ?? null}
            selectedSeats={selectedSeatObjects}
            maxSeats={passengersCount}
            holdExpiresAt={holdExpiresAt}
            heldSeatsCount={heldSeats.length}
            isHolding={holdMutation.isPending}
            isReleasing={releaseMutation.isPending}
            isLiveBackend={isLiveBackend}
            errorMessage={localError}
            isAuthenticated={Boolean(token)}
            onReleaseHolds={isLiveBackend && token && heldSeats.length > 0 ? () => releaseMutation.mutate(heldSeats) : undefined}
            onInspectIn3D={inspectIn3dHandler}
            onViewWindowFromSeat={viewWindowHandler}
            onContinue={handleContinue}
          />
        </SeatWorkspaceGrid>
      </Container>
    </SeatPageLayout>
  );
}
