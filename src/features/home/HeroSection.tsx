import { type FormEvent, useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Pause, Play, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { DESTINATIONS, FEATURED_HERO_CODES, getDestinationByCode } from '@/core/catalog/destinations';
import { getResponsiveWebpSrcSet } from '@/core/catalog/media';
import { getHeroSlideCopy } from '@/core/i18n/heroSlides';
import { useTranslation } from '@/core/i18n/useTranslation';
import type { CabinClass } from '@/core/types/api';
import {
  Container,
  Eyebrow,
  FieldGroup,
  Label,
  PrimaryButton,
  SelectInput,
  TextInput,
} from '@/shared/components/Primitives';
import { useRovingTabIndex } from '@/shared/hooks/useRovingTabIndex';
import {
  HeroBackdrop,
  HeroContent,
  HeroCoordMeta,
  HeroCopyAnimated,
  HeroDisplayTitle,
  HeroGuideLink,
  HeroLead,
  HeroPauseBtn,
  HeroShell,
  HeroSlidePicture,
  HeroSwitcherBox,
  HeroTabButton,
  HeroTabs,
  HeroTagline,
  HeroTopRow,
  IntegratedSearchBar,
} from './Hero.styles';

const HERO_INTERVAL_MS = 6000;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function HeroSection() {
  const navigate = useNavigate();
  const { locale, t, fmt } = useTranslation();
  const [heroIndex, setHeroIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion());
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [manualAnnouncement, setManualAnnouncement] = useState('');

  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('HND');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState<CabinClass>('PREMIUM_ECONOMY');

  const heroDestinations = FEATURED_HERO_CODES.map((code) => getDestinationByCode(code)).filter(
    (d): d is NonNullable<typeof d> => Boolean(d)
  );
  const activeHero = heroDestinations[heroIndex] ?? DESTINATIONS[0];
  const slideCopy = getHeroSlideCopy(activeHero.code, locale);
  const autoRunning = isPlaying && !isPausedByHover;

  useEffect(() => {
    if (!autoRunning) {
      return undefined;
    }
    const id = window.setInterval(() => {
      setHeroIndex((curr) => (curr + 1) % heroDestinations.length);
    }, HERO_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [autoRunning, heroDestinations.length]);

  const handleSelectSlide = (idx: number) => {
    const chosen = heroDestinations[idx];
    setHeroIndex(idx);
    if (chosen) {
      setDestination(chosen.code);
      setManualAnnouncement(
        fmt(t.hero.switchedAnnouncement, { city: chosen.city, country: chosen.country })
      );
    }
  };

  const { getTabProps } = useRovingTabIndex({
    items: heroDestinations,
    activeIndex: heroIndex,
    onSelect: (idx) => handleSelectSlide(idx),
  });

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (origin) params.set('origin', origin);
    if (destination) params.set('destination', destination);
    if (departureDate) params.set('departureDate', departureDate);
    if (returnDate) params.set('returnDate', returnDate);
    params.set('passengers', String(passengers));
    params.set('cabinClass', cabinClass);
    navigate(`/flights?${params.toString()}`);
  };

  const nextIndex = (heroIndex + 1) % heroDestinations.length;
  const prevIndex = (heroIndex - 1 + heroDestinations.length) % heroDestinations.length;

  return (
    <HeroShell aria-label={t.hero.selectDestinationAria}>
      <HeroBackdrop aria-hidden="true">
        {heroDestinations.map((dest, idx) => {
          const shouldMount = idx === heroIndex || idx === nextIndex || idx === prevIndex;
          if (!shouldMount) {
            return null;
          }
          const webpSrcSet = getResponsiveWebpSrcSet(dest.heroImage.src);
          return (
            <HeroSlidePicture key={dest.code} $active={idx === heroIndex}>
              {webpSrcSet && <source type="image/webp" srcSet={webpSrcSet} sizes="100vw" />}
              <img
                src={dest.heroImage.src}
                alt=""
                loading={idx === heroIndex ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={idx === heroIndex ? 'high' : 'low'}
              />
            </HeroSlidePicture>
          );
        })}
      </HeroBackdrop>

      <div aria-live="polite" className="sr-only">
        {manualAnnouncement}
      </div>

      <Container>
        <HeroContent>
          <HeroTopRow>
            <HeroCopyAnimated key={`${activeHero.code}-${locale}`}>
              <Eyebrow $onDark>Skybook · {slideCopy.eyebrow}</Eyebrow>
              <HeroDisplayTitle>
                {slideCopy.titleLead} <em>{slideCopy.titleAccent}</em>.
              </HeroDisplayTitle>
              <HeroLead>{slideCopy.lead}</HeroLead>
            </HeroCopyAnimated>

            <HeroSwitcherBox
              onMouseEnter={() => setIsPausedByHover(true)}
              onMouseLeave={() => setIsPausedByHover(false)}
            >
              <HeroCoordMeta aria-live="off">
                {activeHero.city.toUpperCase()} ({activeHero.code}) · {activeHero.coordinatesLabel}
              </HeroCoordMeta>
              <HeroTagline>{slideCopy.tagline}</HeroTagline>
              <HeroGuideLink to={`/destinations/${activeHero.code}`}>
                {fmt(t.hero.exploreGuide, { city: activeHero.city })}
                <ArrowUpRight size={13} aria-hidden="true" />
              </HeroGuideLink>

              <HeroTabs role="tablist" aria-label={t.hero.selectDestinationAria}>
                {heroDestinations.map((dest, idx) => {
                  const active = idx === heroIndex;
                  const tabProps = getTabProps(idx);
                  return (
                    <HeroTabButton
                      key={`${dest.code}-${active ? heroIndex : 'idle'}`}
                      type="button"
                      {...tabProps}
                      $active={active}
                      $running={autoRunning}
                      onClick={() => handleSelectSlide(idx)}
                    >
                      {dest.city}
                    </HeroTabButton>
                  );
                })}
                <HeroPauseBtn
                  type="button"
                  aria-label={isPlaying ? t.hero.pauseRotation : t.hero.resumeRotation}
                  aria-pressed={!isPlaying}
                  title={isPlaying ? t.hero.pauseRotation : t.hero.resumeRotation}
                  onClick={() => setIsPlaying((p) => !p)}
                >
                  {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                </HeroPauseBtn>
              </HeroTabs>
            </HeroSwitcherBox>
          </HeroTopRow>

          <IntegratedSearchBar
            onSubmit={handleSearch}
            onFocus={() => setIsPausedByHover(true)}
            onBlur={() => setIsPausedByHover(false)}
            aria-label={t.hero.searchAria}
          >
            <FieldGroup>
              <Label htmlFor="home-origin">{t.hero.departure}</Label>
              <SelectInput
                id="home-origin"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
              >
                <option value="">{t.hero.anyOrigin}</option>
                {DESTINATIONS.map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.code} — {d.city}
                  </option>
                ))}
              </SelectInput>
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="home-destination">{t.hero.destination}</Label>
              <SelectInput
                id="home-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              >
                <option value="">{t.hero.anywhere}</option>
                {DESTINATIONS.map((d) => (
                  <option key={d.code} value={d.code}>
                    {d.code} — {d.city}
                  </option>
                ))}
              </SelectInput>
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="home-date">{t.hero.departureDate}</Label>
              <TextInput
                id="home-date"
                type="date"
                value={departureDate}
                onChange={(e) => {
                  const nextDate = e.target.value;
                  setDepartureDate(nextDate);
                  if (returnDate && nextDate && returnDate < nextDate) {
                    setReturnDate('');
                  }
                }}
              />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="home-return-date">{t.hero.returnDate}</Label>
              <TextInput
                id="home-return-date"
                type="date"
                min={departureDate || undefined}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="home-cabin">{t.hero.cabinClass}</Label>
              <SelectInput
                id="home-cabin"
                value={cabinClass}
                onChange={(e) => setCabinClass(e.target.value as CabinClass)}
              >
                <option value="ECONOMY">{t.hero.economy}</option>
                <option value="PREMIUM_ECONOMY">{t.hero.premiumEconomy}</option>
                <option value="BUSINESS">{t.hero.business}</option>
                <option value="FIRST">{t.hero.first}</option>
              </SelectInput>
            </FieldGroup>

            <FieldGroup>
              <Label htmlFor="home-passengers">{t.hero.travelers}</Label>
              <SelectInput
                id="home-passengers"
                value={passengers}
                onChange={(e) => setPassengers(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? t.common.traveler : t.common.travelers}
                  </option>
                ))}
              </SelectInput>
            </FieldGroup>

            <PrimaryButton type="submit" style={{ height: '44px', whiteSpace: 'nowrap' }}>
              <Search size={15} aria-hidden="true" />
              {t.hero.searchFlights}
              <ArrowRight size={14} aria-hidden="true" />
            </PrimaryButton>
          </IntegratedSearchBar>
        </HeroContent>
      </Container>
    </HeroShell>
  );
}
