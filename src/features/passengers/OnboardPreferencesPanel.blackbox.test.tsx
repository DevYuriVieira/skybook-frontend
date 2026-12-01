import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { tokens } from '@/shared/theme/tokens';
import { useLocaleStore } from '@/core/i18n/localeStore';
import { useBookingStore } from '@/core/store/bookingStore';
import { OnboardPreferencesPanel } from './OnboardPreferencesPanel';

describe('OnboardPreferencesPanel black-box accessibility & state persistence', () => {
  beforeEach(() => {
    useLocaleStore.setState({ locale: 'en' });
    useBookingStore.setState({
      mealPreference: 'SEASONAL_TASTING',
      groundPrivilege: 'LOUNGE_ACCESS',
    });
  });

  it('exposes accessible radiogroups and persists selected meal and ground privilege', () => {
    render(
      <ThemeProvider theme={tokens}>
        <OnboardPreferencesPanel />
      </ThemeProvider>
    );

    const mealGroup = screen.getByRole('radiogroup', { name: 'Curated Onboard Dining' });
    const groundGroup = screen.getByRole('radiogroup', { name: 'Ground Experience Priority' });
    expect(mealGroup).toBeInTheDocument();
    expect(groundGroup).toBeInTheDocument();

    const kaisekiOption = screen.getByRole('radio', { name: 'Japanese Kaiseki Counter' });
    const chauffeurOption = screen.getByRole('radio', { name: 'Private Arrival Chauffeur' });

    fireEvent.click(kaisekiOption);
    expect(kaisekiOption).toHaveAttribute('aria-checked', 'true');
    expect(useBookingStore.getState().mealPreference).toBe('JAPANESE_KAISEKI');

    fireEvent.click(chauffeurOption);
    expect(chauffeurOption).toHaveAttribute('aria-checked', 'true');
    expect(useBookingStore.getState().groundPrivilege).toBe('CHAUFFEUR_TRANSFER');
  });
});
