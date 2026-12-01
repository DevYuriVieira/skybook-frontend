import { useEffect, useRef, useState } from 'react';
import { LogOut, Menu, Moon, Sun, Ticket, User, X } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useAuthStore } from '@/core/store/authStore';
import { useCurrencyStore, type DisplayCurrency } from '@/core/store/currencyStore';
import { useThemeStore } from '@/core/store/themeStore';
import { toast } from '@/core/store/toastStore';
import { useFocusTrap } from '@/shared/hooks/useFocusTrap';
import { GhostButton, PrimaryButton } from './Primitives';
import { SkybookLogo } from './SkybookLogo';
import {
  BrandLink,
  DesktopActions,
  DesktopNav,
  HeaderBar,
  HeaderInner,
  LangOptionBtn,
  LangSwitch,
  MobileControls,
  MobileDrawer,
  MobileMenuToggle,
  MobileNavItem,
  MobileNavList,
  StyledNavLink,
  ThemeIconButton,
  UserPill,
} from './Navbar.styles';

interface NavbarProps {
  heroOverlay?: boolean;
}

const CURRENCIES: DisplayCurrency[] = ['USD', 'BRL', 'EUR'];

export function Navbar({ heroOverlay = false }: NavbarProps) {
  const { user, clearSession } = useAuthStore();
  const { mode, toggleTheme } = useThemeStore();
  const { locale, setLocale, t } = useTranslation();
  const { currency, setCurrency } = useCurrencyStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useFocusTrap(drawerRef, {
    active: menuOpen,
    onEscape: () => setMenuOpen(false),
    lockScroll: true,
  });

  const isOverlay = heroOverlay && !scrolled && !menuOpen;
  const themeLabel = mode === 'dark' ? t.common.switchToLight : t.common.switchToDark;

  const handleLogout = () => {
    clearSession();
    setMenuOpen(false);
    toast.info(t.nav.signedOutTitle, t.nav.signedOutDesc);
    navigate('/');
  };

  const renderLanguageToggle = () => (
    <LangSwitch role="group" aria-label={t.common.languageLabel} $overlay={isOverlay}>
      <LangOptionBtn
        type="button"
        $active={locale === 'en'}
        $overlay={isOverlay}
        aria-pressed={locale === 'en'}
        aria-label="English"
        onClick={() => setLocale('en')}
      >
        EN
      </LangOptionBtn>
      <LangOptionBtn
        type="button"
        $active={locale === 'pt'}
        $overlay={isOverlay}
        aria-pressed={locale === 'pt'}
        aria-label="Português"
        onClick={() => setLocale('pt')}
      >
        PT
      </LangOptionBtn>
    </LangSwitch>
  );

  const renderCurrencyToggle = () => (
    <LangSwitch role="group" aria-label="Currency selector" $overlay={isOverlay}>
      {CURRENCIES.map((cur) => (
        <LangOptionBtn
          key={cur}
          type="button"
          $active={currency === cur}
          $overlay={isOverlay}
          aria-pressed={currency === cur}
          aria-label={`Currency ${cur}`}
          onClick={() => setCurrency(cur)}
        >
          {cur}
        </LangOptionBtn>
      ))}
    </LangSwitch>
  );

  return (
    <HeaderBar $overlay={isOverlay} $fixedHero={heroOverlay}>
      <HeaderInner>
        <BrandLink to="/" $overlay={isOverlay} aria-label="Skybook Home">
          <SkybookLogo onDark={isOverlay || mode === 'dark'} size="md" showTagline />
        </BrandLink>

        <DesktopNav aria-label={t.nav.primaryNavAria}>
          <StyledNavLink to="/destinations" $overlay={isOverlay}>
            {t.nav.destinations}
          </StyledNavLink>
          <StyledNavLink to="/flights" $overlay={isOverlay}>
            {t.nav.flights}
          </StyledNavLink>
          <StyledNavLink to="/aircraft" $overlay={isOverlay}>
            {t.nav.fleet}
          </StyledNavLink>
          {user && (
            <>
              <StyledNavLink to="/profile" $overlay={isOverlay}>
                {t.nav.myJourney}
              </StyledNavLink>
              <StyledNavLink to="/boarding-passes" $overlay={isOverlay}>
                {t.nav.passes}
              </StyledNavLink>
            </>
          )}
        </DesktopNav>

        <DesktopActions>
          {renderCurrencyToggle()}
          {renderLanguageToggle()}

          <ThemeIconButton
            type="button"
            $overlay={isOverlay}
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={mode === 'dark'}
            title={themeLabel}
          >
            {mode === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </ThemeIconButton>

          {user ? (
            <>
              <UserPill to="/profile" $overlay={isOverlay}>
                <User size={14} aria-hidden="true" />
                {user.fullName.split(' ')[0]}
              </UserPill>
              <GhostButton
                type="button"
                $onDark={isOverlay}
                onClick={handleLogout}
                style={{ padding: '0.45rem 0.75rem' }}
                aria-label={t.common.signOut}
              >
                <LogOut size={15} aria-hidden="true" />
              </GhostButton>
            </>
          ) : (
            <>
              <GhostButton
                type="button"
                $onDark={isOverlay}
                onClick={() => navigate('/auth/login')}
                style={{ padding: '0.48rem 0.95rem' }}
              >
                {t.common.signIn}
              </GhostButton>
              <PrimaryButton
                type="button"
                $onDark={isOverlay}
                onClick={() => navigate('/auth/register')}
                style={{ padding: '0.48rem 1rem' }}
              >
                {t.common.joinSkybook}
              </PrimaryButton>
            </>
          )}
        </DesktopActions>

        <MobileControls>
          {renderLanguageToggle()}

          <ThemeIconButton
            type="button"
            $overlay={isOverlay}
            onClick={toggleTheme}
            aria-label={themeLabel}
            aria-pressed={mode === 'dark'}
          >
            {mode === 'dark' ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </ThemeIconButton>

          <MobileMenuToggle
            type="button"
            $overlay={isOverlay}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.common.closeMenu : t.common.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </MobileMenuToggle>
        </MobileControls>
      </HeaderInner>

      {menuOpen && (
        <MobileDrawer
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.mobileNavAria}
        >
          <MobileNavList aria-label={t.nav.mobileNavAria}>
            <MobileNavItem to="/destinations">{t.nav.destinations}</MobileNavItem>
            <MobileNavItem to="/flights">{t.nav.flights}</MobileNavItem>
            <MobileNavItem to="/aircraft">{t.nav.fleet}</MobileNavItem>
            {user && (
              <>
                <MobileNavItem to="/profile">{t.nav.myJourney}</MobileNavItem>
                <MobileNavItem to="/boarding-passes">
                  <Ticket size={14} aria-hidden="true" style={{ marginRight: 6, verticalAlign: 'middle' }} />
                  {t.nav.boardingPasses}
                </MobileNavItem>
              </>
            )}
          </MobileNavList>

          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.85rem', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--sb-slate)' }}>
              {t.common.currency}
            </span>
            <LangSwitch role="group" aria-label="Mobile currency selector" $overlay={false}>
              {CURRENCIES.map((cur) => (
                <LangOptionBtn
                  key={cur}
                  type="button"
                  $active={currency === cur}
                  $overlay={false}
                  aria-pressed={currency === cur}
                  onClick={() => setCurrency(cur)}
                >
                  {cur}
                </LangOptionBtn>
              ))}
            </LangSwitch>
          </div>

          <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
            {user ? (
              <GhostButton type="button" onClick={handleLogout} style={{ width: '100%' }}>
                <LogOut size={15} aria-hidden="true" />
                {t.common.signOut} ({user.fullName.split(' ')[0]})
              </GhostButton>
            ) : (
              <>
                <GhostButton type="button" onClick={() => navigate('/auth/login')} style={{ flex: 1 }}>
                  {t.common.signIn}
                </GhostButton>
                <PrimaryButton type="button" onClick={() => navigate('/auth/register')} style={{ flex: 1 }}>
                  {t.common.joinSkybook}
                </PrimaryButton>
              </>
            )}
          </div>
        </MobileDrawer>
      )}
    </HeaderBar>
  );
}
