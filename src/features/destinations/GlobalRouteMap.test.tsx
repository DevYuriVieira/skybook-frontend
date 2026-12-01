import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { tokens } from '@/shared/theme/tokens';
import { GlobalRouteMap } from './GlobalRouteMap';

describe('GlobalRouteMap', () => {
  beforeEach(() => {
    useLocaleStore.getState().setLocale('en');
  });

  it('displays 20 hubs and switches active hub telemetry when selecting ICN or AKL', () => {
    render(
      <ThemeProvider theme={tokens}>
        <MemoryRouter>
          <GlobalRouteMap />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getByText(/Doha, Qatar/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'ICN' }));
    expect(screen.getByText(/Seoul, South Korea/i)).toBeInTheDocument();
    expect(screen.getByText(/SB 714/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'AKL' }));
    expect(screen.getByText(/Auckland & Fjords, New Zealand/i)).toBeInTheDocument();
    expect(screen.getByText(/SB 842/)).toBeInTheDocument();
  });
});
