import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { tokens } from '@/shared/theme/tokens';
import { RouteMapSvg } from './RouteMapSvg';

describe('RouteMapSvg', () => {
  it('renders an accessible flight route diagram with airport codes and great-circle telemetry', () => {
    render(
      <ThemeProvider theme={tokens}>
        <RouteMapSvg
          originCode="DXB"
          destinationCode="HND"
          originCity="Dubai"
          destinationCity="Tokyo"
        />
      </ThemeProvider>
    );

    expect(
      screen.getByRole('img', { name: /Flight route map from Dubai \(DXB\) to Tokyo \(HND\)/i })
    ).toBeInTheDocument();
    expect(screen.getByText('DXB')).toBeInTheDocument();
    expect(screen.getByText('HND')).toBeInTheDocument();
    expect(screen.getByText(/km/i)).toBeInTheDocument();
    expect(screen.getByText(/FL390/i)).toBeInTheDocument();
  });
});
