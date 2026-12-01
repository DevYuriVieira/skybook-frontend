import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Box, Layers, Maximize2, Minimize2, Moon, Sun, Sunset } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLocalizedCatalog } from '@/core/i18n/useLocalizedCatalog';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useThemeStore } from '@/core/store/themeStore';
import type { Seat } from '@/core/types/api';
import {
  nextSkyAtmosphere,
  type SkyAtmosphere,
} from '@/features/immersive-3d/AtmosphericSkyAndClouds';
import { buildB777PreviewSeats, buildPreviewSeats, type SceneChapter } from '@/features/immersive-3d/sceneConfig';
import { SeatDeckMap2D } from '@/features/seat-selection/SeatDeckMap2D';
import { EditorialImage } from '@/shared/components/EditorialImage';
import {
  Container,
  Eyebrow,
  MonoData,
  PrimaryButton,
  SectionBand,
  SectionHeading,
  Spinner,
  StatusBadge,
} from '@/shared/components/Primitives';
import { WebGLErrorBoundary } from '@/shared/components/WebGLErrorBoundary';
import { useDocumentTitle } from '@/shared/hooks/useDocumentTitle';
import { useFocusTrap } from '@/shared/hooks/useFocusTrap';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import { useWebGLSupport } from '@/shared/hooks/useWebGLSupport';
import {
  AircraftSelectCard,
  AtmosphereToggleButton,
  CabinColumnCard,
  CabinMatrixGrid,
  CabinSpecList,
  FleetHeroBand,
  FleetSelectorGrid,
  SpecStrip,
  StageControlsBar,
  StageFrame,
  StageViewport,
  ViewTabButton,
  ViewTabGroup,
} from './Aircraft.styles';

const SkybookStage3D = lazy(() =>
  import('@/features/immersive-3d/SkybookStage3D').then((m) => ({ default: m.SkybookStage3D }))
);

const BASE_VIEWS: Array<{ id: SceneChapter; labelEn: string; labelPt: string }> = [
  { id: 'CUTAWAY', labelEn: 'Deck Cutaway', labelPt: 'Corte do Deck' },
  { id: 'CRUISE', labelEn: 'Exterior Profile', labelPt: 'Perfil Externo' },
  { id: 'PREMIUM_ECONOMY', labelEn: 'Premium Economy', labelPt: 'Econômica Premium' },
  { id: 'BUSINESS', labelEn: 'Business Suite', labelPt: 'Suíte Executiva' },
  { id: 'RESIDENCE_BEDROOM', labelEn: 'First Suite', labelPt: 'Primeira Classe' },
  { id: 'WINDOW_PASS', labelEn: 'Window View', labelPt: 'Vista da Janela' },
];

const RENDER_MODES: Array<'3D' | '2D'> = ['3D', '2D'];

