import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { PREVIEW_FLIGHTS_CATALOG } from '@/core/catalog/fleet';
import { tokens } from '@/shared/theme/tokens';
import { FlightCompareDrawer } from './FlightCompareDrawer';

describe('FlightCompareDrawer', () => {
  it('displays compared flights side by side and removes an itinerary', () => {
    const onRemove = vi.fn();
    render(
      <ThemeProvider theme={tokens}>
        <FlightCompareDrawer
          flights={PREVIEW_FLIGHTS_CATALOG.slice(0, 2)}
          onRemove={onRemove}
          onClear={vi.fn()}
          onSelect={vi.fn()}
        />
      </ThemeProvider>
    );

    expect(screen.getByText(/Side-by-Side Itinerary Comparison/i)).toBeInTheDocument();
    expect(screen.getByText('SB 215')).toBeInTheDocument();
    expect(screen.getByText('SB 408')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Remove SB 215 from comparison/i }));
    expect(onRemove).toHaveBeenCalledWith(PREVIEW_FLIGHTS_CATALOG[0].id);
  });
});
