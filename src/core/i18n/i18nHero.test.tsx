import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { App } from '@/app/App';
import { useLocaleStore } from './localeStore';

describe('Bilingual EN/PT switch and unique Hero slide editorial copy', () => {
  beforeEach(() => {
    useLocaleStore.getState().setLocale('en');
  });

  it('switches language live between English and Portuguese and changes Hero copy per destination', async () => {
    render(<App />);

    expect(
      await screen.findByRole('heading', { level: 1, name: /Beyond the Destination/i })
    ).toBeInTheDocument();
    expect(document.documentElement.lang).toBe('en');

    fireEvent.click(screen.getByRole('tab', { name: 'Rome' }));
    expect(
      screen.getByRole('heading', { level: 1, name: /Millennia in Golden Light/i })
    ).toBeInTheDocument();

    const ptButtons = screen.getAllByRole('button', { name: 'Português' });
    fireEvent.click(ptButtons[0]);
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(
      screen.getByRole('heading', { level: 1, name: /Milênios sob Luz Dourada/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Tokyo' }));
    expect(
      screen.getByRole('heading', { level: 1, name: /Além do Destino/i })
    ).toBeInTheDocument();
  });
});