export function AircraftExplorerPage() {
  const { locale, t, fmt } = useTranslation();
  const { aircraftFleet, cabinComparison } = useLocalizedCatalog();
  useDocumentTitle(t.aircraft.eyebrow);
  const navigate = useNavigate();
  const webglSupported = useWebGLSupport();
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [selectedAircraftId, setSelectedAircraftId] = useState(aircraftFleet[0].id);
  const [stageMode, setStageMode] = useState<'3D' | '2D'>(webglSupported ? '3D' : '2D');
  const [cameraView, setCameraView] = useState<SceneChapter>('CUTAWAY');
  const [inspectedSeat, setInspectedSeat] = useState<Seat | null>(null);
  const [isFullscreen3D, setIsFullscreen3D] = useState(false);
  const themeMode = useThemeStore((s) => s.mode);
  const [skyOverride, setSkyOverride] = useState<SkyAtmosphere | null>(null);
  const atmosphere: SkyAtmosphere = skyOverride ?? (themeMode === 'dark' ? 'sunset' : 'day');

  useEffect(() => {
    setSkyOverride(null);
  }, [themeMode]);

  const aircraftIndex = Math.max(
    0,
    aircraftFleet.findIndex((a) => a.id === selectedAircraftId)
  );
  const aircraft = aircraftFleet[aircraftIndex] ?? aircraftFleet[0];
  const sampleSeats = useMemo(
    () => (aircraft.hasResidenceSuite ? buildPreviewSeats() : buildB777PreviewSeats()),
    [aircraft.hasResidenceSuite]
  );

  useFocusTrap(stageRef, {
    active: isFullscreen3D,
    onEscape: () => setIsFullscreen3D(false),
    lockScroll: true,
  });

  const explorerViews = useMemo(
    () => BASE_VIEWS.map((v) => ({ id: v.id, label: locale === 'pt' ? v.labelPt : v.labelEn })),
    [locale]
  );

  const visibleViews = aircraft.hasResidenceSuite
    ? explorerViews
    : explorerViews.filter((v) => v.id !== 'RESIDENCE_BEDROOM');

  const availableModes: ReadonlyArray<'3D' | '2D'> = webglSupported ? RENDER_MODES : ['2D'];
  const activeCameraIdx = Math.max(
    0,
    visibleViews.findIndex((v) => v.id === cameraView)
  );

  const fleetTabs = useRovingTabIndex({
    items: aircraftFleet,
    activeIndex: aircraftIndex,
    onSelect: (_, item) => {
      setSelectedAircraftId(item.id);
      setInspectedSeat(null);
      if (!item.hasResidenceSuite && cameraView === 'RESIDENCE_BEDROOM') {
        setCameraView('CUTAWAY');
      }
    },
  });

  const modeTabs = useRovingTabIndex({
    items: availableModes,
    activeIndex: Math.max(0, availableModes.indexOf(stageMode)),
    onSelect: (_, mode) => setStageMode(mode),
  });

  const cameraTabs = useRovingTabIndex({
    items: visibleViews,
    activeIndex: activeCameraIdx,
    onSelect: (_, view) => {
      setInspectedSeat(null);
      setCameraView(view.id);
    },
  });

  return (
    <>
      <FleetHeroBand aria-labelledby="aircraft-explorer-heading">
        <Container>
          <Eyebrow $onDark>{t.aircraft.eyebrow}</Eyebrow>
          <h1
            id="aircraft-explorer-heading"
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)',
              fontWeight: 500,
              lineHeight: 1.04,
              marginTop: '0.55rem',
            }}
          >
            {t.aircraft.headingLead} <em style={{ fontStyle: 'italic', color: '#D7BC8D' }}>{t.aircraft.headingAccent}</em>.
          </h1>
          <p style={{ marginTop: '0.8rem', maxWidth: 660, color: '#B8C5D4', fontSize: '0.96rem' }}>
            {t.aircraft.lead}
          </p>

          <FleetSelectorGrid role="tablist" aria-label={t.aircraft.selectAircraftAria}>
            {aircraftFleet.map((item, idx) => {
              const active = item.id === aircraft.id;
              return (
                <AircraftSelectCard
                  key={item.id}
                  type="button"
                  {...fleetTabs.getTabProps(idx)}
                  $active={active}
                  onClick={() => {
                    setSelectedAircraftId(item.id);
                    if (!item.hasResidenceSuite && cameraView === 'RESIDENCE_BEDROOM') {
                      setCameraView('CUTAWAY');
                    }
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                    <MonoData style={{ fontSize: '0.74rem', color: '#D7BC8D' }}>
                      {item.manufacturer.toUpperCase()}
                    </MonoData>
                    <StatusBadge $tone={item.hasResidenceSuite ? 'copper' : 'neutral'}>
                      {fmt(t.aircraft.curatedSeats, { count: item.curatedSeats })}
                    </StatusBadge>
                  </div>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: '1.55rem', fontWeight: 500 }}>
                    {item.model}
                  </div>
                  <p style={{ fontSize: '0.86rem', color: '#B8C5D4', lineHeight: 1.5 }}>{item.summary}</p>
                </AircraftSelectCard>
              );
            })}
          </FleetSelectorGrid>

          <StageFrame
            ref={stageRef}
            $fullscreen={isFullscreen3D}
            role={isFullscreen3D ? 'dialog' : undefined}
            aria-modal={isFullscreen3D || undefined}
            aria-label={`Interactive deck explorer for ${aircraft.model}`}
          >
            <StageControlsBar>
              <ViewTabGroup role="tablist" aria-label="Render mode">
                {availableModes.map((m, idx) => (
                  <ViewTabButton
                    key={m}
                    type="button"
                    {...modeTabs.getTabProps(idx)}
                    $active={stageMode === m}
                    onClick={() => setStageMode(m)}
                  >
                    {m === '3D' ? (
                      <>
                        <Box size={13} aria-hidden="true" />
                        {t.aircraft.model3d}
                      </>
                    ) : (
                      <>
                        <Layers size={13} aria-hidden="true" />
                        {t.aircraft.deck2d}
                      </>
                    )}
                  </ViewTabButton>
                ))}
              </ViewTabGroup>

              <ViewTabGroup>
                {stageMode === '3D' && (
                  <ViewTabGroup role="tablist" aria-label="3D camera perspectives">
                    {visibleViews.map((v, idx) => (
                      <ViewTabButton
                        key={v.id}
                        type="button"
                        {...cameraTabs.getTabProps(idx)}
                        $active={cameraView === v.id}
                        onClick={() => {
                          setInspectedSeat(null);
                          setCameraView(v.id);
                        }}
                      >
                        {v.label}
                      </ViewTabButton>
                    ))}
                  </ViewTabGroup>
                )}

                {stageMode === '3D' && (
                  <AtmosphereToggleButton
                    type="button"
                    $atmosphere={atmosphere}
                    aria-pressed={atmosphere !== 'day'}
                    aria-label={
                      atmosphere === 'day'
                        ? t.aircraft.switchSkyToSunset
                        : atmosphere === 'sunset'
                          ? t.aircraft.switchSkyToNight
                          : t.aircraft.switchSkyToDay
                    }
                    onClick={() => setSkyOverride(nextSkyAtmosphere(atmosphere))}
                  >
                    {atmosphere === 'sunset' ? (
                      <Sunset size={13} aria-hidden="true" />
                    ) : atmosphere === 'night' ? (
                      <Moon size={13} aria-hidden="true" />
                    ) : (
                      <Sun size={13} aria-hidden="true" />
                    )}
                    {atmosphere === 'sunset'
                      ? t.aircraft.skySunset
                      : atmosphere === 'night'
                        ? t.aircraft.skyNight
                        : t.aircraft.skyDay}
                  </AtmosphereToggleButton>
                )}

                <ViewTabButton
                  type="button"
                  $active={isFullscreen3D}
                  aria-pressed={isFullscreen3D}
                  aria-label={isFullscreen3D ? t.aircraft.exitFullSize : t.aircraft.fullSize3d}
                  onClick={() => setIsFullscreen3D((prev) => !prev)}
                >
                  {isFullscreen3D ? (
                    <>
                      <Minimize2 size={13} aria-hidden="true" />
                      {t.aircraft.exitFullSize}
                    </>
                  ) : (
                    <>
                      <Maximize2 size={13} aria-hidden="true" />
                      {t.aircraft.fullSize3d}
                    </>
                  )}
                </ViewTabButton>
              </ViewTabGroup>
            </StageControlsBar>

            {stageMode === '3D' && webglSupported ? (
              <StageViewport $fullscreen={isFullscreen3D}>
                <WebGLErrorBoundary
                  fallback={
                    <div
                      style={{
                        padding: '1.5rem',
                        background: 'var(--sb-paper)',
                        color: 'var(--sb-ink)',
                        height: '100%',
                        overflowY: 'auto',
                      }}
                    >
                      <SeatDeckMap2D
                        seats={sampleSeats}
                        selectedSeatNumbers={inspectedSeat ? [inspectedSeat.seatNumber] : []}
                        inspectedSeat={inspectedSeat}
                        onToggleSeat={setInspectedSeat}
                        onFocusSeat={setInspectedSeat}
                      />
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div style={{ height: '100%', display: 'grid', placeItems: 'center' }}>
                        <Spinner />
                      </div>
                    }
                  >
                    <SkybookStage3D
                      chapter={cameraView}
                      seats={sampleSeats}
                      basePrice={1180}
                      currency="USD"
                      hasResidenceSuite={aircraft.hasResidenceSuite}
                      aircraftVariant={aircraft.hasResidenceSuite ? 'A380' : 'B777'}
                      selectedSeatNumbers={inspectedSeat ? [inspectedSeat.seatNumber] : []}
                      focusedSeat={inspectedSeat}
                      atmosphere={atmosphere}
                      onToggleSeat={setInspectedSeat}
                      onFocusSeat={setInspectedSeat}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              </StageViewport>
            ) : (
              <div
                style={{
                  background: 'var(--sb-paper)',
                  color: 'var(--sb-ink)',
                  flex: isFullscreen3D ? '1 1 auto' : undefined,
                  overflowY: 'auto',
                }}
              >
                <SeatDeckMap2D
                  seats={sampleSeats}
                  selectedSeatNumbers={inspectedSeat ? [inspectedSeat.seatNumber] : []}
                  inspectedSeat={inspectedSeat}
                  onToggleSeat={setInspectedSeat}
                  onFocusSeat={setInspectedSeat}
                  onInspectIn3D={
                    webglSupported
                      ? (seat) => {
                          setInspectedSeat(seat);
                          setCameraView('CUTAWAY');
                          setStageMode('3D');
                        }
                      : undefined
                  }
                  onViewWindowFromSeat={
                    webglSupported
                      ? (seat) => {
                          setInspectedSeat(seat);
                          setCameraView('WINDOW_PASS');
                          setStageMode('3D');
                        }
                      : undefined
                  }
                />
              </div>
            )}

            <SpecStrip>
              <div>
                <dt>{t.aircraft.specAircraft}</dt>
                <dd>{aircraft.model}</dd>
              </div>
              <div>
                <dt>{t.aircraft.specRange}</dt>
                <dd>{aircraft.rangeKm}</dd>
              </div>
              <div>
                <dt>{t.aircraft.specCruiseSpeed}</dt>
                <dd>{aircraft.cruiseSpeed}</dd>
              </div>
              <div>
                <dt>{t.aircraft.specStatus}</dt>
                <dd style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '0.84rem' }}>
                  {inspectedSeat
                    ? fmt(t.aircraft.inspectingSeat, { seat: inspectedSeat.seatNumber })
                    : isFullscreen3D
                      ? t.aircraft.pressEsc
                      : aircraft.signatureHighlight}
                </dd>
              </div>
            </SpecStrip>
          </StageFrame>
        </Container>
      </FleetHeroBand>

      <SectionBand id="cabins" $tone="paper" aria-labelledby="cabin-comparison-heading">
        <Container>
          <div style={{ marginBottom: '2.25rem' }}>
            <Eyebrow>{t.aircraft.cabinComparisonEyebrow}</Eyebrow>
            <SectionHeading id="cabin-comparison-heading" style={{ marginTop: '0.5rem' }}>
              {t.aircraft.cabinComparisonLead} <em>{t.aircraft.cabinComparisonAccent}</em>.
            </SectionHeading>
          </div>

          <CabinMatrixGrid>
            {cabinComparison.map((cabin) => (
              <CabinColumnCard key={cabin.cabinClass}>
                <EditorialImage
                  src={cabin.image.src}
                  alt={cabin.image.alt}
                  ratio="4/3"
                  radius="0"
                  sizes="(max-width: 900px) 100vw, 25vw"
                />
                <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: '1.4rem', fontWeight: 500 }}>
                    {cabin.name}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--sb-ink-muted)', marginTop: '0.35rem' }}>
                    {cabin.tagline}
                  </p>

                  <CabinSpecList>
                    <div>
                      <dt>{t.home.fleet.seatPitch}</dt>
                      <dd>{cabin.pitch}</dd>
                    </div>
                    <div>
                      <dt>{t.home.fleet.recline}</dt>
                      <dd>{cabin.recline}</dd>
                    </div>
                    <div>
                      <dt>{locale === 'pt' ? 'Acesso' : 'Layout'}</dt>
                      <dd>{cabin.aisleAccess}</dd>
                    </div>
                    <div>
                      <dt>{t.home.fleet.dining}</dt>
                      <dd>{cabin.dining}</dd>
                    </div>
                    <div>
                      <dt>{t.home.fleet.groundPrivilege}</dt>
                      <dd>{cabin.loungeAccess}</dd>
                    </div>
                    <div>
                      <dt>{locale === 'pt' ? 'Bagagem' : 'Baggage'}</dt>
                      <dd>{cabin.baggage}</dd>
                    </div>
                  </CabinSpecList>

                  <PrimaryButton
                    type="button"
                    onClick={() => navigate(`/flights?cabinClass=${cabin.cabinClass}`)}
                    style={{ width: '100%', padding: '0.65rem 1rem', fontSize: '0.82rem' }}
                  >
                    {fmt(t.aircraft.searchCabinCta, { cabin: cabin.name })}
                    <ArrowRight size={14} aria-hidden="true" />
                  </PrimaryButton>
                </div>
              </CabinColumnCard>
            ))}
          </CabinMatrixGrid>
        </Container>
      </SectionBand>
    </>
  );
}
