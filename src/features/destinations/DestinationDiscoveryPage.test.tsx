import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { tokens } from '@/shared/theme/tokens';
import { DestinationDiscoveryPage } from './DestinationDiscoveryPage';

describe('DestinationDiscoveryPage', () => {
  it('filters destinations by region with accessible tab state', () => {
    render(
      <ThemeProvider theme={tokens}>
        <MemoryRouter>
          <DestinationDiscoveryPage />
        </MemoryRouter>
      </ThemeProvider>
    );

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    const europeTab = screen.getByRole('tab', { name: 'Europe' });
    fireEvent.click(europeTab);

    expect(europeTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/Paris, France/i)).toBeInTheDocument();
    expect(screen.getByText(/London, United Kingdom/i)).toBeInTheDocument();
    expect(screen.queryByText(/Tokyo, Japan/i)).not.toBeInTheDocument();
  });
});
