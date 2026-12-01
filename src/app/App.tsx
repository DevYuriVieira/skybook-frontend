import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { currencyApi } from '@/core/api/currencyApi';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { useTranslation } from '@/core/i18n/useTranslation';
import { useCurrencyStore } from '@/core/store/currencyStore';
import { useThemeStore } from '@/core/store/themeStore';
import { AppErrorBoundary } from '@/shared/components/AppErrorBoundary';
import { Footer } from '@/shared/components/Footer';
import { Navbar } from '@/shared/components/Navbar';
import { SkipLink } from '@/shared/components/Primitives';
import { ScrollToTop } from '@/shared/components/ScrollToTop';
import { ToastViewport } from '@/shared/components/ToastViewport';
import { GlobalStyles } from '@/shared/theme/GlobalStyles';
import { getThemeTokens } from '@/shared/theme/tokens';
import { AppRoutes } from './routes';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 20_000,
      retry: 1,
    },
  },
});

function AppShell() {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const isHeroOverlay = pathname === '/' || /^\/destinations\/[^/]+$/.test(pathname);

  useEffect(() => {
    const controller = new AbortController();
    currencyApi
      .getRates(controller.signal)
      .then((res) => {
        if (res?.rates) {
          useCurrencyStore.getState().syncRates(res.rates);
        }
      })
      .catch(() => {
        // Offline / preview mode gracefully retains baseline FX rates
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <ScrollToTop />
      <SkipLink href="#main-content">{t.common.skipToContent}</SkipLink>
      <Navbar heroOverlay={isHeroOverlay} />
      <main id="main-content" tabIndex={-1}>
        <AppErrorBoundary>
          <AppRoutes />
        </AppErrorBoundary>
      </main>
      <Footer />
      <ToastViewport />
    </>
  );
}

export function App() {
  const mode = useThemeStore((s) => s.mode);
  const syncSystemTheme = useThemeStore((s) => s.syncSystemTheme);
  const locale = useLocaleStore((s) => s.locale);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
  }, [mode]);

  useEffect(() => {
    document.documentElement.lang = locale === 'pt' ? 'pt-BR' : 'en';
  }, [locale]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => syncSystemTheme();
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, [syncSystemTheme]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={getThemeTokens(mode)}>
        <GlobalStyles />
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
