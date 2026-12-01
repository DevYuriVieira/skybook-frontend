import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';

describe('App shell', () => {
  it('renders editorial Skybook home with skip link, main landmark, and dark theme toggle', async () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /Skip to main content/i })).toBeInTheDocument();
    expect(
      await screen.findByRole('heading', { level: 1, name: /Beyond the Destination/i }, { timeout: 5000 })
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /Primary navigation/i })).toBeInTheDocument();

    const themeButtons = screen.getAllByRole('button', { name: /Switch to dark theme/i });
    fireEvent.click(themeButtons[0]);
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getAllByRole('button', { name: /Switch to light theme/i })[0]).toHaveAttribute('aria-pressed', 'true');
  });
});
